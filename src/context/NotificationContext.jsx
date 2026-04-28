import { createContext, useContext, useState, useEffect } from "react";
import { requestNotificationPermission, onForegroundMessage } from "../firebase";
import { useAuth } from "./AuthContext";

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [fcmToken, setFcmToken] = useState(null);
  const [permission, setPermission] = useState(Notification.permission);
  const { user } = useAuth();

  useEffect(() => {
    if (user && permission !== "granted") {
      // Auto request after 3 seconds
      setTimeout(() => {
        requestPermission();
      }, 3000);
    }
  }, [user]);

  useEffect(() => {
    // Listen for foreground messages
    const unsubscribe = onForegroundMessage((payload) => {
      console.log("Foreground message:", payload);
      addNotification({
        id: Date.now(),
        title: payload.notification?.title || "FlowZE",
        body: payload.notification?.body || "You have a new notification",
        time: new Date().toLocaleTimeString(),
        read: false,
      });
    });
    return unsubscribe;
  }, []);

  const requestPermission = async () => {
    const token = await requestNotificationPermission();
    if (token) {
      setFcmToken(token);
      setPermission("granted");
      // Save token to backend
      try {
        await fetch("http://localhost:8888/api/notifications/token", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ token }),
        });
      } catch (err) {
        console.log("Token save error:", err);
      }
    }
  };

  const addNotification = (notification) => {
    setNotifications((prev) => [notification, ...prev].slice(0, 20));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearAll = () => setNotifications([]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider value={{
      notifications, fcmToken, permission,
      requestPermission, addNotification,
      markAllRead, clearAll, unreadCount
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);