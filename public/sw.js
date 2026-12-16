// Dev Darbar Phanda service worker.
// - Pages: network first (always the newest site), cached copy only when offline.
// - Built files in /assets/ (their names change on every build): cache first.
// - Everything from other sites (Firebase, Cloudinary, postimg, YouTube, maps) is NOT touched,
//   so live data like events, likes, guestbook and approvals always comes straight from the network.
// To force every phone to drop old files, change the version below.
const CACHE = 'devdarbar-v1';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const save = (req, res) => {
  if (res && res.ok) {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy));
  }
  return res;
};

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/sw.js')) return;

  // Opening the site: newest version first, offline copy as a fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => save(req, res))
        .catch(() => caches.match(req).then((hit) => hit || caches.match(self.registration.scope))),
    );
    return;
  }

  // Built JS/CSS/images: safe to reuse from the cache
  if (url.pathname.includes('/assets/')) {
    event.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => save(req, res))));
    return;
  }

  // Everything else on our own site (icons, manifest): network first
  event.respondWith(fetch(req).then((res) => save(req, res)).catch(() => caches.match(req)));
});
