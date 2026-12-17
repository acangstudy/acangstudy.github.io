/* 云端题库进度双向同步 & 打卡汇报同步 v2：
 * 1) 全站首页顶部与每个课件底部显示云端连接状态栏（非吸顶、打印自动隐藏）；
 * 2) 自动监听答题/闪卡/错题本/配置 localStorage 写入，防抖上传至私人 Cloudflare KV；
 * 3) 打开任意设备自动拉取云端最新进度并智能合并，实现多端同步刷题；
 * 4) 完整保留 #copyReportBtn「一键复制今日进度汇报」上传 /report 能力。
 */
(function(){
  "use strict";
  var API = "https://jp-study-sync.jp-study-bark-reminder.workers.dev";
  var TOKEN_KEY = "jpSyncToken";
  var META_KEY = "_jpSyncMeta_v1";
  var RELOAD_TS_KEY = "jpSyncReloadTs";
  var RELOAD_MSG_KEY = "jpSyncReloadMsg";
  var HEX_RE = /^[0-9a-f]{16,64}$/i;
  var SYNC_KEY_RE = /^(?:minna_|q_|day\d|study_hub_|acang_)[a-zA-Z0-9_.-]{1,64}$/;
  var SUB_MAP_KEYS = ["answers","doneTabs","recallDone","stars","m3Mastered","kMastered","kMistakes","essayChecks","k","a","done","quiz"];

  var origSetItem = Storage.prototype.setItem;
  var origRemoveItem = Storage.prototype.removeItem;
  var applyingRemote = false;
  var debounceTimer = null;
  var syncInFlight = null;
  var syncQueued = false;

  function safeParse(str, fallback){
    if(typeof str !== "string" || !str) return fallback;
    try{ return JSON.parse(str); }catch(e){ return fallback; }
  }
  function isPlainObject(x){
    return !!x && typeof x === "object" && !Array.isArray(x);
  }
  function lsGet(k){
    try{ return window.localStorage.getItem(k); }catch(e){ return null; }
  }
  function lsSetRaw(k, v){
    try{ origSetItem.call(window.localStorage, k, v); }catch(e){}
  }

  function saveToken(t){
    t = String(t || "").trim().toLowerCase();
    lsSetRaw(TOKEN_KEY, t);
    try{ document.cookie = TOKEN_KEY + "=" + t + ";max-age=31536000;path=/;SameSite=Lax"; }catch(e){}
  }
  function getToken(){
    var t = lsGet(TOKEN_KEY) || "";
    if(!t){
      try{
        var m = document.cookie.match(new RegExp("(?:^|; )" + TOKEN_KEY + "=([0-9a-f]{16,64})", "i"));
        if(m) t = m[1];
      }catch(e){}
    }
    return HEX_RE.test(t) ? t.toLowerCase() : "";
  }
  function extractTokenFromInput(input){
    var s = String(input || "").trim();
    if(!s) return "";
    if(HEX_RE.test(s)) return s.toLowerCase();
    var m = s.match(/(?:^|[#&?])k=([0-9a-f]{16,64})(?:[&#]|$)/i);
    return m ? m[1].toLowerCase() : "";
  }

  // 解析一次性配对链接 #k=<token> 并隐藏，不破坏 #tab= 等其他 hash
  try{
    var rawHash = location.hash || "";
    var hm = rawHash.match(/(?:^|[#&])k=([0-9a-f]{16,64})(?=&|$)/i);
    if(hm){
      saveToken(hm[1]);
      var rest = rawHash.replace(/^#/, "").split("&").filter(function(p){
        return !/^k=[0-9a-f]{16,64}$/i.test(p);
      }).join("&");
      history.replaceState(null, "", location.pathname + location.search + (rest ? "#" + rest : ""));
    }
  }catch(e){}

  function loadMeta(){
    var m = safeParse(lsGet(META_KEY), null);
    if(!isPlainObject(m)) m = {};
    if(!isPlainObject(m.ts)) m.ts = {};
    if(!isPlainObject(m.dirty)) m.dirty = {};
    if(typeof m.lastSyncAt !== "number") m.lastSyncAt = 0;
    return m;
  }
  function saveMeta(m){
    lsSetRaw(META_KEY, JSON.stringify(m));
  }

  function listLocalSyncKeys(){
    var out = {};
    try{
      for(var i = 0; i < window.localStorage.length; i++){
        var k = window.localStorage.key(i);
        if(k && SYNC_KEY_RE.test(k)){
          var v = window.localStorage.getItem(k);
          if(typeof v === "string" && v.length > 0 && v.length <= 65536){
            out[k] = v;
          }
        }
      }
    }catch(e){}
    return out;
  }

  function fmtTime(ms){
    var d = ms ? new Date(ms) : new Date();
    var hh = String(d.getHours()).padStart(2, "0");
    var mm = String(d.getMinutes()).padStart(2, "0");
    return hh + ":" + mm;
  }

  function isRelevantKeyForCurrentPage(k){
    var p = location.pathname || "/";
    if(p === "/" || p === "/index.html"){
      return k === "study_hub_theme" || k === "study_hub_last";
    }
    if(p.indexOf("/courses/minna-l14-25-master") === 0){
      return k === "minna_l14_25_master_v1";
    }
    if(p.indexOf("/courses/kanji-u11-15") === 0){
      return k.indexOf("q_u11_15_") === 0;
    }
    if(p.indexOf("/courses/q-class-master") === 0){
      return k === "q_class_master_v1";
    }
    if(p.indexOf("/courses/") === 0){
      return k.indexOf("study_hub_") !== 0;
    }
    return false;
  }

  function uniqueArrayMerge(a, b){
    var out = [];
    var seen = {};
    function pushList(list){
      for(var i = 0; i < list.length; i++){
        var item = list[i];
        var sig = typeof item === "string" ? "s:" + item : "j:" + JSON.stringify(item);
        if(!seen[sig]){
          seen[sig] = true;
          out.push(item);
        }
      }
    }
    pushList(a);
    pushList(b);
    return out;
  }

  function mergeStudyValue(localVal, remoteVal, localTs, remoteTs){
    if(localVal === remoteVal) return localVal;
    var lObj = safeParse(localVal, undefined);
    var rObj = safeParse(remoteVal, undefined);
    var localNewer = (localTs || 0) >= (remoteTs || 0);

    if(lObj === undefined || rObj === undefined){
      return localNewer ? localVal : remoteVal;
    }
    if(Array.isArray(lObj) && Array.isArray(rObj)){
      return JSON.stringify(uniqueArrayMerge(lObj, rObj));
    }
    if(!isPlainObject(lObj) || !isPlainObject(rObj)){
      return localNewer ? localVal : remoteVal;
    }
    // 首页「上次学习记录」按自身 ts 决定，避免混合旧字段
    if(typeof lObj.ts === "number" && typeof rObj.ts === "number" && "url" in lObj && "url" in rObj){
      return lObj.ts >= rObj.ts ? localVal : remoteVal;
    }

    var newer = localNewer ? lObj : rObj;
    var older = localNewer ? rObj : lObj;
    var merged = Object.assign({}, older, newer);

    for(var i = 0; i < SUB_MAP_KEYS.length; i++){
      var mk = SUB_MAP_KEYS[i];
      if(isPlainObject(older[mk]) || isPlainObject(newer[mk])){
        merged[mk] = Object.assign({}, isPlainObject(older[mk]) ? older[mk] : {}, isPlainObject(newer[mk]) ? newer[mk] : {});
      }
    }
    if(Array.isArray(older.wrongs) || Array.isArray(newer.wrongs)){
      merged.wrongs = uniqueArrayMerge(
        Array.isArray(older.wrongs) ? older.wrongs : [],
        Array.isArray(newer.wrongs) ? newer.wrongs : []
      );
    }
    if(typeof older.notes === "string" || typeof newer.notes === "string"){
      var nn = typeof newer.notes === "string" ? newer.notes : "";
      var on = typeof older.notes === "string" ? older.notes : "";
      merged.notes = nn.trim() ? nn : (on.trim() ? on : (nn || on));
    }
    if(typeof older.kLastScore === "string" || typeof newer.kLastScore === "string"){
      var ns = typeof newer.kLastScore === "string" ? newer.kLastScore : "";
      var os = typeof older.kLastScore === "string" ? older.kLastScore : "";
      if(ns && ns !== "暂未交卷") merged.kLastScore = ns;
      else if(os && os !== "暂未交卷") merged.kLastScore = os;
    }
    return JSON.stringify(merged);
  }

  // UI 样式与渲染
  function injectStyle(){
    if(document.getElementById("jpSyncStyle")) return;
    var st = document.createElement("style");
    st.id = "jpSyncStyle";
    st.textContent = [
      ".jp-sync-bar{margin:14px auto;padding:10px 13px;border-radius:14px;border:1px solid #cbd5e1;background:#f8fafc;color:#1e293b;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:13.5px;line-height:1.45;max-width:960px}",
      ".jp-sync-bar.ok{border-color:#86efac;background:#f0fdf4;color:#14532d}",
      ".jp-sync-bar.warn{border-color:#fcd34d;background:#fffbeb;color:#78350f}",
      ".jp-sync-bar.err{border-color:#fca5a5;background:#fef2f2;color:#7f1d1d}",
      ".jp-sync-msg{font-weight:700;flex:1 1 200px;min-width:0}",
      ".jp-sync-acts{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
      ".jp-sync-btn{cursor:pointer;border:1px solid #cbd5e1;background:#fff;color:#1e293b;border-radius:9px;padding:5px 10px;font-size:12.5px;font-weight:700;line-height:1.3}",
      ".jp-sync-btn:hover{border-color:#6366f1;color:#4338ca}",
      ".jp-sync-btn.primary{background:#4f46e5;border-color:#4f46e5;color:#fff}",
      "[data-theme='dark'] .jp-sync-bar{background:#1e293b;border-color:#334155;color:#e2e8f0}",
      "[data-theme='dark'] .jp-sync-bar.ok{background:rgba(22,163,74,.14);border-color:#15803d;color:#bbf7d0}",
      "[data-theme='dark'] .jp-sync-bar.warn{background:rgba(217,119,6,.16);border-color:#b45309;color:#fde68a}",
      "[data-theme='dark'] .jp-sync-bar.err{background:rgba(220,38,38,.16);border-color:#b91c1c;color:#fecaca}",
      "[data-theme='dark'] .jp-sync-btn{background:#0f172a;border-color:#475569;color:#e2e8f0}",
      "@media print{.jp-sync-bar,#cloudSyncStatus{display:none!important}}"
    ].join("");
    (document.head || document.documentElement).appendChild(st);
  }

  var barEl = null;
  var barMsgEl = null;
  var barActsEl = null;
  var currentMode = ""; // "connected" | "disconnected"
  var lastStatusText = "";
  var lastStatusTone = "";

  function ensureBar(){
    if(barEl) return barEl;
    injectStyle();
    barEl = document.createElement("div");
    barEl.id = "jpSyncBar";
    barEl.className = "jp-sync-bar";

    barMsgEl = document.createElement("div");
    barMsgEl.className = "jp-sync-msg";

    barActsEl = document.createElement("div");
    barActsEl.className = "jp-sync-acts";

    barEl.appendChild(barMsgEl);
    barEl.appendChild(barActsEl);

    var resumeBox = document.getElementById("resumeBox");
    if(resumeBox && resumeBox.parentNode){
      resumeBox.parentNode.insertBefore(barEl, resumeBox.nextSibling);
    }else{
      var mainEl = document.querySelector("main, .wrap") || document.body;
      mainEl.appendChild(barEl);
    }
    return barEl;
  }

  function setBarState(tone, text){
    ensureBar();
    lastStatusTone = tone || "";
    lastStatusText = text || "";
    barEl.className = "jp-sync-bar" + (tone ? " " + tone : "");
    barMsgEl.textContent = text;
    renderBarButtons();
  }

  function renderBarButtons(){
    if(!barActsEl) return;
    var hasTok = !!getToken();
    var wantMode = hasTok ? "connected" : "disconnected";
    if(currentMode === wantMode) return;
    currentMode = wantMode;
    barActsEl.innerHTML = "";

    if(hasTok){
      var syncBtn = document.createElement("button");
      syncBtn.type = "button";
      syncBtn.className = "jp-sync-btn primary";
      syncBtn.textContent = "🔄 立即同步";
      syncBtn.addEventListener("click", function(){ syncNow({ manual: true }); });

      var pairBtn = document.createElement("button");
      pairBtn.type = "button";
      pairBtn.className = "jp-sync-btn";
      pairBtn.textContent = "🔗 复制配对链接";
      pairBtn.addEventListener("click", function(){
        var link = "https://acangstudy.github.io/#k=" + getToken();
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(link).then(function(){
            pairBtn.textContent = "✓ 已复制配对链接";
            setTimeout(function(){ pairBtn.textContent = "🔗 复制配对链接"; }, 2200);
          }).catch(function(){ prompt("请复制下方配对链接到另一台设备打开：", link); });
        }else{
          prompt("请复制下方配对链接到另一台设备打开：", link);
        }
      });

      var changeBtn = document.createElement("button");
      changeBtn.type = "button";
      changeBtn.className = "jp-sync-btn";
      changeBtn.textContent = "🔑 换暗号";
      changeBtn.addEventListener("click", promptAndConnectToken);

      barActsEl.appendChild(syncBtn);
      barActsEl.appendChild(pairBtn);
      barActsEl.appendChild(changeBtn);
    }else{
      var connectBtn = document.createElement("button");
      connectBtn.type = "button";
      connectBtn.className = "jp-sync-btn primary";
      connectBtn.textContent = "🔑 粘贴暗号开启同步";
      connectBtn.addEventListener("click", promptAndConnectToken);
      barActsEl.appendChild(connectBtn);
    }
  }

  function promptAndConnectToken(){
    var raw = prompt("粘贴你的云端暗号（32位字母数字）或完整配对链接：");
    if(raw === null) return;
    var tok = extractTokenFromInput(raw);
    if(!tok){
      alert("暗号格式不对，请完整复制暗号或配对链接。");
      return;
    }
    setBarState("", "☁️ 正在验证暗号…");
    fetch(API + "/state", {
      method: "GET",
      headers: { "Authorization": "Bearer " + tok }
    }).then(function(r){
      if(r.status === 401) throw new Error("unauthorized");
      if(!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function(){
      saveToken(tok);
      currentMode = ""; // 强制重绘按钮
      renderReportLinkState();
      syncNow({ manual: true });
    }).catch(function(err){
      var msg = err && err.message === "unauthorized"
        ? "☁️ 暗号不对，请核对后重试"
        : "☁️ 验证暗号失败（请检查网络），未保存";
      setBarState("err", msg);
      alert(err && err.message === "unauthorized" ? "暗号不对，请核对后再试。" : "验证暗号失败，请稍后重试。");
    });
  }

  function buildDirtyPayload(meta, keysOverride){
    var localKeys = listLocalSyncKeys();
    var out = {};
    var keys = keysOverride || Object.keys(meta.dirty);
    for(var i = 0; i < keys.length; i++){
      var k = keys[i];
      if(!SYNC_KEY_RE.test(k)) continue;
      if(typeof localKeys[k] === "string"){
        out[k] = { value: localKeys[k], updatedAt: meta.ts[k] || Date.now() };
      }
    }
    return out;
  }

  function pushDirty(opts){
    opts = opts || {};
    var tok = getToken();
    if(!tok) return Promise.resolve(false);
    var meta = loadMeta();
    var payloadKeys = buildDirtyPayload(meta);
    var names = Object.keys(payloadKeys);
    if(!names.length) return Promise.resolve(true);

    if(!opts.keepalive) setBarState("", "☁️ 正在同步新进度…");
    return fetch(API + "/state", {
      method: "POST",
      keepalive: !!opts.keepalive,
      headers: { "Authorization": "Bearer " + tok, "Content-Type": "application/json" },
      body: JSON.stringify({ keys: payloadKeys })
    }).then(function(r){
      if(!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function(res){
      var fresh = loadMeta();
      for(var i = 0; i < names.length; i++){
        var k = names[i];
        if(fresh.ts[k] === payloadKeys[k].updatedAt){
          delete fresh.dirty[k];
        }
        if(res && res.keys && res.keys[k]){
          fresh.ts[k] = Number(res.keys[k].updatedAt) || fresh.ts[k];
        }
      }
      fresh.lastSyncAt = Number(res && res.updatedAt) || Date.now();
      saveMeta(fresh);
      if(!opts.keepalive){
        setBarState("ok", "☁️ ✓ 题库进度已云端同步 (" + fmtTime() + ")");
      }
      return true;
    }).catch(function(err){
      if(!opts.keepalive){
        setBarState("warn", "☁️ 云端上传失败（进度仍安全保存在本机）");
      }
      return false;
    });
  }

  function syncNow(opts){
    opts = opts || {};
    var tok = getToken();
    if(!tok){
      setBarState("warn", "☁️ 云端题库同步未连接");
      return Promise.resolve(false);
    }
    if(syncInFlight){
      syncQueued = true;
      return syncInFlight;
    }

    if(debounceTimer){ clearTimeout(debounceTimer); debounceTimer = null; }
    setBarState("", "☁️ 正在同步云端题库…");

    syncInFlight = fetch(API + "/state", {
      method: "GET",
      headers: { "Authorization": "Bearer " + tok }
    }).then(function(r){
      if(r.status === 401) throw new Error("unauthorized");
      if(!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function(remote){
      var remoteUpdatedAt = Number(remote && remote.updatedAt) || 0;
      var remoteKeys = isPlainObject(remote && remote.keys) ? remote.keys : {};
      var localKeys = listLocalSyncKeys();
      var meta = loadMeta();

      var allKeySet = {};
      Object.keys(localKeys).forEach(function(k){ allKeySet[k] = true; });
      Object.keys(remoteKeys).forEach(function(k){ if(SYNC_KEY_RE.test(k)) allKeySet[k] = true; });

      var pulledKeys = [];
      var toPush = {};
      var now = Date.now();

      Object.keys(allKeySet).forEach(function(k){
        var hasL = typeof localKeys[k] === "string";
        var rEntry = remoteKeys[k];
        var hasR = isPlainObject(rEntry) && typeof rEntry.value === "string";
        var rVal = hasR ? rEntry.value : "";
        var rTs = hasR ? (Number(rEntry.updatedAt) || 0) : 0;
        var lVal = hasL ? localKeys[k] : "";
        var lTs = Number(meta.ts[k]) || 0;
        var isDirty = !!meta.dirty[k];

        if(hasR && !hasL){
          applyingRemote = true;
          lsSetRaw(k, rVal);
          applyingRemote = false;
          meta.ts[k] = rTs || now;
          delete meta.dirty[k];
          pulledKeys.push(k);
        }else if(hasL && !hasR){
          var tsPush = lTs || now;
          meta.ts[k] = tsPush;
          toPush[k] = { value: lVal, updatedAt: tsPush };
        }else if(hasL && hasR){
          if(lVal === rVal){
            meta.ts[k] = Math.max(lTs, rTs);
            delete meta.dirty[k];
          }else if(!isDirty && lTs > 0 && rTs > lTs){
            // 本机未改且远端更新较新（支持另一端重置题库后同步下来）
            applyingRemote = true;
            lsSetRaw(k, rVal);
            applyingRemote = false;
            meta.ts[k] = rTs;
            delete meta.dirty[k];
            pulledKeys.push(k);
          }else if(isDirty && lTs > rTs && rTs <= (meta.lastSyncAt || 0)){
            toPush[k] = { value: lVal, updatedAt: lTs };
          }else{
            var mergedVal = mergeStudyValue(lVal, rVal, lTs, rTs);
            if(mergedVal !== lVal){
              applyingRemote = true;
              lsSetRaw(k, mergedVal);
              applyingRemote = false;
              pulledKeys.push(k);
            }
            if(mergedVal !== rVal){
              var mergeTs = Math.max(now, lTs, rTs + 1);
              meta.ts[k] = mergeTs;
              meta.dirty[k] = true;
              toPush[k] = { value: mergedVal, updatedAt: mergeTs };
            }else{
              meta.ts[k] = Math.max(lTs, rTs);
              delete meta.dirty[k];
            }
          }
        }
      });

      saveMeta(meta);

      var pushNames = Object.keys(toPush);
      var afterPush = pushNames.length
        ? fetch(API + "/state", {
            method: "POST",
            headers: { "Authorization": "Bearer " + tok, "Content-Type": "application/json" },
            body: JSON.stringify({ keys: toPush })
          }).then(function(r){
            if(!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
          }).then(function(res){
            var m2 = loadMeta();
            pushNames.forEach(function(k){
              if(m2.ts[k] === toPush[k].updatedAt) delete m2.dirty[k];
              if(res && res.keys && res.keys[k]) m2.ts[k] = Number(res.keys[k].updatedAt) || m2.ts[k];
            });
            var finalTs = Number(res && res.updatedAt) || remoteUpdatedAt || Date.now();
            m2.lastSyncAt = finalTs;
            saveMeta(m2);
            return finalTs;
          })
        : Promise.resolve((function(){
            meta.lastSyncAt = Math.max(meta.lastSyncAt || 0, remoteUpdatedAt);
            saveMeta(meta);
            return remoteUpdatedAt;
          })());

      return afterPush.then(function(finalTs){
        var hitCurrent = pulledKeys.some(isRelevantKeyForCurrentPage);
        if(hitCurrent){
          try{
            var prevReloadTs = sessionStorage.getItem(RELOAD_TS_KEY);
            var tagTs = String(finalTs || remoteUpdatedAt || Date.now());
            if(prevReloadTs !== tagTs){
              sessionStorage.setItem(RELOAD_TS_KEY, tagTs);
              sessionStorage.setItem(RELOAD_MSG_KEY, "☁️ ✓ 已从云端同步最新题库进度 (" + fmtTime() + ")");
              location.reload();
              return true;
            }
          }catch(e){}
        }
        var msg = opts.manual
          ? (pulledKeys.length || pushNames.length
              ? "☁️ ✓ 同步完成（已更新 " + (pulledKeys.length + pushNames.length) + " 项，" + fmtTime() + "）"
              : "☁️ ✓ 已是最新云端进度 (" + fmtTime() + ")")
          : "☁️ ✓ 题库进度已云端同步 (" + fmtTime() + ")";
        setBarState("ok", msg);
        return true;
      });
    }).catch(function(err){
      if(err && err.message === "unauthorized"){
        setBarState("err", "☁️ 暗号已失效，请点「换暗号」重新连接");
      }else{
        setBarState("warn", "☁️ 云端暂未连上（已优先使用本机进度）");
      }
      return false;
    }).finally(function(){
      syncInFlight = null;
      if(syncQueued){
        syncQueued = false;
        setTimeout(function(){ syncNow({ manual: false }); }, 200);
      }
    });

    return syncInFlight;
  }

  // 监听本机 localStorage 改动：自动记录时间戳并防抖上传
  function markLocalWrite(k){
    if(applyingRemote || !SYNC_KEY_RE.test(String(k))) return;
    var meta = loadMeta();
    meta.ts[k] = Date.now();
    meta.dirty[k] = true;
    saveMeta(meta);
    if(getToken()){
      setBarState("", "☁️ 有新进度，准备自动同步…");
      if(debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function(){ pushDirty({ keepalive: false }); }, 1200);
    }
  }

  try{
    Storage.prototype.setItem = function(k, v){
      origSetItem.apply(this, arguments);
      if(this === window.localStorage) markLocalWrite(k);
    };
    Storage.prototype.removeItem = function(k){
      origRemoveItem.apply(this, arguments);
      if(this === window.localStorage && !applyingRemote && SYNC_KEY_RE.test(String(k))){
        var meta = loadMeta();
        delete meta.dirty[k];
        delete meta.ts[k];
        saveMeta(meta);
      }
    };
  }catch(e){}

  // 切后台 / 关页面前冲刷尚未上传的进度
  function flushOnHide(){
    var meta = loadMeta();
    if(Object.keys(meta.dirty).length && getToken()){
      pushDirty({ keepalive: true });
    }
  }
  document.addEventListener("visibilitychange", function(){
    if(document.visibilityState === "hidden") flushOnHide();
  });
  window.addEventListener("pagehide", flushOnHide);

  // 原有「一键复制今日进度汇报」状态条与点击联动
  function statusEl(btn){
    var s = document.getElementById("cloudSyncStatus");
    if(!s){
      s = document.createElement("div");
      s.id = "cloudSyncStatus";
      s.style.cssText = "margin:8px 0;font-size:14px;font-weight:700;";
      btn.parentNode.insertBefore(s, btn.nextSibling);
    }
    return s;
  }
  function toastReport(btn, msg, ok){
    var s = statusEl(btn);
    s.style.color = ok ? "#15803d" : "#b45309";
    s.textContent = msg;
  }
  function renderReportLinkState(){
    var btn = document.getElementById("copyReportBtn");
    var pre = document.getElementById("reportPreview");
    if(!btn || !pre) return;
    var s = statusEl(btn);
    s.innerHTML = "";
    if(getToken()){
      s.style.color = "#15803d";
      s.textContent = "☁️ 云端已连接：点上面的复制按钮会自动上传汇报与题库进度";
    }else{
      s.style.color = "#b45309";
      s.appendChild(document.createTextNode("☁️ 未连接云端 "));
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = "粘贴暗号连接";
      b.style.cssText = "padding:4px 10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;font-weight:700;cursor:pointer;";
      b.addEventListener("click", promptAndConnectToken);
      s.appendChild(b);
    }
  }

  function initReportHook(){
    var btn = document.getElementById("copyReportBtn");
    var pre = document.getElementById("reportPreview");
    if(!btn || !pre) return;
    renderReportLinkState();
    btn.addEventListener("click", function(){
      var t = getToken();
      if(!t){
        toastReport(btn, "☁️ 未连接云端（已复制，可照旧发给我）", false);
        return;
      }
      toastReport(btn, "☁️ 正在上传汇报与题库进度…", false);
      var p1 = fetch(API + "/report", {
        method: "POST",
        headers: { "Authorization": "Bearer " + t, "Content-Type": "application/json" },
        body: JSON.stringify({ text: pre.textContent, page: location.pathname })
      }).then(function(r){ if(!r.ok) throw new Error(r.status); return true; });
      var p2 = pushDirty({ keepalive: false });
      Promise.all([p1, p2]).then(function(){
        toastReport(btn, "☁️ ✓ 汇报与题库进度已同步到云端，不用再发给我了", true);
      }).catch(function(){
        toastReport(btn, "☁️ 同步失败（网络或暗号不对），请照旧把已复制的汇报发给我", false);
      });
    });
  }

  function init(){
    ensureBar();
    initReportHook();

    var reloadMsg = "";
    try{
      reloadMsg = sessionStorage.getItem(RELOAD_MSG_KEY) || "";
      if(reloadMsg) sessionStorage.removeItem(RELOAD_MSG_KEY);
    }catch(e){}

    if(!getToken()){
      setBarState("warn", "☁️ 云端题库同步未连接");
      return;
    }

    if(reloadMsg){
      setBarState("ok", reloadMsg);
      return;
    }
    syncNow({ manual: false });
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
  }else{
    init();
  }
})();
