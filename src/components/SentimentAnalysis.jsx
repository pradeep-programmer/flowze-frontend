import { useState } from "react";
import { getSentimentAnalysis } from "../services/api";
import { FaStar, FaReddit, FaYoutube } from "react-icons/fa";

const SentimentAnalysis = ({ product }) => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const fetchAnalysis = async () => {
    setLoading(true);
    setIsOpen(true);
    try {
      const res = await getSentimentAnalysis(product.name, product.brand);
      setAnalysis(res.data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const sentimentColor = {
    positive: "#10b981",
    mixed: "#f59e0b",
    negative: "#ef4444"
  };

  return (
    <div style={{ marginTop: "20px" }}>
      {/* Trigger Button */}
      <button
        onClick={fetchAnalysis}
        style={{
          width: "100%", padding: "12px",
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: "1px solid #2d2d5e",
          borderRadius: "10px", color: "#a78bfa",
          fontWeight: "600", fontSize: "14px",
          cursor: "pointer", display: "flex",
          alignItems: "center", justifyContent: "center",
          gap: "8px", transition: "all 0.2s"
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = "#7c3aed";
          e.currentTarget.style.boxShadow = "0 0 15px rgba(124,58,237,0.2)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = "#2d2d5e";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        🔍 What Does the Internet Say? (AI Analysis)
      </button>

      {/* Analysis Panel */}
      {isOpen && (
        <div style={{
          marginTop: "15px",
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: "1px solid #2d2d5e",
          borderRadius: "16px", padding: "20px"
        }}>
          {loading ? (
            <div style={{ textAlign: "center", padding: "30px" }}>
              <div style={{
                width: "40px", height: "40px",
                border: "3px solid #2d2d5e",
                borderTop: "3px solid #7c3aed",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
                margin: "0 auto 15px"
              }} />
              <p style={{ color: "#a78bfa" }}>
                🤖 AI is analyzing reviews from Reddit, YouTube and more...
              </p>
              <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
            </div>
          ) : analysis && (
            <>
              {/* Header */}
              <div style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", marginBottom: "20px"
              }}>
                <h3 style={{
                  color: "white", fontSize: "16px",
                  fontWeight: "700"
                }}>
                  🌐 Internet Sentiment Analysis
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{
                    padding: "4px 12px",
                    backgroundColor: `${sentimentColor[analysis.overallSentiment]}20`,
                    border: `1px solid ${sentimentColor[analysis.overallSentiment]}40`,
                    borderRadius: "20px", fontSize: "12px",
                    fontWeight: "700",
                    color: sentimentColor[analysis.overallSentiment]
                  }}>
                    {analysis.overallSentiment?.toUpperCase()}
                  </span>
                  <span style={{
                    fontSize: "20px", fontWeight: "900",
                    background: "linear-gradient(135deg, #a78bfa, #ffffff)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                  }}>
                    {analysis.score}/10
                  </span>
                </div>
              </div>

              {/* The Real Tea */}
              <div style={{
                backgroundColor: "rgba(245,158,11,0.1)",
                border: "1px solid rgba(245,158,11,0.3)",
                borderRadius: "12px", padding: "15px",
                marginBottom: "15px"
              }}>
                <p style={{ color: "#fbbf24", fontSize: "12px", fontWeight: "700", marginBottom: "5px" }}>
                  ☕ THE REAL TEA
                </p>
                <p style={{ color: "white", fontSize: "14px", lineHeight: "1.5" }}>
                  "{analysis.realTea}"
                </p>
              </div>

              {/* Reddit & YouTube */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "15px" }}>
                <div style={{
                  backgroundColor: "rgba(255,69,0,0.08)",
                  border: "1px solid rgba(255,69,0,0.2)",
                  borderRadius: "10px", padding: "12px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                    <FaReddit color="#ff4500" size={14} />
                    <span style={{ color: "#ff4500", fontSize: "12px", fontWeight: "700" }}>Reddit Says</span>
                  </div>
                  <p style={{ color: "#a0aec0", fontSize: "12px", lineHeight: "1.4" }}>
                    {analysis.redditSays}
                  </p>
                </div>
                <div style={{
                  backgroundColor: "rgba(255,0,0,0.08)",
                  border: "1px solid rgba(255,0,0,0.2)",
                  borderRadius: "10px", padding: "12px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                    <FaYoutube color="#ff0000" size={14} />
                    <span style={{ color: "#ff0000", fontSize: "12px", fontWeight: "700" }}>YouTube Says</span>
                  </div>
                  <p style={{ color: "#a0aec0", fontSize: "12px", lineHeight: "1.4" }}>
                    {analysis.youtubeSays}
                  </p>
                </div>
              </div>

              {/* Pros & Cons */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "15px" }}>
                <div>
                  <p style={{ color: "#10b981", fontSize: "12px", fontWeight: "700", marginBottom: "8px" }}>
                    ✅ PROS
                  </p>
                  {analysis.pros?.map((pro, i) => (
                    <p key={i} style={{ color: "#a0aec0", fontSize: "12px", marginBottom: "4px" }}>
                      • {pro}
                    </p>
                  ))}
                </div>
                <div>
                  <p style={{ color: "#ef4444", fontSize: "12px", fontWeight: "700", marginBottom: "8px" }}>
                    ❌ CONS
                  </p>
                  {analysis.cons?.map((con, i) => (
                    <p key={i} style={{ color: "#a0aec0", fontSize: "12px", marginBottom: "4px" }}>
                      • {con}
                    </p>
                  ))}
                </div>
              </div>

              {/* Trust Score */}
              <div style={{
                backgroundColor: "rgba(124,58,237,0.1)",
                border: "1px solid rgba(124,58,237,0.2)",
                borderRadius: "10px", padding: "12px",
                display: "flex", justifyContent: "space-between",
                alignItems: "center"
              }}>
                <div>
                  <p style={{ color: "#a78bfa", fontSize: "12px", fontWeight: "700" }}>
                    🤖 AI Trust Score
                  </p>
                  <p style={{ color: "#718096", fontSize: "11px" }}>
                    Based on internet sentiment
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{
                    fontSize: "24px", fontWeight: "900",
                    background: "linear-gradient(135deg, #a78bfa, #ffffff)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                  }}>
                    {analysis.trustScore}%
                  </p>
                </div>
              </div>

              {/* Verdict */}
              <div style={{
                marginTop: "12px",
                backgroundColor: "rgba(16,185,129,0.08)",
                border: "1px solid rgba(16,185,129,0.2)",
                borderRadius: "10px", padding: "12px"
              }}>
                <p style={{ color: "#10b981", fontSize: "12px", fontWeight: "700", marginBottom: "4px" }}>
                  ⚡ AI VERDICT
                </p>
                <p style={{ color: "white", fontSize: "13px" }}>{analysis.verdict}</p>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                style={{
                  width: "100%", marginTop: "12px",
                  padding: "8px", backgroundColor: "transparent",
                  border: "1px solid #2d2d5e", borderRadius: "8px",
                  color: "#718096", cursor: "pointer", fontSize: "13px"
                }}
              >
                Close Analysis
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SentimentAnalysis;