/* Firebase web config — public client config (not a secret).
   null = push notifications are NOT configured yet; the subscribe button
   stays hidden and nothing pretends to work. To enable: create a Firebase
   project, add a Web app, enable Cloud Messaging, generate a Web Push
   (VAPID) key pair, then replace null with:
   { apiKey:"...", authDomain:"...", projectId:"...", messagingSenderId:"...",
     appId:"...", vapidKey:"..." }  (same file in every site repo). */
(function (g) { g.MZ_FCM_CONFIG = null; })(typeof self !== "undefined" ? self : window);
