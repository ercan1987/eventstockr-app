// Hält die App fürs Arbeiten ohne Netz bereit und zeigt Push-Benachrichtigungen an.
// __BUILD__ und die Dateiliste setzt der Build ein (vite.config.js). Daten der Datenbank landen hier nie.
const CACHE = 'eventstockr-cb8cf067463d';
const FILES = ['./assets/Booths-ByjwBqAd.js', './assets/CompanyDialog-XZZDzE-u.js', './assets/Dashboard-BwX1C0JY.js', './assets/EventSettings-B_NkTG22.js', './assets/EventUserManagement-DELNyZTT.js', './assets/GlobalDatabase-O2erB8sb.js', './assets/GlobalSettingsPage-ziFJ-1IL.js', './assets/Handover-Yv8_pFBO.js', './assets/History-CLs0t4Sb.js', './assets/Invoices-DktLJkri.js', './assets/MyProfile-DPHxEemT.js', './assets/NumberInput-fjvWy2ns.js', './assets/Orders-Df9_46W5.js', './assets/PageHeader-BAttTp7U.js', './assets/ProductFields-Cs1B49Du.js', './assets/Products-94VyfA3Z.js', './assets/ProofFields-AzazjB69.js', './assets/ProofList-qIXV1qer.js', './assets/Rentals-DEB7CaRu.js', './assets/ReturnForm-CEvJwhVF.js', './assets/Returns-htvnvv7f.js', './assets/SaveToGlobalDbDialog-Dem_NqWp.js', './assets/Scan-Cen985iT.js', './assets/ScreenHeader-D_JWoE1k.js', './assets/ShiftPlanning-CZ-Oa9az.js', './assets/Shop-D3ViblC8.js', './assets/Sign-DTInE4gr.js', './assets/StaffDialog-C6iyVj--.js', './assets/Stats-3sU0q2pt.js', './assets/Stepper-knb1Ka7v.js', './assets/Suppliers-B5QsO5dl.js', './assets/Tour-DU1v0zCy.js', './assets/Transports-WBQjAtk7.js', './assets/addDays-C4WkFLX9.js', './assets/arrow-left-D7ZRkBI0.js', './assets/atkinson-hyperlegible-next-latin-ext-wght-normal-C6vrW8VD.woff2', './assets/atkinson-hyperlegible-next-latin-wght-normal-BcXVPD7q.woff2', './assets/ban-DfO8xXwJ.js', './assets/billing-Dy4c7xHz.js', './assets/checkbox-Dw76LdzI.js', './assets/data-Bk8TkHJg.js', './assets/download-O0P2c9G-.js', './assets/index-B75_1GbW.css', './assets/index-DVQazeNM.js', './assets/invoicePdf-BN5tf-wO.js', './assets/labels-Dg7WoK4D.js', './assets/minus-BriEaAWr.js', './assets/save-CwrLQ3Pm.js', './assets/search-Qhxfnvld.js', './assets/square-CgdyMk9Y.js', './assets/stock-BHYoa2pN.js', './assets/switch-MLLRQwHc.js', './assets/tabs-ZMr7uQpN.js', './assets/tour-CcdxuaQd.js', './assets/units-Hckw9i8j.js', './assets/useDesktop-DB2vpztK.js', './logo.png', './icon-192.png', './manifest.webmanifest'];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(['./', ...FILES].map((file) => new Request(file, { cache: 'reload' })))).then(() => self.skipWaiting()));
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
