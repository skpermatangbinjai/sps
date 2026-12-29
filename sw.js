// FAIL GITHUB SAHAJA. Tiada data disimpan dalam telefon: semua halaman diambil terus daripada internet.
// Hanya memaparkan mesej apabila telefon tiada talian.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<body style="margin:0;background:#0b1020;color:#e8eefc;font-family:system-ui;text-align:center;padding:30vh 20px">' +
    '<h2>Tiada internet</h2><p>Portal SKPB memerlukan talian internet.</p>' +
    '<button onclick="location.reload()" style="padding:13px 24px;border:0;border-radius:12px;background:#2563eb;color:#fff;font-size:16px">Cuba lagi</button>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
