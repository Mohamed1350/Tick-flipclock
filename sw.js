// Bump VERSION on every release
const VERSION='tick-v17';
const SHELL=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>Promise.allSettled(SHELL.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tick-')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)&&!u.href.startsWith('https://www.gstatic.com/firebasejs/')))return;
 e.respondWith((async()=>{const c=await caches.open(VERSION),hit=await c.match(r,{ignoreSearch:r.mode==='navigate'});
  const net=fetch(r,r.mode==='navigate'?{cache:'no-store'}:{}).then(async res=>{if(res.ok||res.type==='opaque')await c.put(r,res.clone());return res});
  if(r.mode==='navigate'){try{const res=await Promise.race([net,new Promise((_,no)=>setTimeout(no,8000))]);if(res.ok)return res}catch(_){}return hit||await c.match('index.html')||net}
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net})())});
