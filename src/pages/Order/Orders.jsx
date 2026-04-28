import { useState, useEffect } from "react";
import { getMyOrders, cancelOrder, returnOrder } from "../../services/api";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/Loader";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    try {
      const res = await getMyOrders();
      setOrders(res.data.orders);
    } catch (err) { console.log(err); }
    setLoading(false);
  };

  const handleCancel = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm("Cancel this order?")) return;
    try {
      await cancelOrder(id);
      alert("Order cancelled!");
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel");
    }
  };

  const handleReturn = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm("Request return for this order?")) return;
    try {
      await returnOrder(id);
      alert("Return request placed!");
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to return");
    }
  };

  const statusConfig = {
    Processing: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.3)" },
    Shipped: { color: "#7c3aed", bg: "rgba(124,58,237,0.1)", border: "rgba(124,58,237,0.3)" },
    Delivered: { color: "#10b981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.3)" },
    Cancelled: { color: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.3)" },
    Returned: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.3)" },
  };

  if (loading) return <Loader />;

  return (
    <div style={{ backgroundColor: "#0f0f0f", minHeight: "100vh" }}>
      <div className="container" style={{ padding: "25px 20px" }}>
        <h1 style={{
          fontSize: "24px", fontWeight: "800", marginBottom: "25px",
          background: "linear-gradient(135deg, #a78bfa, #ffffff)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>
          📦 My Orders
        </h1>

        {orders.length === 0 ? (
          <div style={{
            textAlign: "center", padding: "60px",
            background: "linear-gradient(135deg, #1a1a2e, #16213e)",
            borderRadius: "16px", border: "1px solid #2d2d5e"
          }}>
            <div style={{ fontSize: "60px", marginBottom: "15px" }}>📦</div>
            <h2 style={{ color: "white", marginBottom: "10px" }}>No orders yet!</h2>
            <button
              onClick={() => navigate("/products")}
              style={{
                marginTop: "15px", padding: "12px 30px",
                background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
                border: "none", borderRadius: "20px",
                color: "white", cursor: "pointer", fontWeight: "600"
              }}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          orders.map((order) => {
            const status = statusConfig[order.orderStatus] || statusConfig.Processing;
            return (
              <div
                key={order._id}
                onClick={() => navigate(`/orders/${order._id}`)}
                style={{
                  background: "linear-gradient(135deg, #1a1a2e, #16213e)",
                  border: "1px solid #2d2d5e",
                  borderRadius: "16px", padding: "20px",
                  marginBottom: "15px", cursor: "pointer",
                  transition: "all 0.3s"
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "#7c3aed";
                  e.currentTarget.style.boxShadow = "0 5px 20px rgba(124,58,237,0.2)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "#2d2d5e";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Order Header */}
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  marginBottom: "15px", flexWrap: "wrap", gap: "10px"
                }}>
                  <div>
                    <p style={{ color: "#718096", fontSize: "12px", marginBottom: "3px" }}>ORDER ID</p>
                    <p style={{ color: "white", fontSize: "14px", fontWeight: "700" }}>
                      #{order._id.slice(-8).toUpperCase()}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: "#718096", fontSize: "12px", marginBottom: "3px" }}>DATE</p>
                    <p style={{ color: "white", fontSize: "14px" }}>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: "#718096", fontSize: "12px", marginBottom: "3px" }}>TOTAL</p>
                    <p style={{
                      fontSize: "16px", fontWeight: "800",
                      background: "linear-gradient(135deg, #a78bfa, #ffffff)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                    }}>
                      ₹{order.totalPrice?.toLocaleString()}
                    </p>
                  </div>
                  <span style={{
                    padding: "6px 14px",
                    backgroundColor: status.bg,
                    border: `1px solid ${status.border}`,
                    borderRadius: "20px", fontSize: "13px",
                    fontWeight: "700", color: status.color,
                    alignSelf: "center"
                  }}>
                    {order.orderStatus}
                  </span>
                </div>

                {/* Order Items */}
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "15px" }}>
                  {order.items.map((item, i) => (
                    <div key={i} style={{
                      display: "flex", alignItems: "center", gap: "8px",
                      backgroundColor: "#0f0f1a",
                      border: "1px solid #2d2d5e",
                      borderRadius: "10px", padding: "8px 12px"
                    }}>
                      <span style={{ fontSize: "20px" }}>📦</span>
                      <div>
                        <p style={{ color: "white", fontSize: "12px", fontWeight: "600" }}>{item.name}</p>
                        <p style={{ color: "#718096", fontSize: "11px" }}>Qty: {item.quantity} • ₹{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
                  onClick={e => e.stopPropagation()}
                >
                  {/* Cancel Button */}
                  {["Processing", "Shipped"].includes(order.orderStatus) && (
                    <button
                      onClick={(e) => handleCancel(e, order._id)}
                      style={{
                        padding: "8px 18px",
                        backgroundColor: "rgba(239,68,68,0.1)",
                        border: "1px solid rgba(239,68,68,0.3)",
                        borderRadius: "10px", color: "#fc8181",
                        cursor: "pointer", fontSize: "13px",
                        fontWeight: "600", transition: "all 0.2s"
                      }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(239,68,68,0.2)"}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(239,68,68,0.1)"}
                    >
                      ✕ Cancel Order
                    </button>
                  )}

                  {/* Return Button */}
                  {order.orderStatus === "Delivered" && (
                    <button
                      onClick={(e) => handleReturn(e, order._id)}
                      style={{
                        padding: "8px 18px",
                        backgroundColor: "rgba(245,158,11,0.1)",
                        border: "1px solid rgba(245,158,11,0.3)",
                        borderRadius: "10px", color: "#fbbf24",
                        cursor: "pointer", fontSize: "13px",
                        fontWeight: "600", transition: "all 0.2s"
                      }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(245,158,11,0.2)"}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(245,158,11,0.1)"}
                    >
                      ↩ Return Order
                    </button>
                  )}

                  {/* Track Button */}
                  <button
                    onClick={() => navigate(`/orders/${order._id}`)}
                    style={{
                      padding: "8px 18px",
                      backgroundColor: "rgba(124,58,237,0.1)",
                      border: "1px solid rgba(124,58,237,0.3)",
                      borderRadius: "10px", color: "#a78bfa",
                      cursor: "pointer", fontSize: "13px",
                      fontWeight: "600", transition: "all 0.2s"
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(124,58,237,0.2)"}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(124,58,237,0.1)"}
                  >
                    👁 View Details
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Orders;