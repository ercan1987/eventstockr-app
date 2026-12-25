// Hält die App fürs Arbeiten ohne Netz bereit und zeigt Push-Benachrichtigungen an.
// __BUILD__ und die Dateiliste setzt der Build ein (vite.config.js). Daten der Datenbank landen hier nie.
const CACHE = 'eventstockr-dd01719e5131';
const FILES = ['./assets/Booths-D6S4eDhq.js', './assets/CompanyDialog-CSbxT0JV.js', './assets/Dashboard-BFELz4K-.js', './assets/EventSettings-BlC1LcKM.js', './assets/EventUserManagement-LYS9E91l.js', './assets/GlobalDatabase-Be0iU39x.js', './assets/GlobalSettingsPage-kP-0arLe.js', './assets/Handover-5JAlyjSo.js', './assets/History-DznxItfQ.js', './assets/Invoices-C9XKKCGS.js', './assets/MyProfile-B-mkjRXc.js', './assets/NumberInput-CSZA60UT.js', './assets/Orders-CRVmwDOh.js', './assets/PageHeader-C_-F8cOO.js', './assets/ProductFields-KW3bKrZP.js', './assets/Products-D_VBgEeC.js', './assets/ProofFields-CkydBlFM.js', './assets/ProofList-B40AIf9Y.js', './assets/Rentals-DIq419Hy.js', './assets/ReturnForm-D6_9q0fC.js', './assets/Returns-DSM65HTi.js', './assets/SaveToGlobalDbDialog-BMdjxsxZ.js', './assets/Scan-D_5sSuZt.js', './assets/ScreenHeader-BJdOcZM8.js', './assets/ShiftPlanning-CuVgkHpe.js', './assets/Shop-CEpazblv.js', './assets/Sign-CVcPz1bg.js', './assets/StaffDialog-wjUZKqiH.js', './assets/Stats-CM9ms9uS.js', './assets/Stepper-CLBNM46Y.js', './assets/Suppliers-D-JXRWLL.js', './assets/Tour-B1_CEh47.js', './assets/Transports-CxvtjHQG.js', './assets/addDays-UBbmzk-b.js', './assets/arrow-left-Cd-FPEvY.js', './assets/atkinson-hyperlegible-next-latin-ext-wght-normal-C6vrW8VD.woff2', './assets/atkinson-hyperlegible-next-latin-wght-normal-BcXVPD7q.woff2', './assets/ban-DuBW3SXj.js', './assets/billing-CXJ3BMUm.js', './assets/checkbox-DZMMJ8OQ.js', './assets/data-C6ngj5nO.js', './assets/download-BUBgmRC1.js', './assets/index-Cw0gGT4Z.js', './assets/index-DJFeBvKi.css', './assets/invoicePdf-dy7jRIh0.js', './assets/labels-DhtYkPdr.js', './assets/minus-CgCh0gFp.js', './assets/save-tG535BSe.js', './assets/search-CWOdkqRj.js', './assets/square--NBuWKY3.js', './assets/stock-BHYoa2pN.js', './assets/switch-BFBVhgEZ.js', './assets/tabs-CwkB4Vzn.js', './assets/tour-Be8rVJKb.js', './assets/units-DwFwg7ZM.js', './assets/useDesktop-C3QKyhDu.js', './logo.png', './icon-192.png', './manifest.webmanifest'];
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
