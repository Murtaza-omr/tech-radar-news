/* MZ push notifications (Firebase Cloud Messaging).
   Honest states only: no config -> no button, no fake subscription.
   iPhone note: web push on iOS requires adding the site to the Home
   Screen (PWA, iOS 16.4+); in a normal Safari tab it cannot work. */
(function () {
  "use strict";
  var cfg = window.MZ_FCM_CONFIG;
  if (!cfg || !cfg.apiKey || !cfg.vapidKey) return; // unconfigured: stay invisible
  if (!("serviceWorker" in navigator) || !("Notification" in window) || !("PushManager" in window)) return;
  var ar = (document.documentElement.lang || "ar").indexOf("ar") === 0;
  var btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = ar ? "🔔 اشترك بالإشعارات" : "🔔 Enable notifications";
  btn.setAttribute("aria-label", btn.textContent);
  btn.style.cssText = "position:fixed;inset-inline-end:14px;bottom:14px;z-index:9999;padding:10px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(10,15,30,.88);color:#fff;font:600 14px system-ui;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.35)";
  if (Notification.permission === "granted" && localStorage.getItem("mz-fcm-token")) {
    btn.textContent = ar ? "🔔 الإشعارات مفعّلة" : "🔔 Notifications on";
  }
  function load(src) { return new Promise(function (res, rej) {
    var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej;
    document.head.appendChild(s); }); }
  btn.addEventListener("click", function () {
    btn.disabled = true;
    Notification.requestPermission().then(function (perm) {
      if (perm !== "granted") throw new Error("permission-" + perm);
      return navigator.serviceWorker.register("firebase-messaging-sw.js");
    }).then(function (reg) {
      return load("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js")
        .then(function () { return load("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js"); })
        .then(function () { return reg; });
    }).then(function (reg) {
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      var messaging = firebase.messaging();
      messaging.onMessage(function (payload) {
        var n = (payload && payload.notification) || {};
        if (n.title) new Notification(n.title, { body: n.body || "" });
      });
      return messaging.getToken({ vapidKey: cfg.vapidKey, serviceWorkerRegistration: reg });
    }).then(function (token) {
      if (!token) throw new Error("no-token");
      localStorage.setItem("mz-fcm-token", token);
      btn.textContent = ar ? "🔔 الإشعارات مفعّلة" : "🔔 Notifications on";
    }).catch(function (err) {
      btn.disabled = false;
      btn.textContent = ar ? "⚠️ تعذّر تفعيل الإشعارات" : "⚠️ Could not enable notifications";
      console.warn("[MZ-FCM]", err && err.message);
    });
  });
  document.body.appendChild(btn);
})();
