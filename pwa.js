(function(){
  if("serviceWorker" in navigator)addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
  var standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  var get=function(){try{return localStorage.getItem("ins")}catch(e){return null}};
  var set=function(){try{localStorage.setItem("ins","1")}catch(e){}};
  if(standalone||get())return;
  var deferred=null,box=null;
  function show(){
    if(box||(!deferred&&!ios))return;
    box=document.createElement("div");
    box.setAttribute("role","dialog");
    box.style.cssText="position:fixed;inset-inline:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:20;max-width:480px;margin:0 auto;padding:16px 18px;border-radius:16px;background:var(--card,#fff);color:var(--ink,#12302B);border:1px solid var(--line,#DAE3E0);box-shadow:0 8px 30px rgba(0,0,0,.25);font-family:inherit";
    box.innerHTML='<b style="display:block;margin-bottom:4px">ثبّت المنصة كتطبيق</b><div style="font-size:.9rem;opacity:.75;margin-bottom:12px">'+(deferred?"تفتح من الشاشة الرئيسية وتوصلك بسرعة.":"اضغط زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية».")+'</div><div style="display:flex;gap:8px">'+(deferred?'<button id="pwa-i" style="font:inherit;font-weight:600;cursor:pointer;border:0;border-radius:10px;padding:9px 18px;background:var(--accent,#0B6B5B);color:var(--on,#fff)">تثبيت التطبيق</button>':"")+'<button id="pwa-l" style="font:inherit;cursor:pointer;border-radius:10px;padding:9px 18px;background:none;color:var(--accent,#0B6B5B);border:1px solid var(--accent,#0B6B5B)">لاحقاً</button></div>';
    document.body.appendChild(box);
    var close=function(){set();box.remove();box=null};
    box.querySelector("#pwa-l").onclick=close;
    var b=box.querySelector("#pwa-i");
    if(b)b.onclick=function(){deferred.prompt();deferred.userChoice.then(close)};
  }
  addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;setTimeout(show,2500)});
  addEventListener("appinstalled",function(){set();if(box){box.remove();box=null}});
  if(ios)addEventListener("load",function(){setTimeout(show,2500)});
})();
