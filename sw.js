const C="tg-v15";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["/","/cena/","/app.js","/icone/icon-192.png"])))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  if(u.pathname.endsWith(".jpg")||u.pathname.startsWith("/icone/")){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n})));
    return;
  }
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n}).catch(()=>caches.match(e.request)));
});
self.addEventListener("push",e=>{
  let d={};try{d=e.data.json()}catch(_){d={title:"Travel Guido",body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"Travel Guido",{body:d.body||"",icon:"/icone/icon-192.png",badge:"/icone/icon-192.png",data:{url:d.url||"/"}}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||"/";
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if("focus" in c){c.navigate(url);return c.focus()}}return clients.openWindow(url)}));
});
