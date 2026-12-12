(function(){
  var css='#devcard{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;padding:16px 18px;margin-bottom:16px;border-radius:18px;color:#E7F1EE;text-decoration:none;cursor:pointer;background:radial-gradient(120% 140% at 85% 0%,#1B4A41 0%,#0C1917 62%);border:1px solid #F2C14E;box-shadow:0 6px 20px rgba(16,48,43,.15)}'+
  '#devcard .dv-b{flex:none;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#F2C14E,#B8860B);color:#2B1D00;font-weight:800;font-size:1.15rem;letter-spacing:.5px;box-shadow:0 0 0 3px rgba(242,193,78,.3)}'+
  '#devcard .dv-t{flex:1;min-width:0}'+
  '#devcard .dv-r{display:inline-block;font-size:.72rem;font-weight:600;color:#2B1D00;background:linear-gradient(135deg,#F2C14E,#B8860B);padding:1px 10px;border-radius:99px;margin-bottom:2px}'+
  '#devcard .dv-n{font-weight:700;font-size:1.05rem;line-height:1.5}'+
  '#devcard .dv-u{display:inline-flex;align-items:center;gap:6px;margin-top:4px;color:#3FC3A8;font-size:.92rem;direction:ltr}'+
  '#devcard .dv-u svg{width:16px;height:16px}';
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  var HTML='<div class="dv-b" aria-hidden="true">IT</div>'+
    '<div class="dv-t"><span class="dv-r">المطور</span>'+
    '<div class="dv-n">محمد عبد الرضا</div>'+
    '<span class="dv-u"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 3.5 2.8 10.7c-.9.4-.9 1.1-.2 1.3l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3-14.3c.3-1.2-.4-1.7-1.4-1.3Z"/></svg>@y_lo7</span></div>';

  function onHome(){
    var n=document.getElementById("nav");
    if(!n||n.hidden)return false;
    var t=n.querySelector('.tab[data-v="home"]');
    return !!t&&t.getAttribute("aria-selected")==="true";
  }
  function put(){
    var m=document.getElementById("main");if(!m)return;
    var c=document.getElementById("devcard");
    if(!onHome()){if(c)c.remove();return}
    if(c&&m.firstChild===c)return;
    if(c)c.remove();
    var d=document.createElement("a");
    d.id="devcard";d.href="https://t.me/y_lo7";
    d.addEventListener("click",function(e){
      e.preventDefault();
      var hid=false,h=function(){if(document.hidden)hid=true};
      document.addEventListener("visibilitychange",h);
      location.href="tg://resolve?domain=y_lo7";
      setTimeout(function(){
        document.removeEventListener("visibilitychange",h);
        if(!hid&&!document.hidden)window.open("https://web.telegram.org/k/#@y_lo7","_blank");
      },1800);
    });
    d.setAttribute("aria-label","حساب المطور محمد عبد الرضا على تلكرام");
    d.innerHTML=HTML;
    m.insertBefore(d,m.firstChild);
  }
  var m=document.getElementById("main");
  if(m)new MutationObserver(put).observe(m,{childList:true});
  put();
})();
