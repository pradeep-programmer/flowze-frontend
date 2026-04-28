import { useState } from "react";
import { negotiatePrice } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaBolt, FaRobot } from "react-icons/fa";

const PriceNegotiator = ({ product, onDealAccepted }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [deal, setDeal] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  const quickMessages = [
    "I'm a student on a tight budget 🎓",
    "I've been a loyal customer! 💜",
    "Can you do better on the price? 🙏",
    "I'll buy 2 if you give a discount! 📦",
  ];

  const handleOpen = () => {
    if (!user) { navigate("/login"); return; }
    setIsOpen(true);
    setMessages([{
      role: "ai",
      text: `Hey there! 👋 I'm FlowZE's AI deal maker! I see you're interested in the **${product.name}** at ₹${(product.discountPrice || product.price)?.toLocaleString()}. Want to negotiate a better price? Tell me your situation! 😊`
    }]);
  };

  const sendMessage = async (text) => {
    const userMsg = text || input;
    if (!userMsg.trim()) return;

    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await negotiatePrice(product._id, userMsg);
      setMessages(prev => [...prev, { role: "ai", text: res.data.message }]);

      if (res.data.deal?.agreed) {
        setDeal(res.data.deal);
      }
    } catch (err) {
      setMessages(prev => [...prev, {
        role: "ai",
        text: "Oops! Something went wrong. Try again! 😅"
      }]);
    }
    setLoading(false);
  };

  return (
    <>
      {/* Make Offer Button */}
      <button
        onClick={handleOpen}
        style={{
          width: "100%", padding: "12px",
          background: "linear-gradient(135deg, #f59e0b, #d97706)",
          border: "none", borderRadius: "10px",
          color: "white", fontWeight: "700",
          fontSize: "14px", cursor: "pointer",
          display: "flex", alignItems: "center",
          justifyContent: "center", gap: "8px",
          marginTop: "10px",
          boxShadow: "0 0 20px rgba(245,158,11,0.3)",
          transition: "opacity 0.2s"
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
      >
        <FaRobot /> 🤝 Make an Offer
      </button>

      {/* Negotiation Modal */}
      {isOpen && (
        <div style={{
          position: "fixed", inset: 0,
          backgroundColor: "rgba(0,0,0,0.8)",
          display: "flex", alignItems: "center",
          justifyContent: "center", zIndex: 1000,
          padding: "20px"
        }}>
          <div style={{
            background: "linear-gradient(135deg, #1a1a2e, #16213e)",
            border: "1px solid #7c3aed",
            borderRadius: "20px", width: "100%",
            maxWidth: "480px",
            boxShadow: "0 0 50px rgba(124,58,237,0.3)"
          }}>
            {/* Header */}
            <div style={{
              padding: "20px 25px",
              borderBottom: "1px solid #2d2d5e",
              display: "flex", justifyContent: "space-between",
              alignItems: "center"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "38px", height: "38px",
                  background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
                  borderRadius: "10px",
                  display: "flex", alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 15px rgba(124,58,237,0.4)"
                }}>
                  <FaRobot color="white" size={18} />
                </div>
                <div>
                  <p style={{ color: "white", fontWeight: "700", fontSize: "15px" }}>
                    FlowZE AI Negotiator
                  </p>
                  <p style={{ color: "#10b981", fontSize: "11px" }}>
                    ● Online — Ready to deal!
                  </p>
                </div>
              </div>
              <button
                onClick={() => { setIsOpen(false); setDeal(null); setMessages([]); }}
                style={{
                  backgroundColor: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: "8px", color: "#fc8181",
                  padding: "6px 12px", cursor: "pointer",
                  fontSize: "13px"
                }}
              >
                ✕ Close
              </button>
            </div>

            {/* Product Info */}
            <div style={{
              margin: "15px 20px",
              padding: "12px 15px",
              backgroundColor: "rgba(124,58,237,0.1)",
              border: "1px solid rgba(124,58,237,0.2)",
              borderRadius: "12px",
              display: "flex", justifyContent: "space-between",
              alignItems: "center"
            }}>
              <div>
                <p style={{ color: "#a78bfa", fontSize: "12px", fontWeight: "600" }}>
                  Negotiating for:
                </p>
                <p style={{ color: "white", fontSize: "14px", fontWeight: "700" }}>
                  {product.name}
                </p>
              </div>
              <p style={{
                fontSize: "18px", fontWeight: "800",
                background: "linear-gradient(135deg, #a78bfa, #ffffff)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
              }}>
                ₹{(product.discountPrice || product.price)?.toLocaleString()}
              </p>
            </div>

            {/* Messages */}
            <div style={{
              height: "250px", overflowY: "auto",
              padding: "0 20px", marginBottom: "10px"
            }}>
              {messages.map((msg, i) => (
                <div key={i} style={{
                  display: "flex",
                  justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  marginBottom: "12px"
                }}>
                  <div style={{
                    maxWidth: "80%",
                    padding: "10px 14px",
                    borderRadius: msg.role === "user"
                      ? "16px 16px 4px 16px"
                      : "16px 16px 16px 4px",
                    background: msg.role === "user"
                      ? "linear-gradient(135deg, #7c3aed, #5b21b6)"
                      : "rgba(255,255,255,0.05)",
                    border: msg.role === "user"
                      ? "none"
                      : "1px solid #2d2d5e",
                    color: "white", fontSize: "13px",
                    lineHeight: "1.5"
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: "12px" }}>
                  <div style={{
                    padding: "10px 16px",
                    backgroundColor: "rgba(255,255,255,0.05)",
                    border: "1px solid #2d2d5e",
                    borderRadius: "16px 16px 16px 4px",
                    color: "#a78bfa", fontSize: "13px"
                  }}>
                    🤔 Thinking...
                  </div>
                </div>
              )}

              {/* Deal Accepted Box */}
              {deal && (
                <div style={{
                  backgroundColor: "rgba(16,185,129,0.1)",
                  border: "1px solid rgba(16,185,129,0.4)",
                  borderRadius: "12px", padding: "15px",
                  marginTop: "10px", textAlign: "center"
                }}>
                  <p style={{ color: "#10b981", fontSize: "16px", fontWeight: "800", marginBottom: "5px" }}>
                    🎉 Deal Agreed!
                  </p>
                  <p style={{ color: "white", fontSize: "14px", marginBottom: "8px" }}>
                    {deal.discountPercent}% off — You save ₹{deal.savings?.toLocaleString()}!
                  </p>
                  <p style={{
                    fontSize: "24px", fontWeight: "900",
                    background: "linear-gradient(135deg, #10b981, #ffffff)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    marginBottom: "12px"
                  }}>
                    ₹{deal.finalPrice?.toLocaleString()}
                  </p>
                  <button
                    onClick={() => {
                      onDealAccepted(deal);
                      setIsOpen(false);
                    }}
                    style={{
                      padding: "10px 25px",
                      background: "linear-gradient(135deg, #10b981, #059669)",
                      border: "none", borderRadius: "10px",
                      color: "white", fontWeight: "700",
                      cursor: "pointer", fontSize: "14px",
                      boxShadow: "0 0 20px rgba(16,185,129,0.4)"
                    }}
                  >
                    ✅ Accept Deal & Add to Cart
                  </button>
                </div>
              )}
            </div>

            {/* Quick Messages */}
            {messages.length <= 1 && (
              <div style={{ padding: "0 20px 10px" }}>
                <p style={{ color: "#718096", fontSize: "11px", marginBottom: "8px" }}>
                  Quick messages:
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {quickMessages.map((msg, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(msg)}
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "rgba(124,58,237,0.1)",
                        border: "1px solid rgba(124,58,237,0.3)",
                        borderRadius: "20px", color: "#a78bfa",
                        fontSize: "11px", cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(124,58,237,0.2)"}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(124,58,237,0.1)"}
                    >
                      {msg}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div style={{
              padding: "15px 20px",
              borderTop: "1px solid #2d2d5e",
              display: "flex", gap: "10px"
            }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type your offer..."
                style={{
                  flex: 1, padding: "10px 14px",
                  backgroundColor: "#0f0f1a",
                  border: "1px solid #2d2d5e",
                  borderRadius: "10px", color: "white",
                  fontSize: "13px", outline: "none"
                }}
                onFocus={e => e.target.style.borderColor = "#7c3aed"}
                onBlur={e => e.target.style.borderColor = "#2d2d5e"}
              />
              <button
                onClick={() => sendMessage()}
                disabled={loading}
                style={{
                  padding: "10px 18px",
                  background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
                  border: "none", borderRadius: "10px",
                  color: "white", cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "700", fontSize: "13px"
                }}
              >
                <FaBolt />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PriceNegotiator;