import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { FaBolt, FaUser, FaEnvelope, FaLock } from "react-icons/fa";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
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
            Join FlowZE
          </h1>
          <p style={{ color: "#718096", fontSize: "14px", marginTop: "5px" }}>
            Create your premium account
          </p>
        </div>

        {error && (
          <div style={{
            backgroundColor: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.3)",
            color: "#fc8181", padding: "12px 15px",
            borderRadius: "10px", marginBottom: "20px", fontSize: "14px"
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {[
            { label: "Full Name", value: name, setValue: setName, type: "text", placeholder: "Pradeep Kumar", icon: <FaUser /> },
            { label: "Email Address", value: email, setValue: setEmail, type: "email", placeholder: "you@example.com", icon: <FaEnvelope /> },
            { label: "Password", value: password, setValue: setPassword, type: "password", placeholder: "Min 6 characters", icon: <FaLock /> },
          ].map(({ label, value, setValue, type, placeholder, icon }) => (
            <div key={label} style={{ marginBottom: "18px" }}>
              <label style={{ color: "#a0aec0", fontSize: "13px", display: "block", marginBottom: "8px", fontWeight: "600" }}>
                {label}
              </label>
              <div style={{ position: "relative" }}>
                <span style={{
                  position: "absolute", left: "14px", top: "50%",
                  transform: "translateY(-50%)", color: "#4a5568", fontSize: "13px"
                }}>
                  {icon}
                </span>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  required
                  style={{
                    width: "100%", padding: "12px 12px 12px 40px",
                    backgroundColor: "#0f0f1a",
                    border: "1px solid #2d2d5e",
                    borderRadius: "12px", fontSize: "14px",
                    color: "white", outline: "none",
                    boxSizing: "border-box"
                  }}
                  onFocus={e => e.target.style.borderColor = "#7c3aed"}
                  onBlur={e => e.target.style.borderColor = "#2d2d5e"}
                />
              </div>
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%", padding: "14px", marginTop: "8px",
              background: loading ? "#2d2d5e" : "linear-gradient(135deg, #7c3aed, #5b21b6)",
              border: "none", borderRadius: "12px",
              color: "white", fontSize: "16px",
              fontWeight: "700", cursor: loading ? "not-allowed" : "pointer",
              boxShadow: loading ? "none" : "0 0 25px rgba(124,58,237,0.4)"
            }}
          >
            {loading ? "Creating..." : "⚡ Create Account"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "25px", fontSize: "14px", color: "#718096" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#a78bfa", fontWeight: "700" }}>
            Sign in →
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;