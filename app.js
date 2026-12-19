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
var P=window.PAGE;if(!P){initSearch(null);return;}
function isMk(c){return (c>="\u0BBE"&&c<="\u0BCD")||c==="\u0BD7"||c==="\u0B82"||c==="\u0BC0"||c==="\u0BBF";}
function nz(s){var o="",m=[],i,c,d;for(i=0;i<s.length;i++){c=s.charAt(i);
if("\u00B9\u00B2\u00B3\u2070\u2074\u2075\u2076\u2077\u2078\u2079\u200C\u200D".indexOf(c)>=0)continue;
var st=i;
if(c==="\u0BC6"||c==="\u0BC7"){d=s.charAt(i+1);if(d==="\u0BBE"){c=(c==="\u0BC6")?"\u0BCA":"\u0BCB";i++;}else if(d==="\u0BD7"&&c==="\u0BC6"){c="\u0BCC";i++;}}
else if(c==="\u0BB6"||c==="\u0BB7"||c==="\u0BB8")c="\u0B9A";
else if(c==="\u0BA3"||c==="\u0BA9")c="\u0BA8";
else c=c.toLowerCase();
o+=c;m.push(st);}
return {s:o,m:m};}
function toks(q){return nz(q.replace(/[.,!?;:"'()\-\u2013\u2014\u0964\u0965]+/g," ")).s.split(/\s+/).filter(Boolean);}
function hit(nd,tk){for(var i=0;i<tk.length;i++)if(nd.s.indexOf(tk[i])<0)return false;return true;}
function rng(nd,tk,text){var r=[],o=[],i,p,q,len=text.length;
for(i=0;i<tk.length;i++){p=0;while((p=nd.s.indexOf(tk[i],p))>=0){q=p+tk[i].length;r.push([nd.m[p],q<nd.m.length?nd.m[q]:len]);p=q;}}
r.sort(function(x,y){return x[0]-y[0];});
r.forEach(function(x){while(x[1]<len&&isMk(text.charAt(x[1])))x[1]++;var l=o[o.length-1];if(l&&x[0]<=l[1])l[1]=Math.max(l[1],x[1]);else o.push(x);});
return o;}
function hl(text,r,from,to){var h="",p=from,i,a,b;for(i=0;i<r.length;i++){a=Math.max(r[i][0],from);b=Math.min(r[i][1],to);if(b<=a)continue;h+=esc(text.slice(p,a))+"<mark>"+esc(text.slice(a,b))+"</mark>";p=b;}return h+esc(text.slice(p,to));}
function ents(P){var a=[];P.verses.forEach(function(v,i){var h=false,lab="",tx="";
if(v&&typeof v==="object"){if(v.h){h=true;tx=v.h;}else{lab=v.n||"";tx=v.t||"";}}else{lab=String(i+(P.start===undefined?1:P.start));tx=v||"";}
a.push({i:i,h:h,lab:lab,tx:tx,nd:nz(lab+" "+tx)});});return a;}

function initSearch(P){
var out=document.getElementById("out"),fsb=H.querySelector(".fs");
if(!out||!fsb)return;
var sb=document.createElement("button");sb.id="sbtn";sb.setAttribute("aria-label","Search");sb.setAttribute("aria-expanded","false");
sb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
H.insertBefore(sb,fsb);
var bar=document.createElement("div");bar.id="sbar";bar.hidden=true;
bar.innerHTML='<input id="sq" type="search" lang="ta" placeholder="தேடு… (Search)" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Search">'
+'<button id="mic" aria-label="Voice typing"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>'
+'<button id="sx" aria-label="Clear or close search">&#10005;</button><div id="sst" class="note" aria-live="polite"></div>';
H.appendChild(bar);
fit();
var inp=bar.querySelector("#sq"),mic=bar.querySelector("#mic"),sx=bar.querySelector("#sx"),st=bar.querySelector("#sst");
function say(t){st.textContent=t||"";}
var run,last="";

/* ---- voice typing ---- */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec=null,listening=false,verr=false;
function stopRec(){if(rec){try{rec.stop();}catch(e){}}}
mic.onclick=function(){
if(!SR){say("இந்த உலாவியில் குரல் தட்டச்சு இல்லை. Chrome-ல் திறக்கவும்.");return;}
if(listening){stopRec();return;}
verr=false;rec=new SR();rec.lang="ta-IN";rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;
rec.onstart=function(){listening=true;mic.classList.add("on");say("கேட்கிறேன்… பேசுங்கள்");};
rec.onresult=function(e){var t="",i;for(i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;inp.value=t;run();};
rec.onerror=function(e){verr=true;var c=e.error;
say(c==="not-allowed"||c==="service-not-allowed"?"மைக் அனுமதி தேவை. உலாவி settings-ல் அனுமதிக்கவும்.":c==="no-speech"?"குரல் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும்.":c==="network"?"குரல் தேடலுக்கு இணைய இணைப்பு தேவை.":c==="aborted"?"":"குரல் தேடல் தோல்வி ("+c+")");};
rec.onend=function(){listening=false;mic.classList.remove("on");if(!verr)run();};
try{rec.start();}catch(err){verr=true;say("மைக்கைத் தொடங்க முடியவில்லை.");}
};

/* ---- search on a text page ---- */
if(P){
var E=null;
function build(){var a=ents(P),els=[].filter.call(out.children,function(e){return e.tagName==="DIV"||e.tagName==="H2";});
a.forEach(function(e,k){e.el=els[k];e.ta=e.el&&e.el.querySelector(".ta");e.nl=e.el&&e.el.querySelector(".n");e.lit=false;});E=a;}
run=function(){
var tk=toks(inp.value),key=tk.join(" "),n=0,sec=false;
if(!E)build();
E.forEach(function(e){if(!e.el)return;var show;
if(!tk.length)show=true;else if(e.h){sec=hit(e.nd,tk);show=sec;}else show=sec||hit(e.nd,tk);
e.el.hidden=!show;
if(show&&tk.length&&!e.h&&e.tx)n++;
if(show&&tk.length){
if(e.h){e.el.innerHTML=hl(e.tx,rng(nz(e.tx),tk,e.tx),0,e.tx.length);e.lit=true;}
else{if(e.ta){e.ta.innerHTML=hl(e.tx,rng(nz(e.tx),tk,e.tx),0,e.tx.length);}
if(e.nl&&e.lab){e.nl.innerHTML=hl(e.lab,rng(nz(e.lab),tk,e.lab),0,e.lab.length);}
e.lit=true;}
}else if(e.lit){
if(e.h)e.el.textContent=e.tx;else{if(e.ta)e.ta.textContent=e.tx;if(e.nl&&e.lab)e.nl.textContent=e.lab;}
e.lit=false;}
});
say(tk.length?(n?n+" முடிவுகள்":"எதுவும் கிடைக்கவில்லை"):"");
if(key!==last){last=key;window.scrollTo(0,0);}
};
}
/* ---- search on the home page (all texts) ---- */
else{
var home=out.innerHTML,idx=null,loading=false;
var links=[].slice.call(out.querySelectorAll("a.card")).map(function(a){return [a.getAttribute("href"),a.textContent.replace(/\s+/g," ").trim()];});
function loadIdx(){if(loading)return;loading=true;var Ls=[],left=links.length;
links.forEach(function(l,k){Ls[k]=[];
fetch(l[0]).then(function(r){return r.text();}).then(function(t){
var m=t.match(/window\.PAGE=([\s\S]*?\});\s*<\/script>/),D=(new Function("return "+m[1]))();
ents(D).forEach(function(e){if(!e.tx)return;e.f=l[0];e.name=l[1];Ls[k].push(e);});
}).catch(function(){}).then(function(){if(--left===0){idx=[].concat.apply([],Ls);loading=false;run();}});});}
run=function(){
var tk=toks(inp.value),key=tk.join(" "),h="",n=0,shown=0,CAP=60;
if(!tk.length){if(last!==""){out.innerHTML=home;}last="";say("");return;}
if(!idx){say("ஏற்றுகிறது…");loadIdx();return;}
links.forEach(function(l){var nd=nz(l[1]);if(hit(nd,tk)){n++;shown++;h+='<a class="card" href="'+l[0]+'"><b>'+hl(l[1],rng(nd,tk,l[1]),0,l[1].length)+'</b></a>';}});
idx.forEach(function(e){if(!hit(e.nd,tk))return;n++;if(shown>=CAP)return;shown++;
var t=e.tx,r=rng(nz(t),tk,t),from=0,to=t.length,pre="",suf="";
if(t.length>220){from=Math.max(0,(r.length?r[0][0]:0)-50);to=Math.min(t.length,from+220);if(from>0)pre="… ";if(to<t.length)suf=" …";}
var body=pre+hl(t,r,from,to)+suf;
h+='<a class="card" href="'+e.f+'#v'+e.i+'"><div class="n">'+esc(e.name)+(e.lab?" · "+esc(e.lab):"")+'</div>'+(e.h?'<b>'+body+'</b>':'<div class="ta">'+body+'</div>')+'</a>';});
out.innerHTML=h;
say(n?(n>shown?n+" முடிவுகள் (முதல் "+shown+")":n+" முடிவுகள்"):"எதுவும் கிடைக்கவில்லை");
if(key!==last){last=key;window.scrollTo(0,0);}else last=key;
};
}

/* ---- open / close / typing ---- */
var tm;function sched(){clearTimeout(tm);tm=setTimeout(function(){run();},120);}
function openS(){bar.hidden=false;sb.setAttribute("aria-expanded","true");inp.focus();}
function shut(){stopRec();clearTimeout(tm);inp.value="";run();bar.hidden=true;sb.setAttribute("aria-expanded","false");say("");}
sb.onclick=function(){if(bar.hidden)openS();else shut();};
sx.onclick=function(){if(inp.value){stopRec();inp.value="";run();inp.focus();}else shut();};
inp.addEventListener("input",sched);
inp.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();clearTimeout(tm);run();inp.blur();}else if(e.key==="Escape")shut();});
}
function goHash(){var m=/^#(v\d+)$/.exec(location.hash),el=m&&document.getElementById(m[1]);if(!el)return;el.style.scrollMarginTop=(H.offsetHeight+8)+"px";el.scrollIntoView({block:"start"});el.classList.add("flash");}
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
setTimeout(goHash,60);window.addEventListener("load",function(){setTimeout(goHash,60);});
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
initSearch(P);
})();

if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});}
