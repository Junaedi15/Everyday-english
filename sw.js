// Naikkan angka versi (ee-v1 -> ee-v2) setiap kali index.html diganti agar cache lama dibuang.
const V = 'ee-v26', SHELL = ['./', './index.html', './manifest.webmanifest', './app.css', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== 'ee-rem').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  const own = new URL(r.url).origin === location.origin;
  if (r.method !== 'GET' || (!own && !/^https:\/\/fonts\.g(oogleapis|static)\.com\//.test(r.url))) return; // aset sendiri dan font Google
  e.respondWith(caches.match(r, { ignoreSearch: own }).then(hit => {
    const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
      .catch(() => hit || (r.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
    return hit || net;
  }));
});

// Pengingat harian (best-effort): halaman menulis status ke cache 'ee-rem' (rem.json); Periodic Background Sync membacanya dan, bila perlu, menampilkan notifikasi.
self.addEventListener('periodicsync', e => { if (e.tag === 'ee-rem') e.waitUntil(remCheck()); });
async function remCheck() {
  const c = await caches.open('ee-rem'), hit = await c.match('rem.json'); if (!hit) return;
  const s = await hit.json(), n = new Date(), d = Math.floor((Date.now() - n.getTimezoneOffset() * 6e4) / 864e5), [h, m] = String(s.t).split(':').map(Number);
  if (!s.on || s.d === d || s.n === d || n.getHours() * 60 + n.getMinutes() < h * 60 + m) return;
  if ((await self.clients.matchAll({ type: 'window' })).some(x => x.visibilityState === 'visible')) return;
  await self.registration.showNotification('Everyday English', { body: 'Belum hafalan hari ini. Yuk, mulai sekarang!', icon: './icon-192.png', badge: './icon-192.png', tag: 'ee-rem' });
  s.n = d; await c.put('rem.json', new Response(JSON.stringify(s), { headers: { 'Content-Type': 'application/json' } }));
}
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => { const w = l.find(x => 'focus' in x); return w ? w.focus() : self.clients.openWindow('./'); }));
});
