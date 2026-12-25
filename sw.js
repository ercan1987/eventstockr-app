// Hält die App fürs Arbeiten ohne Netz bereit und zeigt Push-Benachrichtigungen an.
// __BUILD__ und die Dateiliste setzt der Build ein (vite.config.js). Daten der Datenbank landen hier nie.
const CACHE = 'eventstockr-ad763e72f2bc';
const FILES = ['./assets/Billing-Lk0toCKd.js', './assets/Booths-D8RNFKRG.js', './assets/CompanyDialog-Du-89hNl.js', './assets/Dashboard-BN7WCQAt.js', './assets/EntryHints-DakvzHJj.js', './assets/EventSettings-DpFmps69.js', './assets/EventUserManagement-CulD2Mk9.js', './assets/GlobalDatabase-fWGYjMdN.js', './assets/GlobalSettingsPage-BTlo-GCi.js', './assets/Handover-4VgSMh0O.js', './assets/History-BK5gDsNP.js', './assets/Inventory-Cw_5Atp6.js', './assets/InvoiceDetail-DDyjmV1Y.js', './assets/Invoices-Cmk9Eo1Y.js', './assets/MyProfile-BQ9ROdD2.js', './assets/NumberInput-rneZdK_x.js', './assets/Orders-DSvgD_Ru.js', './assets/PageHeader-B4-HJUzN.js', './assets/Photo-DH6a5YPd.js', './assets/Plan-AuArJuRI.js', './assets/PlatformTabs-DyPOq_Qm.js', './assets/ProductFields-C_9ZbtXP.js', './assets/Products-BNfdwAcO.js', './assets/ProofFields-CRV2Yuxn.js', './assets/ProofList-BhG_jKl6.js', './assets/QrCamera-BliT_iWf.js', './assets/Rentals-X7kJVVEy.js', './assets/ReturnForm-CPcbRd4G.js', './assets/Returns-C2ehFDIM.js', './assets/SaveToGlobalDbDialog-DdQRJhfO.js', './assets/Scan-DJHN-_gd.js', './assets/ScreenHeader-DlW4hVsU.js', './assets/SheetImportDialog-y24ucRWO.js', './assets/ShiftPlanning-C9d6teAR.js', './assets/Shop-DB5MrfwV.js', './assets/Sign-DxKIHv7L.js', './assets/StaffDialog-DdUSWRO9.js', './assets/Stats-IjtHHhY6.js', './assets/Stepper-7mQVw6SL.js', './assets/Suppliers-C6yZPTPG.js', './assets/Tour-BaG3hAn3.js', './assets/Transports-BB-efTkf.js', './assets/accounting-D5fVXIXJ.js', './assets/arrow-left-HpyOYzhI.js', './assets/atkinson-hyperlegible-next-latin-ext-wght-normal-C6vrW8VD.woff2', './assets/atkinson-hyperlegible-next-latin-wght-normal-BcXVPD7q.woff2', './assets/ban-CyyAq6OA.js', './assets/billing-BBDERhCl.js', './assets/browser-DVvacVpE.js', './assets/checkbox-BTHlEzwz.js', './assets/clock-BBDgjUem.js', './assets/data-BGUTf75v.js', './assets/download-DLxmOw1O.js', './assets/ellipsis-DYRI4fUp.js', './assets/images-Di-TFCCn.js', './assets/index-BAyMMvR1.js', './assets/index-Dv4QRwx1.css', './assets/invoicePdf-wE93dATP.js', './assets/jsqr-7vbVtI79.js', './assets/labels-DKMmv1Jv.js', './assets/minus-BlkhIkMv.js', './assets/places-ksFX9S89.js', './assets/qr-code-OegnMz5r.js', './assets/react-CaXURSl4.js', './assets/save-Cyn2EUcS.js', './assets/search-CloCYp1N.js', './assets/siren-rG_yY0qR.js', './assets/square-dOAEiBBU.js', './assets/stock-BHYoa2pN.js', './assets/supabase-DqHcpu47.js', './assets/tabs-BAs5VSfI.js', './assets/terms-CnmAdOk8.js', './assets/tour-Cc9p9M9y.js', './assets/ui-qO5tgmXb.js', './assets/units-DtY0XFgV.js', './assets/useDesktop-BzpmxAcI.js', './logo.png', './icon-192.png', './manifest.webmanifest'];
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
