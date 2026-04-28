import { useState, useEffect } from "react";
import { getAllOrders, updateOrderStatus } from "../../services/api";
import Loader from "../../components/Loader";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    const res = await getAllOrders();
    setOrders(res.data.orders);
    setLoading(false);
  };

  const handleStatusUpdate = async (id, status) => {
    await updateOrderStatus(id, { orderStatus: status });
    fetchOrders();
  };

  const statusConfig = {
    Processing: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.3)" },
    Shipped: { color: "#7c3aed", bg: "rgba(124,58,237,0.1)", border: "rgba(124,58,237,0.3)" },
    Delivered: { color: "#10b981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.3)" },
    Cancelled: { color: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.3)" },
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
          🚚 All Orders ({orders.length})
        </h1>

        <div style={{
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: "1px solid #2d2d5e",
          borderRadius: "16px", overflow: "hidden"
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #2d2d5e" }}>
                {["Order ID", "Customer", "Items", "Total", "Payment", "Status", "Update"].map(h => (
                  <th key={h} style={{
                    padding: "14px 16px", textAlign: "left",
                    fontSize: "11px", color: "#718096",
                    fontWeight: "700", letterSpacing: "1px",
                    backgroundColor: "#0f0f1a"
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const status = statusConfig[order.orderStatus] || statusConfig.Processing;
                return (
                  <tr key={order._id} style={{ borderBottom: "1px solid #2d2d5e" }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(124,58,237,0.05)"}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
                  >
                    <td style={{ padding: "14px 16px", color: "#a78bfa", fontSize: "13px", fontWeight: "700" }}>
                      #{order._id.slice(-8).toUpperCase()}
                    </td>
                    <td style={{ padding: "14px 16px", color: "white", fontSize: "13px" }}>
                      {order.user?.name || "Unknown"}
                    </td>
                    <td style={{ padding: "14px 16px", color: "#a0aec0", fontSize: "13px" }}>
                      {order.items.length} items
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{
                        fontSize: "14px", fontWeight: "800",
                        background: "linear-gradient(135deg, #a78bfa, #ffffff)",
                        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                      }}>
                        ₹{order.totalPrice?.toLocaleString()}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{
                        backgroundColor: "rgba(124,58,237,0.1)",
                        border: "1px solid rgba(124,58,237,0.3)",
                        color: "#a78bfa", padding: "3px 10px",
                        borderRadius: "20px", fontSize: "12px"
                      }}>
                        {order.paymentMethod}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{
                        padding: "4px 12px",
                        backgroundColor: status.bg,
                        border: `1px solid ${status.border}`,
                        borderRadius: "20px", fontSize: "12px",
                        fontWeight: "700", color: status.color
                      }}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <select
                        value={order.orderStatus}
                        onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                        style={{
                          padding: "7px 10px",
                          backgroundColor: "#0f0f1a",
                          border: "1px solid #2d2d5e",
                          borderRadius: "8px", fontSize: "12px",
                          color: "#a78bfa", outline: "none",
                          cursor: "pointer"
                        }}
                      >
                        {["Processing", "Shipped", "Delivered", "Cancelled"].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
