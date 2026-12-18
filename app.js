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
if(v.h){h+='<h2 class="sec">'+esc(v.h)+'</h2>';return;}
var lab=v.n?'<div class="n">'+esc(v.n)+'</div>':'';
if(v.t===null){h+='<div class="card">'+lab+'<div class="note">இந்த PDF-ல் இந்தப் பாடல் இல்லை; விரைவில் சேர்க்கப்படும்.</div></div>';return;}
h+='<div class="card">'+lab+'<div class="ta">'+esc(v.t)+'</div>'+(v.p?'<div class="note">இந்தப் பாடலின் ஒரு பகுதி மட்டுமே PDF-ல் உள்ளது.</div>':'')+'</div>';return;}
h+='<div class="card"><div class="n">'+(i+(P.start===undefined?1:P.start))+'</div>'+(v?'<div class="ta">'+esc(v)+'</div>':'<div class="note">விரைவில் சேர்க்கப்படும்.</div>')+'</div>';});
if(P.link)h+='<p class="note"><a href="'+P.link+'" target="_blank" rel="noopener">shaivam.org</a></p>';
document.getElementById("out").innerHTML=h;
})();
