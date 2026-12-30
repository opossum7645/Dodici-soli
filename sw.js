const S=new URL('./',location).pathname,P='gioco|'+S+'|',V=P+"0b0d2f9106",F=["./","./assets/alegreya-sans-latin-500-normal-CI8wLRgG.woff2","./assets/alegreya-sans-latin-700-normal-CLfiacEI.woff2","./assets/alegreya-sans-latin-800-normal-CfQSeeeE.woff2","./assets/alegreya-sans-latin-900-normal-C5_-Wv2v.woff2","./assets/grenze-gotisch-latin-600-normal-DCD3dvFd.woff2","./assets/grenze-gotisch-latin-700-normal-g6QHxihQ.woff2","./assets/index-Bj5zBXR-.js","./assets/index-Ckz7Xl1P.css","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest"],I={ignoreSearch:true,ignoreVary:true};
const mine=u=>caches.open(V).then(c=>c.match(u,I));
const old=async n=>{if(n===V)return false;if(n.startsWith(P))return true;if(!n.startsWith('soli-'))return false;const k=await(await caches.open(n)).keys();return !k.length||new URL(k[0].url).pathname.startsWith(S)};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(async x=>await old(x)&&caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk'))return;
 if(r.mode==='navigate'){const net=fetch(u.pathname+u.search,{cache:'no-cache'}).then(x=>x.ok?x:Promise.reject());net.catch(()=>{});
  const slow=new Promise((_,no)=>setTimeout(no,3500));e.respondWith(Promise.race([net,slow]).catch(()=>mine('./').then(x=>x||net)));return}
 e.respondWith(mine(r).then(x=>x||fetch(r)))});
