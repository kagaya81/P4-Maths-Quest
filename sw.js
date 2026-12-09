/* P4 Quest offline support.
   The app page is fetched from the network first, so updates show up straight away;
   the saved copy is used when there is no connection. Fonts and the 3D library are
   kept after the first visit so they also work offline. */
const CACHE='p4quest-v21';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png',
'assets/avatars/astro.svg',
'assets/avatars/cat.svg',
'assets/avatars/dino.svg',
'assets/avatars/dog.svg',
'assets/avatars/dragon.svg',
'assets/avatars/fox.svg',
'assets/avatars/koala.svg',
'assets/avatars/merlion.svg',
'assets/avatars/octopus.svg',
'assets/avatars/owl.svg',
'assets/avatars/panda.svg',
'assets/avatars/penguin.svg',
'assets/avatars/rabbit.svg',
'assets/avatars/robot.svg',
'assets/avatars/tiger.svg',
'assets/avatars/unicorn.svg',
'assets/bg/tall.webp',
'assets/bg/wide.webp',
'assets/icons/chest-open.webp',
'assets/icons/chest.webp',
'assets/icons/coins.webp',
'assets/icons/map.webp',
'assets/icons/paper.webp',
'assets/icons/shop.webp',
'assets/icons/trophy.webp',
'assets/mascot/cheer.webp',
'assets/mascot/point.webp',
'assets/mascot/think.webp',
'assets/mascot/wave.webp',
'assets/subjects/chi.webp',
'assets/subjects/eng.webp',
'assets/subjects/math.webp',
'assets/subjects/sci.webp',
'assets/worlds/cci.webp',
'assets/worlds/ccy.webp',
'assets/worlds/cexam.webp',
'assets/worlds/cju.webp',
'assets/worlds/cyd.webp',
'assets/worlds/czi.webp',
'assets/worlds/data.webp',
'assets/worlds/dec.webp',
'assets/worlds/ecloze.webp',
'assets/worlds/eedit.webp',
'assets/worlds/eexam.webp',
'assets/worlds/egram.webp',
'assets/worlds/eread.webp',
'assets/worlds/esynth.webp',
'assets/worlds/evocab.webp',
'assets/worlds/fm.webp',
'assets/worlds/frac.webp',
'assets/worlds/ops.webp',
'assets/worlds/round.webp',
'assets/worlds/sbody.webp',
'assets/worlds/shape.webp',
'assets/worlds/sheat.webp',
'assets/worlds/slight.webp',
'assets/worlds/smatter.webp',
'assets/worlds/splant.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(r).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
    return;
  }
  if(/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));return res}).catch(()=>m);return m||net}));
  }
});
