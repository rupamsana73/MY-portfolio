const version='rs-offline-20261223-3';
const shell=['/','/index.html','/app.js','/data.js','/runner.js','/motion.js','/byte.js','/lab.js','/stats.js','/plus.js','/arcade.js','/lang.js','/style.css','/motion.css','/byte.css','/lab.css','/plus.css','/icon192.png','/icon512.png','/qr.png','/app.webmanifest','/Rupam-Sana.vcf','/Rupam-Sana-Resume.pdf','/demo.html?0','/demo.html?1','/demo.html?2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rs-offline-')&&k!==version).map(k=>caches.delete(k))))])));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||(!shell.includes(u.pathname+u.search)&&u.pathname!=='/'))return;
 const key=u.pathname==='/'?'/':u.pathname+u.search;
 e.respondWith((async()=>{
 const c=await caches.open(version);
 try{const response=await fetch(e.request);if(response.status===200&&!response.redirected)await c.put(key,response.clone());return response}
 catch{return await c.match(key)||Response.error()}
 })())
});
