// Hält die App fürs Arbeiten ohne Netz bereit und zeigt Push-Benachrichtigungen an.
// __BUILD__ und die Dateiliste setzt der Build ein (vite.config.js). Daten der Datenbank landen hier nie.
const CACHE = 'eventstockr-0ac813ceba64';
const FILES = ['./assets/BankFields-Cj5ZChJO.js', './assets/Billing-pw_N5l9P.js', './assets/Booths-CyMczoo2.js', './assets/CompanyDialog-bqifyE-M.js', './assets/Control-FGHIjWfc.js', './assets/Dashboard-CHqFinOy.js', './assets/EntryDetail-C5fLKt6j.js', './assets/EntryHints-VXg4NvQ4.js', './assets/EventOverview-BzaQ-xbv.js', './assets/EventSettings-BCzGZ6-8.js', './assets/EventUserManagement-DDen8GvX.js', './assets/GlobalDatabase-Dvei-l-1.js', './assets/GlobalSettingsPage-BeC_78tD.js', './assets/Handover-B4_gFOL0.js', './assets/History-B7UqiXMS.js', './assets/Inventory-CjDtBZln.js', './assets/InvoiceDetail-BFd0Zvoq.js', './assets/Invoices-DYMtum86.js', './assets/Issues-CtAyIYJE.js', './assets/Modules-DfBNbXIw.js', './assets/MyProfile-CE4ANdG0.js', './assets/NumberInput-D4rNuqBQ.js', './assets/OnlinePay-BvBsEItU.js', './assets/OrderDialog-5RoTvULW.js', './assets/Orders-Ba1U0dXO.js', './assets/PageHeader-d2FjRGVo.js', './assets/Photo-Cy3I03Yv.js', './assets/PlacePicker-JRlMVcyb.js', './assets/Places-BsaxBfbD.js', './assets/Plan-DRYApjvv.js', './assets/PlatformTabs-DQHX3KZK.js', './assets/ProductFields-CQ-3gVGG.js', './assets/Products-BqRMl7yu.js', './assets/ProofFields-CQIoU4w1.js', './assets/ProofList-CuMQ36dt.js', './assets/Purchases-C31quCc2.js', './assets/QrCamera-DrwgC4S9.js', './assets/Receive-raUDszIC.js', './assets/Rentals-BnMsC7sV.js', './assets/ReportDialog-NLD9eBPo.js', './assets/ResolveDialog-DpbJi5Ub.js', './assets/ReturnForm-BQIk6Sto.js', './assets/Returns-XLIkKv8-.js', './assets/SaveToGlobalDbDialog-HqtH7CwM.js', './assets/Scan-BdKivVq8.js', './assets/ScreenHeader-CY1J_rn_.js', './assets/SheetImportDialog-BW-ynTxp.js', './assets/ShiftPlanning-CGAOux5b.js', './assets/Shop-CzRPtr7L.js', './assets/Sign-B4-apIb6.js', './assets/StaffDialog-CpulCQZ0.js', './assets/Stats-H02rzEGF.js', './assets/StatusBadge-CqZSaGei.js', './assets/Stepper-Wk_6EfTS.js', './assets/SupplierOrder-Bv3Ot3Gu.js', './assets/Suppliers-hI82b33a.js', './assets/TermsDialog-C8LvKBiw.js', './assets/Tour-eIvJkv7x.js', './assets/Transports-uBcwu49S.js', './assets/Work-C7v-rXq-.js', './assets/arrow-left-DLesfuja.js', './assets/atkinson-hyperlegible-next-latin-ext-wght-normal-C6vrW8VD.woff2', './assets/atkinson-hyperlegible-next-latin-wght-normal-BcXVPD7q.woff2', './assets/badge-CKO46Keh.js', './assets/ban-WL3ODtue.js', './assets/bank-ePPDBDQX.js', './assets/browser-rOnpugJS.js', './assets/calendar-clock-C2DTWWPU.js', './assets/checkbox-BcYCfFA7.js', './assets/circle-check-C4hPG2wY.js', './assets/clock-CozX6fJS.js', './assets/credit-card-VXA5y5mi.js', './assets/data-DO5c23-S.js', './assets/database-Cwp3N_GZ.js', './assets/download-B81KNNG6.js', './assets/file-text-yOIG32f_.js', './assets/images-CBb9Zfvk.js', './assets/index-BGDgm6x5.js', './assets/index-CSZSLE8u.css', './assets/invoicePdf-NJtMj8eX.js', './assets/issues-BaoHEZQn.js', './assets/jsqr-DWoeMiwG.js', './assets/labels-DuBf8ylG.js', './assets/main-Wyf1JnI0.js', './assets/minus-CimTyCpn.js', './assets/package-CpuLdhTc.js', './assets/package-check-BMOWgShm.js', './assets/paperPdf-BgNhz0Hu.js', './assets/pencil-Dq-2WoEM.js', './assets/places-IWwJlk66.js', './assets/places-stock-CBdNS39k.js', './assets/purchases-CFqDf5DA.js', './assets/react-C88FwlG5.js', './assets/save-CmbjMunm.js', './assets/scan-line-WDZmAFEs.js', './assets/search-BCXQJV8N.js', './assets/shopping-basket-DShV2llM.js', './assets/shopping-cart-DGMxdIwU.js', './assets/siren-CoHYshUv.js', './assets/square-D7un1Q9K.js', './assets/stock-BHYoa2pN.js', './assets/supabase-DqHcpu47.js', './assets/table-BXXwd2jr.js', './assets/tabs-F_oMBK0G.js', './assets/terms-D-CJ4HiF.js', './assets/tour-_bjDNz_z.js', './assets/truck-dKGJ0FdK.js', './assets/ui-D3N-d3td.js', './assets/undo-2-Cc5JtaVw.js', './assets/units-DdFDm-7K.js', './assets/useDesktop-DE4hxnxL.js', './assets/work-AXNfZ_Bi.js', './logo.png', './icon-192.png', './manifest.webmanifest'];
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
