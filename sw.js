/* Reelwerk KI – Service Worker: nimmt Fotos und Videos aus dem Teilen-Menü an */
const SHARE = 'reelwerk-share';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'POST' || !url.pathname.endsWith('/share')) return;
  e.respondWith((async () => {
    try {
      const form = await e.request.formData(), cache = await caches.open(SHARE);
      let i = 0;
      for (const f of form.getAll('media')) {
        if (!(f instanceof File)) continue;
        await cache.put(new Request(`./geteilt/${Date.now()}-${i++}`), new Response(f, { headers: { 'content-type': f.type || 'application/octet-stream', 'x-name': encodeURIComponent(f.name || 'geteilt') } }));
      }
    } catch (err) { /* App öffnet trotzdem */ }
    return Response.redirect('./?share=1', 303);
  })());
});
