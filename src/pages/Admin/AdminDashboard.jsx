import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaBolt } from "react-icons/fa";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div style={{ backgroundColor: "#0f0f0f", minHeight: "100vh", padding: "40px 20px" }}>
      <div className="container">
        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: "1px solid #2d2d5e",
          borderRadius: "20px", padding: "30px",
          marginBottom: "30px",
          display: "flex", alignItems: "center", gap: "15px"
        }}>
          <div style={{
            width: "55px", height: "55px",
            background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
            borderRadius: "15px",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 20px rgba(124,58,237,0.4)"
          }}>
            <FaBolt color="white" size={22} />
          </div>
          <div>
            <h1 style={{
              fontSize: "26px", fontWeight: "800",
              background: "linear-gradient(135deg, #a78bfa, #ffffff)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>
              Admin Dashboard
            </h1>
            <p style={{ color: "#718096", fontSize: "14px" }}>
              Welcome back, {user?.name}! 👋
            </p>
          </div>
        </div>

        {/* Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px"
        }}>
          {[
            { title: "Manage Products", icon: "📦", path: "/admin/products", desc: "Add, edit, delete products", color: "#7c3aed" },
            { title: "Manage Orders", icon: "🚚", path: "/admin/orders", desc: "Track and update orders", color: "#10b981" },
            { title: "View Store", icon: "🛍️", path: "/products", desc: "See your live store", color: "#f59e0b" },
          ].map((item) => (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                background: "linear-gradient(135deg, #1a1a2e, #16213e)",
                border: "1px solid #2d2d5e",
                borderRadius: "20px", padding: "30px",
                cursor: "pointer", transition: "all 0.3s",
                textAlign: "center"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.borderColor = item.color;
                e.currentTarget.style.boxShadow = `0 10px 30px ${item.color}30`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "#2d2d5e";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ fontSize: "50px", marginBottom: "15px" }}>{item.icon}</div>
              <h3 style={{ color: item.color, fontSize: "17px", fontWeight: "700", marginBottom: "8px" }}>
                {item.title}
              </h3>
              <p style={{ color: "#718096", fontSize: "13px" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;