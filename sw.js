// Hält die App fürs Arbeiten ohne Netz bereit und zeigt Push-Benachrichtigungen an.
// __BUILD__ und die Dateiliste setzt der Build ein (vite.config.js). Daten der Datenbank landen hier nie.
const CACHE = 'eventstockr-a8cc02ce00cb';
const FILES = ['./assets/BankFields-CHMPHZCe.js', './assets/Billing-Br5n3fjy.js', './assets/Booths-DW-f191B.js', './assets/CompanyDialog-DpXrhqgg.js', './assets/Dashboard-C8PFwNxZ.js', './assets/EntryHints-DDdkOIC_.js', './assets/EventSettings-CY3Bo44X.js', './assets/EventUserManagement-C6g205SO.js', './assets/GlobalDatabase-DEI6aAt3.js', './assets/GlobalSettingsPage-CCXllyWe.js', './assets/Handover-XXzqAbkO.js', './assets/History-BYaJgV7l.js', './assets/Inventory-C2JY6Y6S.js', './assets/InvoiceDetail-Dh7Ji8es.js', './assets/Invoices-CJoSkZfh.js', './assets/Issues-DD1CHeEi.js', './assets/MyProfile-D9wJL7fP.js', './assets/NumberInput-C-5tX3H-.js', './assets/OnlinePay-BWkbu88_.js', './assets/Orders-D2L135zy.js', './assets/PageHeader-Brt4F6ui.js', './assets/Photo-BQQ1Ds-1.js', './assets/PlacePicker-BrPtkyRA.js', './assets/Places-DIRADWWZ.js', './assets/Plan-BPfcP1LS.js', './assets/PlatformTabs-B8mXruQ3.js', './assets/ProductFields-JlEKg4iL.js', './assets/Products-D4TrX2aL.js', './assets/ProofFields-CslW9E7c.js', './assets/ProofList-B1dOmVNl.js', './assets/Purchases-BRrHRW_0.js', './assets/QrCamera-Dyet7Aww.js', './assets/Receive-DZFeWOUd.js', './assets/Rentals-DGYz4d7s.js', './assets/ReportDialog-kV117Aqf.js', './assets/ReturnForm-DfXVkVwn.js', './assets/Returns-Cxz-kHAf.js', './assets/SaveToGlobalDbDialog-Dv_WA_WK.js', './assets/Scan-B2zLE_9H.js', './assets/ScreenHeader-CzJgsL58.js', './assets/SheetImportDialog-CXCNtdqu.js', './assets/ShiftPlanning-D4PvxL53.js', './assets/Shop-DOSUkRDM.js', './assets/Sign-B4Apr39b.js', './assets/StaffDialog-BDpHroir.js', './assets/Stats-CjfaMgkg.js', './assets/Stepper-CCrepp8Q.js', './assets/SupplierOrder-CvpruAsF.js', './assets/Suppliers-DQ4lGXUJ.js', './assets/Tour-Bh_09v-6.js', './assets/Transports-CyyKHL6Q.js', './assets/arrow-left-C9tWRslb.js', './assets/atkinson-hyperlegible-next-latin-ext-wght-normal-C6vrW8VD.woff2', './assets/atkinson-hyperlegible-next-latin-wght-normal-BcXVPD7q.woff2', './assets/ban-D_pgS6Kf.js', './assets/bank-DbWeff2o.js', './assets/browser-DczCzT9C.js', './assets/checkbox-BKVPWoA3.js', './assets/circle-check-pD9Vk8r2.js', './assets/clock-w9Q6roM2.js', './assets/credit-card-CGeudxOE.js', './assets/data-CnYeqr20.js', './assets/download-BLwgVyq0.js', './assets/ellipsis-Bf_UFKB5.js', './assets/images-BnZk62R0.js', './assets/index-CNxDWdu6.css', './assets/index-DmVIESPK.js', './assets/invoicePdf-BVdVakSS.js', './assets/issues-y0-tSbx9.js', './assets/jsqr-BXzqOXEL.js', './assets/labels-DYCPnQ29.js', './assets/main-Wyf1JnI0.js', './assets/minus-C6RsKiGl.js', './assets/package-check-Dh9r9-yT.js', './assets/paperPdf-Cv9k84Cn.js', './assets/places-ksFX9S89.js', './assets/places-stock-BXPyCsWt.js', './assets/purchases-DNnRw2fV.js', './assets/qr-code-C1mqhmra.js', './assets/react-C11YPqVy.js', './assets/save-Cm96_6f_.js', './assets/search-BzOQ8F_I.js', './assets/siren-DltOuBH5.js', './assets/square-BBoo7f0O.js', './assets/stock-BHYoa2pN.js', './assets/supabase-DqHcpu47.js', './assets/tabs-kYOXHXzW.js', './assets/terms-DaWOo7zD.js', './assets/tour-BmlAeQ5d.js', './assets/ui-BBNKzMvl.js', './assets/units-B1P9TIx1.js', './assets/useDesktop-BVv7Lfdz.js', './logo.png', './icon-192.png', './manifest.webmanifest'];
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
