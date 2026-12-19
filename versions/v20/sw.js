// Arul Malar service worker: caches everything for offline use.
// Bump CACHE whenever you update any page, so devices download the new version.
var CACHE = "arul-malar-v20";
var FILES = ["./","index.html","vishnu.html","lalitha.html","gayatri.html","thondathogai.html","thiruppavai.html","vinayagar-agaval.html","kandha-sashti-kavasam.html","thiruvempavai.html","kanakadhara.html","mahalakshmi-ashtakam.html","abirami.html","app.js","style.css","manifest.json","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));
});

self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});

// Cache first (ignoring ?v=28 style query strings), network as fallback.
self.addEventListener("fetch", function(e){
  if(e.request.method!=="GET") return;
  e.respondWith(
    caches.match(e.request,{ignoreSearch:true}).then(function(hit){
      return hit || fetch(e.request).then(function(res){
        if(res && res.ok && new URL(e.request.url).origin===location.origin){
          var copy=res.clone(); caches.open(CACHE).then(function(c){c.put(e.request,copy);});
        }
        return res;
      }).catch(function(){ if(e.request.mode==="navigate") return caches.match("index.html"); });
    })
  );
});
