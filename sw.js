/* Gadio — phục vụ ảnh trong Note thần kỳ (note-tep/…) từ bộ nhớ của máy, giống WebView bản Android */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
function docTep(k) {
  return new Promise((ok, loi) => {
    const r = indexedDB.open('gadio', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('tep'); };
    r.onerror = () => loi(r.error);
    r.onsuccess = () => {
      const g = r.result.transaction('tep').objectStore('tep').get(k);
      g.onsuccess = () => ok(g.result);
      g.onerror = () => loi(g.error);
    };
  });
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const i = u.pathname.indexOf('/note-tep/');
  if (u.origin !== location.origin || i < 0) return;
  const ma = decodeURIComponent(u.pathname.slice(i + 10));
  if (!/^[ah][0-9a-z]{4,24}\.(jpg|m4a|wav)$/.test(ma)) return;
  e.respondWith(docTep('note:' + ma).then(b => b ? new Response(b, { headers: { 'Content-Type': b.type || 'application/octet-stream', 'Cache-Control': 'no-store' } })
    : new Response('', { status: 404 })).catch(() => new Response('', { status: 500 })));
});
