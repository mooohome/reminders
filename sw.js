// Web push service worker for the Reminders app.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function(event){
  var p = {};
  try { p = event.data ? event.data.json() : {}; } catch(e) { p = {}; }
  var d = p.data || p.notification || p || {};
  var title = d.title || 'Reminder';
  var body = d.body || '';
  event.waitUntil(self.registration.showNotification(title, {
    body: body,
    tag: d.tag || undefined,
    data: { url: d.url || '/reminders/' }
  }));
});
self.addEventListener('notificationclick', function(event){
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || '/reminders/';
  event.waitUntil(self.clients.matchAll({type:'window', includeUncontrolled:true}).then(function(list){
    for (var i=0;i<list.length;i++){ if (list[i].url.indexOf('/reminders/')>-1 && 'focus' in list[i]) return list[i].focus(); }
    return self.clients.openWindow(url);
  }));
});
