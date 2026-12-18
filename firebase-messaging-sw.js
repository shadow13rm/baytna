importScripts("https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBUIfNLXCblOxyVfWHFK4eRmypwZ_gg3is",
  authDomain: "baytna-app-f7fd1.firebaseapp.com",
  projectId: "baytna-app-f7fd1",
  storageBucket: "baytna-app-f7fd1.firebasestorage.app",
  messagingSenderId: "501568320247",
  appId: "1:501568320247:web:18f6dcd565559cf1cad9f2",
  measurementId: "G-7RBE9K1B17"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  // إذا كانت الرسالة تحتوي على notification، تعرضها firebase-messaging-compat تلقائياً
  if (payload?.notification) {
    return;
  }

  const title = payload?.data?.title || "بيتنا 🏡";
  const body = payload?.data?.body || "وصلك تحديث جديد";
  const tag = payload?.data?.tag || `${title}::${body}`;

  return self.registration.showNotification(title, {
    body,
    icon: "/baytna/icon-192.png",
    tag,
    renotify: false,
    data: payload?.data || {}
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("/baytna/");
    })
  );
});
