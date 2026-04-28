import { useState } from "react";
import { chatWithAI } from "../services/api";
import { FaBolt, FaRobot, FaTimes } from "react-icons/fa";

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hey! 👋 I'm FlowZE's AI assistant! Ask me anything — product recommendations, comparisons, or shopping advice! ⚡"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const quickQuestions = [
    "Best phone under ₹20000?",
    "Compare Nike vs Adidas shoes",
    "Best supplement for gym?",
    "Top rated laptops?",
  ];

  const sendMessage = async (text) => {
    const userMsg = text || input;
    if (!userMsg.trim() || loading) return;

    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await chatWithAI(userMsg, history);
      setMessages(prev => [...prev, { role: "ai", text: res.data.reply }]);
      setHistory(res.data.history);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: "ai", text: "Sorry, I'm having trouble connecting. Try again! 😅"
      }]);
    }
    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: "fixed", bottom: "25px", right: "25px",
            width: "60px", height: "60px",
            background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
            border: "none", borderRadius: "50%",
            cursor: "pointer", zIndex: 999,
            display: "flex", alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 30px rgba(124,58,237,0.5)",
            animation: "pulse 2s infinite"
          }}
        >
          <FaRobot color="white" size={24} />
          <style>{`
            @keyframes pulse {
              0% { box-shadow: 0 0 30px rgba(124,58,237,0.5); }
              50% { box-shadow: 0 0 50px rgba(124,58,237,0.8); }
              100% { box-shadow: 0 0 30px rgba(124,58,237,0.5); }
            }
          `}</style>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: "fixed", bottom: "25px", right: "25px",
          width: "350px", height: "500px",
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: "1px solid #7c3aed",
          borderRadius: "20px", zIndex: 999,
          display: "flex", flexDirection: "column",
          boxShadow: "0 0 50px rgba(124,58,237,0.3)"
        }}>
          {/* Header */}
          <div style={{
            padding: "15px 18px",
            borderBottom: "1px solid #2d2d5e",
            display: "flex", justifyContent: "space-between",
            alignItems: "center",
            background: "linear-gradient(135deg, #7c3aed20, transparent)",
            borderRadius: "20px 20px 0 0"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{
                width: "35px", height: "35px",
                background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
                borderRadius: "10px",
                display: "flex", alignItems: "center",
                justifyContent: "center"
              }}>
                <FaRobot color="white" size={16} />
              </div>
              <div>
                <p style={{ color: "white", fontWeight: "700", fontSize: "14px" }}>
                  FlowZE AI
                </p>
                <p style={{ color: "#10b981", fontSize: "11px" }}>● Always online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                backgroundColor: "transparent", border: "none",
                color: "#718096", cursor: "pointer", fontSize: "18px"
              }}
            >
              <FaTimes />
            </button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1, overflowY: "auto",
            padding: "15px", display: "flex",
            flexDirection: "column", gap: "10px"
          }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start"
              }}>
                <div style={{
                  maxWidth: "80%", padding: "9px 13px",
                  borderRadius: msg.role === "user"
                    ? "14px 14px 3px 14px"
                    : "14px 14px 14px 3px",
                  background: msg.role === "user"
                    ? "linear-gradient(135deg, #7c3aed, #5b21b6)"
                    : "rgba(255,255,255,0.05)",
                  border: msg.role === "user" ? "none" : "1px solid #2d2d5e",
                  color: "white", fontSize: "13px", lineHeight: "1.4"
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <div style={{
                  padding: "9px 13px",
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: "1px solid #2d2d5e",
                  borderRadius: "14px 14px 14px 3px",
                  color: "#a78bfa", fontSize: "13px"
                }}>
                  ✨ Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div style={{ padding: "0 12px 8px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {quickQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(q)}
                    style={{
                      padding: "4px 9px",
                      backgroundColor: "rgba(124,58,237,0.1)",
                      border: "1px solid rgba(124,58,237,0.3)",
                      borderRadius: "15px", color: "#a78bfa",
                      fontSize: "11px", cursor: "pointer"
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div style={{
            padding: "12px 15px",
            borderTop: "1px solid #2d2d5e",
            display: "flex", gap: "8px"
          }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask me anything..."
              style={{
                flex: 1, padding: "9px 13px",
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
                padding: "9px 14px",
                background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
                border: "none", borderRadius: "10px",
                color: "white", cursor: "pointer"
              }}
            >
              <FaBolt size={13} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChat;