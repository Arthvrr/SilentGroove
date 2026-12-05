// SilentGroove service worker: makes the site installable and loads the
// interface offline. Audio files are never cached (they are huge and use
// range requests), so playback still needs a connection.

const VERSION = 'sg-v4';
const SHELL_CACHE = `${VERSION}-shell`;
const IMAGE_CACHE = `${VERSION}-images`;

const SHELL = [
    './',
    './index.html',
    './style.css?v=4',
    './app.js?v=4',
    './manifest.webmanifest',
    './logo/icon.png',
    './logo/icon.ico',
    './logo/pwa-192.png',
    './logo/pwa-512.png',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(SHELL_CACHE)
            .then(cache => cache.addAll(SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(k => !k.startsWith(VERSION)).map(k => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;            // analytics, etc.
    if (url.pathname.endsWith('.mp3') || req.headers.has('range')) return; // audio: network only

    // Covers: cache first, they never change
    if (req.destination === 'image') {
        event.respondWith(
            caches.open(IMAGE_CACHE).then(async cache => {
                const cached = await cache.match(req);
                if (cached) return cached;
                const res = await fetch(req);
                if (res.ok) cache.put(req, res.clone());
                return res;
            })
        );
        return;
    }

    // Page, styles, scripts: network first so updates show up, cache as fallback
    event.respondWith(
        fetch(req)
            .then(res => {
                if (res.ok) {
                    const copy = res.clone();
                    caches.open(SHELL_CACHE).then(cache => cache.put(req, copy));
                }
                return res;
            })
            .catch(async () => {
                const cached = await caches.match(req);
                if (cached) return cached;
                if (req.mode === 'navigate') return caches.match('./index.html');
                return Response.error();
            })
    );
});
