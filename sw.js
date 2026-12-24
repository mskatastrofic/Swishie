// Network first, so your edits show up; the saved copy is used when offline.
const CACHE="swishie-v10",FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","art-elbow-d.webp","art-pull-d.webp","baloo-2-600.woff2","baloo-2-700.woff2","nunito-500.woff2","nunito-700.woff2","ball.png","buddy.webp","art-pound-d.webp","art-lowtips-d.webp","art-highlow-d.webp","art-vdrib-d.webp","art-pushpull-d.webp","art-inout-d.webp","art-cross-d.webp","art-legs-d.webp","art-back-d.webp","art-zig-d.webp","art-squat-d.webp","art-stepup-d.webp","art-hops-d.webp"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))});
