(function(){
var MIN=14,MAX=40,DEF=18,fs=DEF;
try{var s=parseInt(localStorage.getItem("fs"),10);if(s>=MIN&&s<=MAX)fs=s;}catch(e){}
function set(v){fs=Math.max(MIN,Math.min(MAX,v));document.documentElement.style.setProperty("--fs",fs+"px");try{localStorage.setItem("fs",fs);}catch(e){}}
set(fs);
document.getElementById("dec").onclick=function(){set(fs-2)};
document.getElementById("inc").onclick=function(){set(fs+2)};
document.getElementById("rst").onclick=function(){set(DEF)};
var P=window.PAGE;if(!P)return;
function esc(t){return t.replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]});}
var h=P.note?'<p class="note">'+esc(P.note)+'</p>':'';
P.verses.forEach(function(v,i){h+='<div class="card"><div class="n">'+(i+1)+'</div>'+(v?'<div class="ta">'+esc(v)+'</div>':'<div class="note">விரைவில் சேர்க்கப்படும்.</div>')+'</div>';});
if(P.link)h+='<p class="note"><a href="'+P.link+'" target="_blank" rel="noopener">shaivam.org</a></p>';
document.getElementById("out").innerHTML=h;
})();
