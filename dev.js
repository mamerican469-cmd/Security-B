(function(){
  var URL_="https://web.telegram.org/k/#@y_lo7";
  var css='#devcard{position:relative;overflow:hidden;padding:16px 18px;margin-bottom:16px;border-radius:18px;color:#E7F1EE;background:radial-gradient(120% 140% at 85% 0%,#1B4A41 0%,#0C1917 62%);border:1px solid #F2C14E;box-shadow:0 6px 20px rgba(16,48,43,.15)}'+
  '#devcard .dv-h{display:flex;align-items:center;gap:14px}'+
  '#devcard .dv-b{flex:none;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#F2C14E,#B8860B);color:#2B1D00;font-weight:800;font-size:1.15rem;letter-spacing:.5px;box-shadow:0 0 0 3px rgba(242,193,78,.3)}'+
  '#devcard .dv-t{flex:1;min-width:0}'+
  '#devcard .dv-r{display:inline-block;font-size:.72rem;font-weight:600;color:#2B1D00;background:linear-gradient(135deg,#F2C14E,#B8860B);padding:1px 10px;border-radius:99px;margin-bottom:2px}'+
  '#devcard .dv-n{font-weight:700;font-size:1.05rem;line-height:1.5}'+
  '#devcard .dv-u{color:#3FC3A8;font-size:.92rem;direction:ltr;text-align:end}'+
  '#devcard .dv-a{display:flex;gap:8px;margin-top:14px}'+
  '#devcard .dv-a a,#devcard .dv-a button{font:inherit;font-size:.92rem;cursor:pointer;text-decoration:none;text-align:center;border-radius:10px;padding:9px 16px}'+
  '#devcard .dv-a a{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#3FC3A8;color:#06201A;font-weight:600;border:1px solid #3FC3A8}'+
  '#devcard .dv-a a svg{width:16px;height:16px}'+
  '#devcard .dv-a button{background:none;color:#E7F1EE;border:1px solid rgba(231,241,238,.35)}';
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  var HTML='<div class="dv-h"><div class="dv-b" aria-label="وسام المطور">IT</div>'+
    '<div class="dv-t"><span class="dv-r">المطور</span><div class="dv-n">محمد عبد الرضا</div>'+
    '<div class="dv-u">@y_lo7</div></div></div>'+
    '<div class="dv-a"><a href="'+URL_+'" target="_blank" rel="noopener noreferrer">'+
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 3.5 2.8 10.7c-.9.4-.9 1.1-.2 1.3l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3-14.3c.3-1.2-.4-1.7-1.4-1.3Z"/></svg>'+
    'تواصل عبر تلكرام</a><button type="button" id="dv-cp">نسخ اليوزر</button></div>';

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
    var d=document.createElement("section");
    d.id="devcard";d.innerHTML=HTML;
    d.querySelector("#dv-cp").onclick=function(){
      var b=this;
      var ok=function(){b.textContent="تم النسخ";setTimeout(function(){b.textContent="نسخ اليوزر"},1500)};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText("@y_lo7").then(ok).catch(function(){});
    };
    m.insertBefore(d,m.firstChild);
  }
  var m=document.getElementById("main");
  if(m)new MutationObserver(put).observe(m,{childList:true});
  put();
})();
