/* 云端打卡同步：点「复制汇报」时，顺手把汇报存到私人云端。暗号只存在本机浏览器里。 */
(function(){
  var API = "https://jp-study-sync.jp-study-bark-reminder.workers.dev";
  var KEY = "jpSyncToken";
  var HEX = /^[0-9a-f]{16,64}$/i;
  function save(t){
    try{ localStorage.setItem(KEY, t); }catch(e){}
    try{ document.cookie = KEY + "=" + t + ";max-age=31536000;path=/;SameSite=Lax"; }catch(e){}
  }
  function token(){
    var t = "";
    try{ t = localStorage.getItem(KEY) || ""; }catch(e){}
    if(!t){ var m = document.cookie.match(new RegExp("(?:^|; )" + KEY + "=([0-9a-f]+)", "i")); if(m) t = m[1]; }
    return t;
  }
  try{
    var m = location.hash.match(/[#&]k=([0-9a-f]{16,64})/i);
    if(m){ save(m[1]); history.replaceState(null,"",location.pathname+location.search); }
  }catch(e){}

  function statusEl(btn){
    var s = document.getElementById("cloudSyncStatus");
    if(!s){ s = document.createElement("div"); s.id = "cloudSyncStatus";
      s.style.cssText = "margin:8px 0;font-size:14px;font-weight:700;";
      btn.parentNode.insertBefore(s, btn.nextSibling); }
    return s;
  }
  function toast(btn, msg, ok){
    var s = statusEl(btn);
    s.style.color = ok ? "#15803d" : "#b45309";
    s.textContent = msg;
  }
  function showState(btn){
    var s = statusEl(btn);
    if(token()){
      s.style.color = "#15803d";
      s.textContent = "☁️ 云端已连接：点上面的复制按钮会自动同步";
    }else{
      s.style.color = "#b45309";
      s.textContent = "☁️ 未连接云端 ";
      var b = document.createElement("button");
      b.type = "button"; b.textContent = "粘贴暗号连接";
      b.style.cssText = "padding:4px 10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;font-weight:700;";
      b.addEventListener("click", function(){
        var v = (prompt("粘贴你的云端暗号（32位字母数字）") || "").trim();
        if(HEX.test(v)){ save(v); showState(btn); }
        else if(v){ alert("暗号格式不对，请完整复制。"); }
      });
      s.appendChild(b);
    }
  }
  function init(){
    var btn = document.getElementById("copyReportBtn");
    var pre = document.getElementById("reportPreview");
    if(!btn || !pre) return;
    showState(btn);
    btn.addEventListener("click", function(){
      var t = token();
      if(!t){ toast(btn, "☁️ 未连接云端（已复制，可照旧发给我）", false); return; }
      toast(btn, "☁️ 正在同步云端…", false);
      fetch(API + "/report", { method:"POST",
        headers:{ "Authorization":"Bearer "+t, "Content-Type":"application/json" },
        body: JSON.stringify({ text: pre.textContent, page: location.pathname }) })
      .then(function(r){ if(!r.ok) throw new Error(r.status);
        toast(btn, "☁️ ✓ 已同步到云端，不用再发给我了", true); })
      .catch(function(){ toast(btn, "☁️ 同步失败（网络或暗号不对），请照旧把已复制的汇报发给我", false); });
    });
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
