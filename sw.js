// Hält die App fürs Arbeiten ohne Netz bereit und zeigt Push-Benachrichtigungen an.
// __BUILD__ und die Dateiliste setzt der Build ein (vite.config.js). Daten der Datenbank landen hier nie.
const CACHE = 'eventstockr-e63f3f0466c8';
const FILES = ['./assets/Billing-5QYyt2xf.js', './assets/Booths-D8w7jEvF.js', './assets/CompanyDialog-DmEqIBRg.js', './assets/Dashboard-DsMl8sAd.js', './assets/EntryHints-BYgFR6ym.js', './assets/EventSettings-CNcfVo0J.js', './assets/EventUserManagement-B2SOG6x9.js', './assets/GlobalDatabase-ByzC_a0A.js', './assets/GlobalSettingsPage-BWI4zZXd.js', './assets/Handover-BFHva_dT.js', './assets/History-DGywcVDf.js', './assets/Inventory-B0Wk0AIM.js', './assets/InvoiceDetail-9DBwJVlL.js', './assets/Invoices-C6lXrkKx.js', './assets/Issues-2Hm99Brx.js', './assets/MyProfile-DtAMYeu3.js', './assets/NumberInput-ipNI9JwF.js', './assets/OnlinePay-Dats71zx.js', './assets/Orders-pE4MwTM6.js', './assets/PageHeader-Brt4F6ui.js', './assets/Photo-DSEV4Xpo.js', './assets/PlacePicker-B1BfrCD2.js', './assets/Places-Cyzc_ycX.js', './assets/Plan-pPw5GTFS.js', './assets/PlatformTabs-DKHuKAd8.js', './assets/ProductFields-Bjpe6Kc6.js', './assets/Products-gNhRGq8R.js', './assets/ProofFields-KVn4VhxM.js', './assets/ProofList-Dfuw2Ynl.js', './assets/Purchases-B-lIWn27.js', './assets/QrCamera-D5yJj2xe.js', './assets/Receive-C2cSsVnA.js', './assets/Rentals-CehC8lJc.js', './assets/ReportDialog-B-1LO-KH.js', './assets/ReturnForm-DSUudNmf.js', './assets/Returns-DFwbaPVx.js', './assets/SaveToGlobalDbDialog-nGPTuja-.js', './assets/Scan-B0ph2FHS.js', './assets/ScreenHeader-CrBLuuTs.js', './assets/SheetImportDialog-DfpM4LZ2.js', './assets/ShiftPlanning-BwvRnCxS.js', './assets/Shop-CH0mDzap.js', './assets/Sign-CpZGNkx6.js', './assets/StaffDialog-BiW4eyGs.js', './assets/Stats-eKXtc8Un.js', './assets/Stepper-Ci9hVmN2.js', './assets/SupplierOrder-D_0BpyzR.js', './assets/Suppliers-CZ96FYW3.js', './assets/Tour-CqiL8a70.js', './assets/Transports-Dp9evpET.js', './assets/arrow-left-C4KC3mCh.js', './assets/atkinson-hyperlegible-next-latin-ext-wght-normal-C6vrW8VD.woff2', './assets/atkinson-hyperlegible-next-latin-wght-normal-BcXVPD7q.woff2', './assets/ban-nwSutY0S.js', './assets/browser-DczCzT9C.js', './assets/checkbox-Cs-JaDNP.js', './assets/clock-CPgWSXcG.js', './assets/credit-card-CPmOkWnl.js', './assets/data-CyBe83Ch.js', './assets/download-BpxnFJ5p.js', './assets/ellipsis-DvrfV9uZ.js', './assets/images-DpI8nL8T.js', './assets/index-Ddzr6lyn.css', './assets/index-R1ZAt_GL.js', './assets/invoicePdf-qKKHE9Ww.js', './assets/issues-BqUANC6T.js', './assets/jsqr-BXzqOXEL.js', './assets/labels-DWmDn2m4.js', './assets/minus-BBYXvQ3u.js', './assets/package-check-BbXgtc5b.js', './assets/paperPdf-Dc-4MJa0.js', './assets/places-ksFX9S89.js', './assets/places-stock-B3xG6UOa.js', './assets/purchases-onxGRfe8.js', './assets/qr-code-C-j-EMCy.js', './assets/react-C11YPqVy.js', './assets/save-BMJg8Ywo.js', './assets/search-DFFpPNff.js', './assets/siren-C_6oR9_Q.js', './assets/square-a8mIThuA.js', './assets/stock-BHYoa2pN.js', './assets/supabase-DqHcpu47.js', './assets/tabs-gKlizIrX.js', './assets/terms-DaWOo7zD.js', './assets/tour-BSnXwB2V.js', './assets/ui-9P70qjbI.js', './assets/units-B7CNwr1q.js', './assets/useDesktop-BVv7Lfdz.js', './logo.png', './icon-192.png', './manifest.webmanifest'];
// Dateien unter assets/ tragen ihren Inhalt im Namen. Was schon auf dem Gerät liegt, wird übernommen; neu geladen wird nur, was sich geändert hat.
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const missing = [];
    await Promise.all(['./', ...FILES].map(async (file) => {
      const saved = file.startsWith('./assets/') && await caches.match(new URL(file, self.registration.scope).href);
      if (saved) await cache.put(file, saved); else missing.push(new Request(file, { cache: 'reload' }));
    }));
    await cache.addAll(missing);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith('eventstockr-') && key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    // Mit Netz immer die neueste Version. Antwortet das Netz nach 4 Sekunden nicht, die gespeicherte.
    event.respondWith((async () => {
      const saved = () => caches.match('./', { cacheName: CACHE });
      const online = fetch(request).then((response) => (response.ok || response.status === 404 ? response : Promise.reject(new Error('Antwort'))));
      const slow = new Promise((resolve) => { setTimeout(resolve, 4000); }).then(saved).then((response) => response || online);
      try { return await Promise.race([online, slow]); } catch { return (await saved()) || Response.error(); }
    })());
    return;
  }
  event.respondWith(caches.match(request, { cacheName: CACHE, ignoreSearch: true }).then((saved) => saved || fetch(request).then((response) => {
    // Große, selten gebrauchte Teile (Excel, PDF) erst beim ersten Öffnen merken
    if (response.ok && url.pathname.includes('/assets/')) { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(request, copy)); }
    return response;
  })));
});
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data.json(); } catch { /* leere Nachricht */ }
  event.waitUntil(self.registration.showNotification(data.title || 'EventStockR', { body: data.body || '', tag: data.tag, icon: 'icon-192.png', badge: 'icon-192.png', data: { link: data.link } }));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const scope = self.registration.scope;
  const link = event.notification.data?.link;
  const target = link && link.startsWith(scope) ? link : scope;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (list) => {
    const open = list.find((client) => client.url.startsWith(scope));
    if (open) { await open.focus(); return open.navigate(target).catch(() => self.clients.openWindow(target)); }
    return self.clients.openWindow(target);
  }));
});
