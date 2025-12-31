self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open('med-cache").then((cache) => {
            return cache.addAll(["/", "/index1.html", "/style.css", "/app.js"]);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});