/* 云端打卡同步：点「复制汇报」时，顺手把汇报存到私人云端。暗号只存在本机浏览器里。 */
(function(){
  var API = "https://jp-study-sync.jp-study-bark-reminder.workers.dev";
  var KEY = "jpSyncToken";
  try{
    var m = location.hash.match(/[#&]k=([0-9a-f]{16,64})/i);
    if(m){ localStorage.setItem(KEY, m[1]); history.replaceState(null,"",location.pathname+location.search); }
  }catch(e){}
  function token(){ try{ return localStorage.getItem(KEY)||""; }catch(e){ return ""; } }
  function toast(btn, msg, ok){
    var s = document.getElementById("cloudSyncStatus");
    if(!s){ s = document.createElement("div"); s.id = "cloudSyncStatus";
      s.style.cssText = "margin:8px 0;font-size:14px;font-weight:700;";
      btn.parentNode.insertBefore(s, btn.nextSibling); }
    s.style.color = ok ? "#15803d" : "#b45309";
    s.textContent = msg;
  }
  function init(){
    var btn = document.getElementById("copyReportBtn");
    var pre = document.getElementById("reportPreview");
    if(!btn || !pre) return;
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
