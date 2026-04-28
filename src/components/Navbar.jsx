import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { FaShoppingCart, FaUser, FaSearch, FaBolt,FaHeart } from "react-icons/fa";
import { useState } from "react";
import WeatherWidget from "./WeatherWidget";
import { useWeather } from "../context/WeatherContext";
import NotificationBell from "./NotificationBell";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { themeConfig } = useWeather();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${search}`);
  };

  const cartCount = cart?.items?.length || 0;

  return (
    <nav style={{
      background: `linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, ${themeConfig?.primary}15 100%)`,
      padding: "0 30px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      borderBottom: "1px solid #2d2d5e",
      height: "65px",
      boxShadow: "0 4px 20px rgba(124, 58, 237, 0.2)"
    }}>
      {/* Logo */}
      <Link to="/" style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        textDecoration: "none"
      }}>
        <div style={{
          width: "35px", height: "35px",
          background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
          borderRadius: "10px",
          display: "flex", alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 0 15px rgba(124,58,237,0.5)"
        }}>
          <FaBolt color="white" size={18} />
        </div>
        <span style={{
          fontSize: "24px",
          fontWeight: "800",
          background: "linear-gradient(135deg, #a78bfa, #ffffff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "1px"
        }}>
          FlowZE
        </span>
      </Link>

      {/* Search Bar */}
      <form onSubmit={handleSearch} style={{
        display: "flex",
        flex: 1,
        margin: "0 30px",
        maxWidth: "500px"
      }}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          style={{
            flex: 1,
            padding: "10px 18px",
            backgroundColor: "#1e1e3a",
            border: `1px solid ${searchFocused ? "#7c3aed" : "#2d2d5e"}`,
            borderRadius: "25px 0 0 25px",
            fontSize: "14px",
            color: "white",
            outline: "none",
            transition: "border 0.3s",
          }}
        />
        <button type="submit" style={{
          padding: "10px 20px",
          background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
          border: "none",
          borderRadius: "0 25px 25px 0",
          cursor: "pointer",
          color: "white",
          transition: "opacity 0.2s"
        }}>
          <FaSearch />
        </button>
      </form>
      {/* Weather Widget */}
<WeatherWidget />

      {/* Right Side */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        {user ? (
          <>
            <span style={{
              color: "#a78bfa", fontSize: "14px", fontWeight: "500"
            }}>
              👋 {user.name}
            </span>
            {user.role === "admin" && (
              <Link to="/admin" style={{
                color: "#fbbf24",
                fontSize: "13px",
                fontWeight: "600",
                padding: "5px 12px",
                border: "1px solid #fbbf24",
                borderRadius: "20px"
              }}>
                ⚡ Admin
              </Link>
            )}
            <Link to="/orders" style={{
              color: "#a0aec0", fontSize: "13px",
              textDecoration: "none"
            }}>
              My Orders
            </Link>
            <button onClick={logout} style={{
              backgroundColor: "transparent",
              border: "1px solid #2d2d5e",
              color: "#a0aec0",
              padding: "6px 14px",
              borderRadius: "20px",
              cursor: "pointer",
              fontSize: "13px",
              transition: "all 0.2s"
            }}
              onMouseEnter={e => { e.target.style.borderColor = "#7c3aed"; e.target.style.color = "#a78bfa"; }}
              onMouseLeave={e => { e.target.style.borderColor = "#2d2d5e"; e.target.style.color = "#a0aec0"; }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" style={{
            display: "flex", alignItems: "center", gap: "6px",
            padding: "8px 18px",
            background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
            borderRadius: "20px",
            color: "white", fontSize: "14px",
            fontWeight: "600",
            boxShadow: "0 0 15px rgba(124,58,237,0.3)"
          }}>
            <FaUser size={12} /> Login
          </Link>
        )}
{/* Wishlist */}
{user && (
  <Link to="/wishlist" style={{
    position: "relative",
    width: "40px", height: "40px",
    backgroundColor: "#1e1e3a",
    border: "1px solid #2d2d5e",
    borderRadius: "50%",
    display: "flex", alignItems: "center",
    justifyContent: "center",
    color: "#ec4899",
    transition: "all 0.2s"
  }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = "#ec4899";
      e.currentTarget.style.boxShadow = "0 0 15px rgba(236,72,153,0.3)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = "#2d2d5e";
      e.currentTarget.style.boxShadow = "none";
    }}
  >
    {user && <NotificationBell />}
    <FaHeart size={16} />
  </Link>
)}
        {/* Cart */}
        <Link to="/cart" style={{
          position: "relative",
          width: "40px", height: "40px",
          backgroundColor: "#1e1e3a",
          border: "1px solid #2d2d5e",
          borderRadius: "50%",
          display: "flex", alignItems: "center",
          justifyContent: "center",
          color: "#a78bfa",
          transition: "all 0.2s"
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#7c3aed"; e.currentTarget.style.boxShadow = "0 0 15px rgba(124,58,237,0.3)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#2d2d5e"; e.currentTarget.style.boxShadow = "none"; }}
        >
          <FaShoppingCart size={16} />
          {cartCount > 0 && (
            <span style={{
              position: "absolute", top: "-5px", right: "-5px",
              background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
              color: "white", borderRadius: "50%",
              width: "18px", height: "18px",
              fontSize: "10px", fontWeight: "bold",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;