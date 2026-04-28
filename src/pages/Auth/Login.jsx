import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { FaBolt, FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #2d1b69 100%)",
      display: "flex", alignItems: "center",
      justifyContent: "center", padding: "20px"
    }}>
      {/* Glow */}
      <div style={{
        position: "fixed", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "600px", height: "600px",
        background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{
        width: "100%", maxWidth: "420px",
        background: "linear-gradient(135deg, #1a1a2e, #16213e)",
        border: "1px solid #2d2d5e",
        borderRadius: "24px", padding: "40px",
        boxShadow: "0 25px 50px rgba(0,0,0,0.5), 0 0 40px rgba(124,58,237,0.1)",
        position: "relative", zIndex: 1
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "35px" }}>
          <div style={{
            width: "60px", height: "60px",
            background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
            borderRadius: "18px",
            display: "flex", alignItems: "center",
            justifyContent: "center", margin: "0 auto 15px",
            boxShadow: "0 0 25px rgba(124,58,237,0.5)"
          }}>
            <FaBolt color="white" size={26} />
          </div>
          <h1 style={{
            fontSize: "28px", fontWeight: "800",
            background: "linear-gradient(135deg, #a78bfa, #ffffff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Welcome Back
          </h1>
          <p style={{ color: "#718096", fontSize: "14px", marginTop: "5px" }}>
            Sign in to your FlowZE account
          </p>
        </div>

        {error && (
          <div style={{
            backgroundColor: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.3)",
            color: "#fc8181", padding: "12px 15px",
            borderRadius: "10px", marginBottom: "20px",
            fontSize: "14px"
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div style={{ marginBottom: "18px" }}>
            <label style={{ color: "#a0aec0", fontSize: "13px", display: "block", marginBottom: "8px", fontWeight: "600" }}>
              Email Address
            </label>
            <div style={{ position: "relative" }}>
              <FaEnvelope style={{
                position: "absolute", left: "14px", top: "50%",
                transform: "translateY(-50%)", color: "#4a5568"
              }} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: "100%", padding: "12px 12px 12px 40px",
                  backgroundColor: "#0f0f1a",
                  border: "1px solid #2d2d5e",
                  borderRadius: "12px", fontSize: "14px",
                  color: "white", outline: "none",
                  transition: "border 0.3s",
                  boxSizing: "border-box"
                }}
                onFocus={e => e.target.style.borderColor = "#7c3aed"}
                onBlur={e => e.target.style.borderColor = "#2d2d5e"}
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: "25px" }}>
            <label style={{ color: "#a0aec0", fontSize: "13px", display: "block", marginBottom: "8px", fontWeight: "600" }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <FaLock style={{
                position: "absolute", left: "14px", top: "50%",
                transform: "translateY(-50%)", color: "#4a5568"
              }} />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%", padding: "12px 12px 12px 40px",
                  backgroundColor: "#0f0f1a",
                  border: "1px solid #2d2d5e",
                  borderRadius: "12px", fontSize: "14px",
                  color: "white", outline: "none",
                  transition: "border 0.3s",
                  boxSizing: "border-box"
                }}
                onFocus={e => e.target.style.borderColor = "#7c3aed"}
                onBlur={e => e.target.style.borderColor = "#2d2d5e"}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%", padding: "14px",
              background: loading ? "#2d2d5e" : "linear-gradient(135deg, #7c3aed, #5b21b6)",
              border: "none", borderRadius: "12px",
              color: "white", fontSize: "16px",
              fontWeight: "700", cursor: loading ? "not-allowed" : "pointer",
              boxShadow: loading ? "none" : "0 0 25px rgba(124,58,237,0.4)",
              transition: "all 0.3s"
            }}
          >
            {loading ? "Signing in..." : "⚡ Sign In"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "25px", fontSize: "14px", color: "#718096" }}>
          New to FlowZE?{" "}
          <Link to="/register" style={{
            color: "#a78bfa", fontWeight: "700",
            textDecoration: "none"
          }}>
            Create account →
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;