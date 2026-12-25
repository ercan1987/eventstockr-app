// Hält die App fürs Arbeiten ohne Netz bereit und zeigt Push-Benachrichtigungen an.
// __BUILD__ und die Dateiliste setzt der Build ein (vite.config.js). Daten der Datenbank landen hier nie.
const CACHE = 'eventstockr-4d0ce3690ad1';
const FILES = ['./assets/BankFields-spGAzv0u.js', './assets/Billing-BQ7HWUCP.js', './assets/Booths-CgfRpI_2.js', './assets/CompanyDialog-C0Dw00W4.js', './assets/Dashboard-DjOJwvqS.js', './assets/EntryHints-CZcuUgaq.js', './assets/EventSettings-Lh4_oK1T.js', './assets/EventUserManagement-Dv2kfMLL.js', './assets/GlobalDatabase-CE5tHlHw.js', './assets/GlobalSettingsPage-DXrNoNdN.js', './assets/Handover-DOpaOzqr.js', './assets/History-BFNPbpyL.js', './assets/Inventory-B4wX3S51.js', './assets/InvoiceDetail-DodG5Qq_.js', './assets/Invoices-Bgkfnc-R.js', './assets/Issues-BMPLlcAA.js', './assets/MyProfile-BFk5lQ-o.js', './assets/NumberInput-DqMWT7Yv.js', './assets/OnlinePay-Ct0u8fdc.js', './assets/Orders-KAx7R5lB.js', './assets/PageHeader-Brt4F6ui.js', './assets/Photo-B7uq9k_C.js', './assets/PlacePicker-Wd6dB_sz.js', './assets/Places-D0YfrNOA.js', './assets/Plan-D_M4fGBq.js', './assets/PlatformTabs-Dxlv-hRq.js', './assets/ProductFields-DqowiIOU.js', './assets/Products-B0352eAG.js', './assets/ProofFields-CJOQXT4J.js', './assets/ProofList-C4LNpAso.js', './assets/Purchases-BIApgMP4.js', './assets/QrCamera-CErxWob5.js', './assets/Receive-F7SjU2Ll.js', './assets/Rentals-3ei8Ernv.js', './assets/ReportDialog-Dq_SYkK0.js', './assets/ReturnForm-COg5JcDd.js', './assets/Returns-oc2ZpbNF.js', './assets/SaveToGlobalDbDialog-BuY4misF.js', './assets/Scan-DCYbFRAc.js', './assets/ScreenHeader-sRJ0QrID.js', './assets/SheetImportDialog-CVujCtYF.js', './assets/ShiftPlanning-BWn8Gd0v.js', './assets/Shop-DuQTNfHV.js', './assets/Sign-D2cdYzmn.js', './assets/StaffDialog-Dj6rOjxy.js', './assets/Stats-BRm5mrdy.js', './assets/Stepper-hPyEmXSO.js', './assets/SupplierOrder-D0j9bTqf.js', './assets/Suppliers-DJTTp--l.js', './assets/Tour-tKoAdgZo.js', './assets/Transports-Bhcsay5a.js', './assets/arrow-left-Dw-pDPDj.js', './assets/atkinson-hyperlegible-next-latin-ext-wght-normal-C6vrW8VD.woff2', './assets/atkinson-hyperlegible-next-latin-wght-normal-BcXVPD7q.woff2', './assets/ban-BISQhfyi.js', './assets/bank-rg6n-I1a.js', './assets/browser-DczCzT9C.js', './assets/checkbox-u0PW_z7a.js', './assets/circle-check-BdJOiDSx.js', './assets/clock-DTlJWINt.js', './assets/credit-card-2bNqA2WI.js', './assets/data-CC6uw0Cd.js', './assets/download-BRGG3vy5.js', './assets/ellipsis-ieVoFJ7E.js', './assets/images-nH7UoTmw.js', './assets/index-BfcjKA-a.js', './assets/index-CNxDWdu6.css', './assets/invoicePdf-DbFNmLjL.js', './assets/issues-DmPamigj.js', './assets/jsqr-BXzqOXEL.js', './assets/labels-DFum0Dzh.js', './assets/main-Wyf1JnI0.js', './assets/minus-ovUsGoNA.js', './assets/package-check-DEyDT3k0.js', './assets/paperPdf-BkNJXIBb.js', './assets/places-ksFX9S89.js', './assets/places-stock-CexxaFDi.js', './assets/purchases-DFzJVCaN.js', './assets/qr-code-BciUoU3e.js', './assets/react-C11YPqVy.js', './assets/save-Cc1-8cEm.js', './assets/search-D_dDo3Ml.js', './assets/siren-sujZJtW8.js', './assets/square-BY-amVje.js', './assets/stock-BHYoa2pN.js', './assets/supabase-DqHcpu47.js', './assets/tabs-DMtQbKNQ.js', './assets/terms-DaWOo7zD.js', './assets/tour-BAW5ftl8.js', './assets/ui-BBNKzMvl.js', './assets/units-QIlRNE2E.js', './assets/useDesktop-BVv7Lfdz.js', './logo.png', './icon-192.png', './manifest.webmanifest'];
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
