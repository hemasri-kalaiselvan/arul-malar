(function(){
var MIN=14,MAX=40,DEF=18,fs=DEF;
try{var s=parseInt(localStorage.getItem("fs"),10);if(s>=MIN&&s<=MAX)fs=s;}catch(e){}
function set(v){fs=Math.max(MIN,Math.min(MAX,v));document.documentElement.style.setProperty("--fs",fs+"px");try{localStorage.setItem("fs",fs);}catch(e){}}
set(fs);
var H=document.querySelector("header"),T=H&&H.querySelector("h1");
function fit(){if(!T)return;H.classList.remove("wrap");if(T.scrollWidth>T.clientWidth+1)H.classList.add("wrap");}
fit();window.addEventListener("resize",fit);window.addEventListener("load",fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
document.getElementById("dec").onclick=function(){set(fs-2)};
document.getElementById("inc").onclick=function(){set(fs+2)};
document.getElementById("rst").onclick=function(){set(DEF)};
var P=window.PAGE;if(!P)return;
function esc(t){return t.replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]});}
var h=P.note?'<p class="note">'+esc(P.note)+'</p>':'';
P.verses.forEach(function(v,i){
if(v&&typeof v==="object"){
if(v.h){h+='<h2 class="sec" id="v'+i+'">'+esc(v.h)+'</h2>';return;}
var lab=v.n?'<div class="n">'+esc(v.n)+'</div>':'';
if(v.t===null){h+='<div class="card">'+lab+'<div class="note">இந்த PDF-ல் இந்தப் பாடல் இல்லை; விரைவில் சேர்க்கப்படும்.</div></div>';return;}
h+='<div class="card" id="v'+i+'">'+lab+'<div class="ta">'+esc(v.t)+'</div>'+(v.p?'<div class="note">இந்தப் பாடலின் ஒரு பகுதி மட்டுமே PDF-ல் உள்ளது.</div>':'')+'</div>';return;}
h+='<div class="card"><div class="n">'+(i+(P.start===undefined?1:P.start))+'</div>'+(v?'<div class="ta">'+esc(v)+'</div>':'<div class="note">விரைவில் சேர்க்கப்படும்.</div>')+'</div>';});
document.getElementById("out").innerHTML=h;
if(P.menu){
var items=[],pm="";P.verses.forEach(function(v,i){if(!v||typeof v!=="object")return;if(P.menu==="h"){if(v.h){items.push([i,v.h]);pm="";}else if(v.m&&v.m!==pm){items.push([i,"– "+v.m]);pm=v.m;}}else if(v.n)items.push([i,v.n]);});
var mb=document.createElement("button");mb.id="mbtn";mb.setAttribute("aria-label","Menu");mb.setAttribute("aria-expanded","false");mb.innerHTML="&#9776;";H.appendChild(mb);H.classList.add("hasmenu");fit();
var pn=document.createElement("nav");pn.id="mpanel";pn.hidden=true;
pn.innerHTML=items.map(function(x){return '<a href="#v'+x[0]+'" data-i="'+x[0]+'">'+esc(x[1])+'</a>';}).join("");
H.appendChild(pn);
function close(){pn.hidden=true;mb.setAttribute("aria-expanded","false");}
mb.onclick=function(e){e.stopPropagation();var o=pn.hidden;pn.hidden=!o;mb.setAttribute("aria-expanded",o?"true":"false");};
pn.onclick=function(e){var t=e.target.closest("a");if(!t)return;e.preventDefault();var el=document.getElementById("v"+t.getAttribute("data-i"));close();if(el){el.style.scrollMarginTop=(H.offsetHeight+8)+"px";el.scrollIntoView({block:"start"});}};
document.addEventListener("click",function(e){if(!H.contains(e.target))close();});
}
})();

if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});}
