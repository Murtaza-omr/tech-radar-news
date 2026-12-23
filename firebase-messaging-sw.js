/* Firebase Cloud Messaging service worker. Inert while config is null. */
importScripts("firebase-config.js");
if (self.MZ_FCM_CONFIG && self.MZ_FCM_CONFIG.apiKey) {
  importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
  importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
  firebase.initializeApp(self.MZ_FCM_CONFIG);
  var messaging = firebase.messaging();
  messaging.onBackgroundMessage(function (payload) {
    var n = (payload && payload.notification) || {};
    self.registration.showNotification(n.title || "MURTAZA", {
      body: n.body || "",
      data: { url: (payload && payload.data && payload.data.url) || self.registration.scope }
    });
  });
  self.addEventListener("notificationclick", function (event) {
    event.notification.close();
    var url = (event.notification.data && event.notification.data.url) || self.registration.scope;
    event.waitUntil(clients.openWindow(url));
  });
}
