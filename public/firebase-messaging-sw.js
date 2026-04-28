importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js");

// Replace with your actual firebase config
firebase.initializeApp({
  apiKey: "AIzaSyD0ASAQGiglVUiNrGPIGKllTNayk5Iejps",
  authDomain: "flowze-notifications.firebaseapp.com",
  projectId: "flowze-notifications",
  storageBucket: "flowze-notifications.firebasestorage.app",
  messagingSenderId: "896925320872",
  appId: "1:896925320872:web:208dce636050d2e150649d",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background message:", payload);
  const { title, body, icon } = payload.notification;
  self.registration.showNotification(title, {
    body,
    icon: icon || "/vite.svg",
    badge: "/vite.svg",
    vibrate: [200, 100, 200],
  });
});