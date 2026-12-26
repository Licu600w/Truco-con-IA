/* Guarda el anotador en el teléfono para que abra sin internet. No toca el juego. */
var C='anotador-v1',P='anotador.html';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.add(new Request(P,{cache:'reload'}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!/\/anotador\.html$/.test(u.pathname))return;
  /* abre al toque la copia guardada y, si hay internet, la actualiza para la próxima */
  var red=fetch(P,{cache:'no-cache'}).then(function(r){if(!r.ok)return r;var k=r.clone();return caches.open(C).then(function(c){return c.put(P,k)}).then(function(){return r})});
  e.waitUntil(red.catch(function(){}));
  e.respondWith(caches.open(C).then(function(c){return c.match(P)}).then(function(r){return r||red}));
});
