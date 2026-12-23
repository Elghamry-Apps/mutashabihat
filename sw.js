// © 2026 Ahmed El-Ghamry. All rights reserved.
const CACHE="dabt-mutashabihat-v3.24.0";
const FILES=["./","index.html","data.js","quran1.js","quran2.js","quran3.js","quran4.js","search1.js","search2.js","search3.js","tajweed.js","lessons.js","karmani.js","levels.js","qiraat.js","khawatim.js","fawasil.js","awakhir.js","shatibiya.js","nasikh.js","asbab.js","surnames.js","timing.js","mushaf.js","logo.svg","manifest.json","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","amiri-quran.woff2","amiri.woff2","amiri-bold.woff2","amiri-latin.woff2","amiri-latin-bold.woff2","kufi.woff2","plex-400.woff2","plex-500.woff2","plex-700.woff2","plex-latin-400.woff2","plex-latin-500.woff2","plex-latin-700.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE&&!x.startsWith("audio-")).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  if(/^https:\/\/(everyayah\.com|cdn\.mp3quran\.net)\//.test(e.request.url)){e.respondWith(audResp(e.request));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return res}).catch(()=>e.request.mode==="navigate"?caches.match("index.html"):Response.error())))});

/* التلاوة المحمّلة: تُقدَّم من الذاكرة، مع دعم طلبات الأجزاء (Range) التي يحتاجها مشغّل الآيفون */
async function audResp(req){const hit=await caches.match(req.url);if(!hit)return fetch(req);const rg=req.headers.get("range");if(!rg)return hit;
  const buf=await hit.arrayBuffer(),L=buf.byteLength,m=/bytes=(\d*)-(\d*)/.exec(rg);let s=0,e=L-1;
  if(m){if(m[1]===""&&m[2]!==""){s=Math.max(0,L-+m[2])}else{s=+m[1]||0;if(m[2]!=="")e=Math.min(+m[2],L-1)}}
  return new Response(buf.slice(s,e+1),{status:206,headers:{"Content-Type":hit.headers.get("Content-Type")||"audio/mpeg","Content-Range":`bytes ${s}-${e}/${L}`,"Content-Length":String(e-s+1),"Accept-Ranges":"bytes"}})}
