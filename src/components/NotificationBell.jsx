import { useState } from "react";
import { useNotifications } from "../context/NotificationContext";
import { FaBell, FaTimes, FaCheck } from "react-icons/fa";

const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    notifications, unreadCount,
    markAllRead, clearAll, permission,
    requestPermission
  } = useNotifications();

  return (
    <div style={{ position: "relative" }}>
      {/* Bell Button */}
      <button
        onClick={() => { setIsOpen(!isOpen); markAllRead(); }}
        style={{
          width: "40px", height: "40px",
          backgroundColor: "#13131f",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "50%",
          display: "flex", alignItems: "center",
          justifyContent: "center",
          color: unreadCount > 0 ? "#c084fc" : "#6b7280",
          cursor: "pointer", position: "relative",
          transition: "all 0.2s"
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = "rgba(147,51,234,0.35)";
          e.currentTarget.style.color = "#c084fc";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
          e.currentTarget.style.color = unreadCount > 0 ? "#c084fc" : "#6b7280";
        }}
      >
        <FaBell size={16} />
        {unreadCount > 0 && (
          <span style={{
            position: "absolute", top: "-4px", right: "-4px",
            background: "linear-gradient(135deg, #9333ea, #7c3aed)",
            color: "white", borderRadius: "50%",
            width: "18px", height: "18px",
            fontSize: "10px", fontWeight: "bold",
            display: "flex", alignItems: "center",
            justifyContent: "center"
          }}>
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div style={{
          position: "absolute", top: "48px", right: 0,
          width: "320px",
          backgroundColor: "#13131f",
          border: "1px solid rgba(147,51,234,0.2)",
          borderRadius: "16px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
          zIndex: 1000, overflow: "hidden"
        }}>
          {/* Header */}
          <div style={{
            padding: "15px 18px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            display: "flex", justifyContent: "space-between",
            alignItems: "center"
          }}>
            <h3 style={{ color: "#e9d5ff", fontSize: "15px", fontWeight: "700" }}>
              🔔 Notifications
            </h3>
            <div style={{ display: "flex", gap: "8px" }}>
              {notifications.length > 0 && (
                <button
                  onClick={clearAll}
                  style={{
                    backgroundColor: "transparent",
                    border: "none", color: "#6b7280",
                    fontSize: "11px", cursor: "pointer"
                  }}
                >
                  Clear all
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  backgroundColor: "transparent",
                  border: "none", color: "#6b7280",
                  cursor: "pointer"
                }}
              >
                <FaTimes size={12} />
              </button>
            </div>
          </div>

          {/* Permission Request */}
          {permission !== "granted" && (
            <div style={{
              padding: "15px 18px",
              backgroundColor: "rgba(147,51,234,0.06)",
              borderBottom: "1px solid rgba(147,51,234,0.1)"
            }}>
              <p style={{ color: "#c084fc", fontSize: "13px", marginBottom: "10px" }}>
                🔔 Enable notifications for order updates!
              </p>
              <button
                onClick={requestPermission}
                style={{
                  padding: "7px 16px",
                  background: "linear-gradient(135deg, #9333ea, #7c3aed)",
                  border: "none", borderRadius: "20px",
                  color: "white", fontSize: "12px",
                  fontWeight: "600", cursor: "pointer"
                }}
              >
                Enable Notifications
              </button>
            </div>
          )}

          {/* Notifications List */}
          <div style={{ maxHeight: "300px", overflowY: "auto" }}>
            {notifications.length === 0 ? (
              <div style={{
                padding: "40px 20px", textAlign: "center"
              }}>
                <FaBell size={30} color="#2d2d5e" style={{ marginBottom: "10px" }} />
                <p style={{ color: "#6b7280", fontSize: "13px" }}>
                  No notifications yet!
                </p>
                <p style={{ color: "#4b5563", fontSize: "12px", marginTop: "5px" }}>
                  We'll notify you about orders and deals
                </p>
              </div>
            ) : (
              notifications.map((notif) => (
                <div key={notif.id} style={{
                  padding: "14px 18px",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                  backgroundColor: notif.read
                    ? "transparent"
                    : "rgba(147,51,234,0.04)",
                  transition: "background 0.2s"
                }}>
                  <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <div style={{
                      width: "32px", height: "32px",
                      background: "linear-gradient(135deg, #9333ea, #7c3aed)",
                      borderRadius: "50%", flexShrink: 0,
                      display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: "14px"
                    }}>
                      🔔
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{
                        color: "#e9d5ff", fontSize: "13px",
                        fontWeight: "600", marginBottom: "3px"
                      }}>
                        {notif.title}
                      </p>
                      <p style={{ color: "#9ca3af", fontSize: "12px", lineHeight: "1.4" }}>
                        {notif.body}
                      </p>
                      <p style={{ color: "#4b5563", fontSize: "11px", marginTop: "4px" }}>
                        {notif.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {permission === "granted" && (
            <div style={{
              padding: "12px 18px",
              borderTop: "1px solid rgba(255,255,255,0.05)",
              display: "flex", alignItems: "center",
              gap: "6px"
            }}>
              <FaCheck size={10} color="#10b981" />
              <span style={{ color: "#10b981", fontSize: "11px", fontWeight: "600" }}>
                Notifications enabled
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;