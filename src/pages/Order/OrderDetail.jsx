import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getOrderById } from "../../services/api";
import Loader from "../../components/Loader";

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrderById(id).then(res => {
      setOrder(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  const statusColor = {
    Processing: "#ff9f00", Shipped: "#2874f0",
    Delivered: "#388e3c", Cancelled: "#c62828"
  };

  if (loading) return <Loader />;
  if (!order) return <div style={{ textAlign: "center", padding: "50px" }}>Order not found</div>;

  return (
    <div className="container" style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "22px", marginBottom: "20px" }}>
        Order #{order._id.slice(-8).toUpperCase()}
      </h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {/* Order Items */}
        <div style={{ flex: 1, minWidth: "300px" }}>
          <div style={{
            backgroundColor: "white", borderRadius: "8px",
            padding: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            marginBottom: "20px"
          }}>
            <h2 style={{ fontSize: "18px", marginBottom: "15px" }}>Order Items</h2>
            {order.items.map((item, i) => (
              <div key={i} style={{
                display: "flex", gap: "15px",
                paddingBottom: "15px", marginBottom: "15px",
                borderBottom: i < order.items.length - 1 ? "1px solid #e0e0e0" : "none"
              }}>
                <div style={{
                  width: "80px", height: "80px",
                  backgroundColor: "#f5f5f5", borderRadius: "4px",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "30px"
                }}>📦</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: "15px", fontWeight: "500", marginBottom: "5px" }}>{item.name}</p>
                  <p style={{ fontSize: "13px", color: "#878787" }}>Qty: {item.quantity}</p>
                  <p style={{ fontSize: "15px", fontWeight: "bold" }}>₹{item.price * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Shipping Address */}
          <div style={{
            backgroundColor: "white", borderRadius: "8px",
            padding: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
          }}>
            <h2 style={{ fontSize: "18px", marginBottom: "15px" }}>Delivery Address</h2>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>{order.shippingAddress.fullName}</p>
            <p style={{ fontSize: "14px", color: "#878787" }}>{order.shippingAddress.address}</p>
            <p style={{ fontSize: "14px", color: "#878787" }}>
              {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
            </p>
            <p style={{ fontSize: "14px", color: "#878787" }}>Phone: {order.shippingAddress.phone}</p>
          </div>
        </div>

        {/* Order Summary */}
        <div style={{ width: "300px" }}>
          <div style={{
            backgroundColor: "white", borderRadius: "8px",
            padding: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
          }}>
            <h2 style={{ fontSize: "18px", marginBottom: "15px" }}>Order Summary</h2>
            <div style={{ marginBottom: "10px" }}>
              <span style={{ color: "#878787", fontSize: "14px" }}>Status: </span>
              <span style={{
                fontWeight: "bold",
                color: statusColor[order.orderStatus]
              }}>
                {order.orderStatus}
              </span>
            </div>
            <div style={{ marginBottom: "10px" }}>
              <span style={{ color: "#878787", fontSize: "14px" }}>Payment: </span>
              <span style={{ fontWeight: "500" }}>{order.paymentMethod}</span>
            </div>
            <div style={{ marginBottom: "10px" }}>
              <span style={{ color: "#878787", fontSize: "14px" }}>Date: </span>
              <span>{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <div style={{
              borderTop: "1px solid #e0e0e0", paddingTop: "10px",
              marginTop: "10px", display: "flex",
              justifyContent: "space-between", fontWeight: "bold", fontSize: "18px"
            }}>
              <span>Total</span>
              <span>₹{order.totalPrice}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;