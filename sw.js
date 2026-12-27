/* Life Planner PWA shell cache. Supabase and third-party requests are never cached. */
var VERSION='life-planner-shell-v2';
var SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.svg','./icon-512.svg','./icon-maskable-512.svg','./apple-touch-icon.svg'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(VERSION).then(function(c){return Promise.all(SHELL.map(function(url){return c.add(url).catch(function(){return null})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return (k.indexOf('life-planner-shell-')===0||k==='planner-v1')&&k!==VERSION}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
 var req=e.request;if(req.method!=='GET')return;
 var url=new URL(req.url);
 if(url.origin!==self.location.origin)return;
 if(/\.supabase\.(co|in)$/.test(url.hostname))return;
 if(req.mode==='navigate'){
  e.respondWith(fetch(req).then(function(res){if(res&&res.ok){var copy=res.clone();caches.open(VERSION).then(function(c){c.put('./index.html',copy)})}return res}).catch(function(){return caches.match('./index.html').then(function(r){return r||caches.match('./')})}));
  return;
 }
 e.respondWith(fetch(req).then(function(res){if(res&&res.ok){var copy=res.clone();caches.open(VERSION).then(function(c){c.put(req,copy)})}return res}).catch(function(){return caches.match(req)}));
});
