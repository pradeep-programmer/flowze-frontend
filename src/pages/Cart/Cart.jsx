import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { placeOrder } from "../../services/api";
import { useNavigate } from "react-router-dom";
import { FaBolt, FaTrash } from "react-icons/fa";
import { useNotifications } from "../../context/NotificationContext";

const Cart = () => {
  const { addNotification } = useNotifications();
  const { cart, removeItem, emptyCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    fullName: "", address: "", city: "",
    state: "", pincode: "", phone: ""
  });

  if (!user) { navigate("/login"); return null; }

  const handlePlaceOrder = async () => {
    if (!address.fullName || !address.address || !address.city ||
      !address.state || !address.pincode || !address.phone) {
      alert("Please fill all address fields!");
      return;
    }
    setLoading(true);
    try {
      await placeOrder({ shippingAddress: address, paymentMethod: "COD" });
      await emptyCart();
      alert("🎉 Order placed successfully!");
addNotification({
  id: Date.now(),
  title: "Order Placed! 🎉",
  body: `Your order of ₹${cart.totalPrice?.toLocaleString()} has been placed successfully!`,
  time: new Date().toLocaleTimeString(),
  read: false,
});
      navigate("/orders");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to place order");
    }
    setLoading(false);
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px",
    backgroundColor: "#0f0f1a",
    border: "1px solid #2d2d5e",
    borderRadius: "10px", fontSize: "14px",
    color: "white", outline: "none",
    marginBottom: "10px", boxSizing: "border-box"
  };

  if (!cart.items || cart.items.length === 0) {
    return (
      <div style={{
        minHeight: "80vh", backgroundColor: "#0f0f0f",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", padding: "40px"
      }}>
        <div style={{ fontSize: "80px", marginBottom: "20px" }}>🛒</div>
        <h2 style={{ color: "white", fontSize: "24px", marginBottom: "10px" }}>Your cart is empty!</h2>
        <p style={{ color: "#718096", marginBottom: "30px" }}>Add some awesome products</p>
        <button
          onClick={() => navigate("/products")}
          style={{
            padding: "14px 35px",
            background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
            border: "none", borderRadius: "25px",
            color: "white", fontSize: "16px",
            fontWeight: "700", cursor: "pointer",
            boxShadow: "0 0 25px rgba(124,58,237,0.4)"
          }}
        >
          <FaBolt style={{ marginRight: "8px" }} />
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#0f0f0f", minHeight: "100vh" }}>
      <div className="container" style={{ padding: "25px 20px" }}>
        <h1 style={{
          fontSize: "24px", fontWeight: "800", marginBottom: "25px",
          background: "linear-gradient(135deg, #a78bfa, #ffffff)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>
          🛒 My Cart ({cart.items.length} items)
        </h1>

        <div style={{ display: "flex", gap: "25px", flexWrap: "wrap" }}>
          {/* Items */}
          <div style={{ flex: 1, minWidth: "300px" }}>
            {cart.items.map((item) => (
              <div key={item._id} style={{
                background: "linear-gradient(135deg, #1a1a2e, #16213e)",
                border: "1px solid #2d2d5e",
                borderRadius: "16px", padding: "20px",
                marginBottom: "15px",
                display: "flex", gap: "20px", alignItems: "center"
              }}>
                <div style={{
                  width: "90px", height: "90px",
                  background: "#0f0f1a",
                  borderRadius: "12px", overflow: "hidden",
                  flexShrink: 0, display: "flex",
                  alignItems: "center", justifyContent: "center"
                }}>
                  {item.product?.images?.[0] ? (
                    <img
                      src={`http://localhost:8888${item.product.images[0]}`}
                      alt={item.product?.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : <span style={{ fontSize: "35px" }}>📦</span>}
                </div>

                <div style={{ flex: 1 }}>
                  <h3 style={{ color: "white", fontSize: "15px", marginBottom: "5px", fontWeight: "600" }}>
                    {item.product?.name}
                  </h3>
                  <p style={{ color: "#718096", fontSize: "13px", marginBottom: "8px" }}>
                    Qty: {item.quantity}
                  </p>
                  <p style={{
                    fontSize: "18px", fontWeight: "800",
                    background: "linear-gradient(135deg, #a78bfa, #ffffff)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                  }}>
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => removeItem(item.product?._id)}
                  style={{
                    width: "38px", height: "38px",
                    backgroundColor: "rgba(239,68,68,0.1)",
                    border: "1px solid rgba(239,68,68,0.3)",
                    borderRadius: "10px", color: "#fc8181",
                    cursor: "pointer", display: "flex",
                    alignItems: "center", justifyContent: "center"
                  }}
                >
                  <FaTrash size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div style={{ width: "320px", flexShrink: 0 }}>
            <div style={{
              background: "linear-gradient(135deg, #1a1a2e, #16213e)",
              border: "1px solid #2d2d5e",
              borderRadius: "16px", padding: "25px",
              marginBottom: "20px"
            }}>
              <h3 style={{
                fontSize: "14px", color: "#718096",
                marginBottom: "18px", paddingBottom: "12px",
                borderBottom: "1px solid #2d2d5e",
                letterSpacing: "1px", fontWeight: "700"
              }}>
                ORDER SUMMARY
              </h3>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <span style={{ color: "#a0aec0", fontSize: "14px" }}>Subtotal</span>
                <span style={{ color: "white", fontSize: "14px" }}>₹{cart.totalPrice?.toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px" }}>
                <span style={{ color: "#a0aec0", fontSize: "14px" }}>Delivery</span>
                <span style={{ color: "#10b981", fontSize: "14px", fontWeight: "600" }}>FREE</span>
              </div>
              <div style={{
                display: "flex", justifyContent: "space-between",
                paddingTop: "15px", borderTop: "1px solid #2d2d5e"
              }}>
                <span style={{ color: "white", fontSize: "18px", fontWeight: "700" }}>Total</span>
                <span style={{
                  fontSize: "20px", fontWeight: "800",
                  background: "linear-gradient(135deg, #a78bfa, #ffffff)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                }}>
                  ₹{cart.totalPrice?.toLocaleString()}
                </span>
              </div>

              <button
                onClick={() => setShowCheckout(!showCheckout)}
                style={{
                  width: "100%", padding: "14px", marginTop: "20px",
                  background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
                  border: "none", borderRadius: "12px",
                  color: "white", fontSize: "16px",
                  fontWeight: "700", cursor: "pointer",
                  boxShadow: "0 0 25px rgba(124,58,237,0.3)"
                }}
              >
                ⚡ Proceed to Checkout
              </button>
            </div>

            {/* Checkout Form */}
            {showCheckout && (
              <div style={{
                background: "linear-gradient(135deg, #1a1a2e, #16213e)",
                border: "1px solid #2d2d5e",
                borderRadius: "16px", padding: "25px"
              }}>
                <h3 style={{ color: "#a78bfa", fontSize: "16px", marginBottom: "18px", fontWeight: "700" }}>
                  📍 Delivery Address
                </h3>
                {[
                  { key: "fullName", placeholder: "Full Name" },
                  { key: "address", placeholder: "Street Address" },
                  { key: "city", placeholder: "City" },
                  { key: "state", placeholder: "State" },
                  { key: "pincode", placeholder: "Pincode" },
                  { key: "phone", placeholder: "Phone Number" },
                ].map(({ key, placeholder }) => (
                  <input
                    key={key}
                    type="text"
                    placeholder={placeholder}
                    value={address[key]}
                    onChange={(e) => setAddress({ ...address, [key]: e.target.value })}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = "#7c3aed"}
                    onBlur={e => e.target.style.borderColor = "#2d2d5e"}
                  />
                ))}
                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  style={{
                    width: "100%", padding: "14px",
                    background: loading ? "#2d2d5e" : "linear-gradient(135deg, #10b981, #059669)",
                    border: "none", borderRadius: "12px",
                    color: "white", fontSize: "15px",
                    fontWeight: "700", cursor: loading ? "not-allowed" : "pointer",
                    boxShadow: loading ? "none" : "0 0 20px rgba(16,185,129,0.3)"
                  }}
                >
                  {loading ? "Placing..." : "✅ Confirm Order"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;