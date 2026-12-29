const C='portugal-v1';const A=['./','index.html','manifest.webmanifest','icon.png','icon-192.png','greeting-ta.mp3','q1.mp3','q2.mp3','q3.mp3','q4.mp3','q5.mp3','close.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
