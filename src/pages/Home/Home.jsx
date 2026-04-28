import { useState, useEffect } from "react";
import { getProducts, getCategories } from "../../services/api";
import ProductCard from "../../components/ProductCard";
import Loader from "../../components/Loader";
import { useNavigate } from "react-router-dom";
import { FaBolt, FaArrowRight } from "react-icons/fa";
import { useWeather } from "../../context/WeatherContext";

const categoryIcons = {
  "Electronics": { icon: "📱", color: "#9333ea" },
  "Clothing": { icon: "👕", color: "#ec4899" },
  "Footwear": { icon: "👟", color: "#f59e0b" },
  "Perfumes": { icon: "🌸", color: "#a855f7" },
  "Furniture": { icon: "🛋️", color: "#10b981" },
  "Decoration": { icon: "🏮", color: "#ef4444" },
  "Medicines": { icon: "💊", color: "#06b6d4" },
  "Supplements": { icon: "💪", color: "#f97316" },
  "Instruments": { icon: "🎸", color: "#a78bfa" },
  "Styling": { icon: "💄", color: "#ec4899" },
  "Sports": { icon: "⚽", color: "#22c55e" },
  "Books": { icon: "📚", color: "#eab308" },
};

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { weather, themeConfig } = useWeather();

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        getProducts({ limit: 16 }),
        getCategories()
      ]);
      setProducts(prodRes.data.products);
      setCategories(catRes.data.categories);
    } catch (err) { console.log(err); }
    setLoading(false);
  };

  const weatherEmojis = {
    Clear: "☀️", Clouds: "☁️", Rain: "🌧️",
    Drizzle: "🌦️", Thunderstorm: "⛈️",
    Snow: "❄️", night: "🌙", default: "⚡"
  };

  const heroEmoji = weather
    ? (weatherEmojis[weather.condition] || weatherEmojis.default)
    : "⚡";

  return (
    <div style={{ backgroundColor: "#0d0d14", minHeight: "100vh" }}>

      {/* ── HERO ── */}
      <div style={{
        background: "linear-gradient(160deg, #0d0d14 0%, #130d1f 50%, #0d0d14 100%)",
        padding: "90px 40px 80px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid rgba(147,51,234,0.12)"
      }}>
        {/* Soft glow */}
        <div style={{
          position: "absolute", top: "30%", left: "50%",
          transform: "translateX(-50%)",
          width: "600px", height: "400px",
          background: "radial-gradient(ellipse, rgba(147,51,234,0.12) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />

        {/* Weather pill */}
        {weather && (
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            backgroundColor: "rgba(147,51,234,0.08)",
            border: "1px solid rgba(147,51,234,0.2)",
            borderRadius: "30px", padding: "6px 18px",
            marginBottom: "20px", fontSize: "13px"
          }}>
            <span>{heroEmoji}</span>
            <span style={{ color: "#c4b5fd" }}>
              {weather.city} • {weather.temp}°C • {weather.description}
            </span>
          </div>
        )}

        {/* Weather message */}
        {weather && themeConfig?.bannerText && (
          <div style={{
            display: "inline-block",
            backgroundColor: "rgba(147,51,234,0.06)",
            border: "1px solid rgba(147,51,234,0.15)",
            borderRadius: "8px", padding: "7px 18px",
            marginBottom: "25px", fontSize: "13px",
            color: "#a78bfa", fontWeight: "500"
          }}>
            {themeConfig.bannerText}
          </div>
        )}

        {/* Main Title */}
        <h1 style={{
          fontSize: "52px", fontWeight: "800",
          color: "#f0f0ff",
          marginBottom: "18px",
          lineHeight: "1.15",
          letterSpacing: "-0.5px",
          position: "relative"
        }}>
          Shop the Future<br />
          <span style={{
            background: "linear-gradient(135deg, #c084fc 0%, #a855f7 50%, #9333ea 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            with FlowZE {heroEmoji}
          </span>
        </h1>

        <p style={{
          color: "#9ca3af", fontSize: "17px",
          maxWidth: "480px", margin: "0 auto 35px",
          lineHeight: "1.7"
        }}>
          Discover premium products across all categories.
          Fast delivery, easy returns, best prices guaranteed.
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => navigate("/products")}
            style={{
              padding: "13px 36px",
              background: "linear-gradient(135deg, #9333ea, #7c3aed)",
              border: "none", borderRadius: "30px",
              color: "white", fontSize: "15px", fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(147,51,234,0.35)",
              display: "flex", alignItems: "center", gap: "8px"
            }}
          >
            <FaBolt size={13} /> Shop Now
          </button>
          <button
            onClick={() => navigate("/register")}
            style={{
              padding: "13px 36px",
              background: "transparent",
              border: "1px solid rgba(147,51,234,0.3)",
              borderRadius: "30px",
              color: "#c084fc", fontSize: "15px",
              fontWeight: "600", cursor: "pointer"
            }}
          >
            Join FlowZE →
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", justifyContent: "center",
          gap: "55px", marginTop: "60px", flexWrap: "wrap"
        }}>
          {[
            { value: "50K+", label: "Products" },
            { value: "200K+", label: "Customers" },
            { value: "4.9★", label: "Rating" },
            { value: "24/7", label: "Support" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <p style={{
                fontSize: "26px", fontWeight: "800",
                color: "#c084fc"
              }}>
                {stat.value}
              </p>
              <p style={{ color: "#6b7280", fontSize: "12px", marginTop: "4px" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="container" style={{ padding: "40px 20px" }}>

        {/* ── WEATHER RECOMMENDATION ── */}
        {weather && (
          <div style={{
            backgroundColor: "rgba(147,51,234,0.06)",
            border: "1px solid rgba(147,51,234,0.15)",
            borderRadius: "14px", padding: "18px 22px",
            marginBottom: "35px",
            display: "flex", alignItems: "center",
            justifyContent: "space-between", flexWrap: "wrap", gap: "12px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <span style={{ fontSize: "32px" }}>{heroEmoji}</span>
              <div>
                <p style={{ color: "#e9d5ff", fontWeight: "600", fontSize: "15px" }}>
                  {themeConfig?.message || "Welcome to FlowZE!"}
                </p>
                <p style={{ color: "#6b7280", fontSize: "13px" }}>
                  {weather.temp}°C in {weather.city} • {weather.description} • Humidity {weather.humidity}%
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate("/products")}
              style={{
                padding: "9px 20px",
                backgroundColor: "rgba(147,51,234,0.12)",
                border: "1px solid rgba(147,51,234,0.25)",
                borderRadius: "20px", color: "#c084fc",
                fontSize: "13px", fontWeight: "600",
                cursor: "pointer"
              }}
            >
              View Recommendations →
            </button>
          </div>
        )}

        {/* ── CATEGORIES ── */}
        <div style={{ marginBottom: "45px" }}>
          <h2 style={{
            fontSize: "20px", fontWeight: "700",
            color: "#e9d5ff", marginBottom: "6px"
          }}>
            🛍️ Shop by Category
          </h2>
          <p style={{ color: "#6b7280", fontSize: "13px", marginBottom: "20px" }}>
            Browse our wide selection
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(95px, 1fr))",
            gap: "12px"
          }}>
            {/* All */}
            <div
              onClick={() => navigate("/products")}
              style={{
                backgroundColor: "#13131f",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "14px", padding: "16px 8px",
                textAlign: "center", cursor: "pointer",
                transition: "all 0.25s"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(147,51,234,0.35)";
                e.currentTarget.style.backgroundColor = "rgba(147,51,234,0.08)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                e.currentTarget.style.backgroundColor = "#13131f";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "26px", marginBottom: "7px" }}>🏪</div>
              <p style={{ fontSize: "11px", fontWeight: "600", color: "#9ca3af" }}>All</p>
            </div>

            {categories.map((cat) => {
              const catInfo = categoryIcons[cat.name] || { icon: "🛍️", color: "#9333ea" };
              const isRecommended = themeConfig?.categories?.includes(cat.name);
              return (
                <div
                  key={cat._id}
                  onClick={() => navigate(`/products?category=${cat._id}`)}
                  style={{
                    backgroundColor: isRecommended
                      ? "rgba(147,51,234,0.08)"
                      : "#13131f",
                    border: `1px solid ${isRecommended
                      ? "rgba(147,51,234,0.3)"
                      : "rgba(255,255,255,0.06)"}`,
                    borderRadius: "14px", padding: "16px 8px",
                    textAlign: "center", cursor: "pointer",
                    transition: "all 0.25s", position: "relative"
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = `${catInfo.color}50`;
                    e.currentTarget.style.backgroundColor = `${catInfo.color}10`;
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = isRecommended
                      ? "rgba(147,51,234,0.3)"
                      : "rgba(255,255,255,0.06)";
                    e.currentTarget.style.backgroundColor = isRecommended
                      ? "rgba(147,51,234,0.08)"
                      : "#13131f";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {isRecommended && (
                    <span style={{
                      position: "absolute", top: "-5px", right: "-5px",
                      fontSize: "12px"
                    }}>
                      {heroEmoji}
                    </span>
                  )}
                  <div style={{ fontSize: "26px", marginBottom: "7px" }}>
                    {catInfo.icon}
                  </div>
                  <p style={{
                    fontSize: "10px", fontWeight: "600",
                    color: isRecommended ? "#c084fc" : "#9ca3af",
                    lineHeight: "1.2"
                  }}>
                    {cat.name}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── PROMO BANNERS ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
          gap: "14px", marginBottom: "45px"
        }}>
          {[
            {
              bg: "linear-gradient(135deg, #1a0d2e, #2d1b4e)",
              border: "rgba(147,51,234,0.3)",
              icon: "⚡", title: "Flash Sale!",
              desc: "Up to 70% off on Electronics",
              tag: "#c084fc"
            },
            {
              bg: "linear-gradient(135deg, #1a0d18, #2d1025)",
              border: "rgba(236,72,153,0.3)",
              icon: "👗", title: "Fashion Week!",
              desc: "Latest trends at lowest prices",
              tag: "#f472b6"
            },
            {
              bg: "linear-gradient(135deg, #0d1a14, #102a1a)",
              border: "rgba(16,185,129,0.3)",
              icon: "💊", title: "Health First!",
              desc: "Medicines & supplements deals",
              tag: "#34d399"
            },
          ].map((banner, i) => (
            <div key={i}
              onClick={() => navigate("/products")}
              style={{
                background: banner.bg,
                border: `1px solid ${banner.border}`,
                borderRadius: "14px", padding: "22px",
                cursor: "pointer", transition: "all 0.25s",
                position: "relative", overflow: "hidden"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = `0 8px 25px ${banner.border}`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{
                position: "absolute", right: "10px", top: "10px",
                fontSize: "55px", opacity: 0.1
              }}>
                {banner.icon}
              </div>
              <p style={{
                fontSize: "10px", color: banner.tag,
                fontWeight: "700", letterSpacing: "1px",
                marginBottom: "6px"
              }}>
                LIMITED OFFER
              </p>
              <h3 style={{
                fontSize: "18px", fontWeight: "700",
                color: "#f0f0ff", marginBottom: "5px"
              }}>
                {banner.title}
              </h3>
              <p style={{ fontSize: "13px", color: "#9ca3af", marginBottom: "14px" }}>
                {banner.desc}
              </p>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: "5px",
                fontSize: "12px", color: banner.tag,
                fontWeight: "600"
              }}>
                Shop Now <FaArrowRight size={9} />
              </span>
            </div>
          ))}
        </div>

        {/* ── FEATURED PRODUCTS ── */}
        <div style={{ marginBottom: "50px" }}>
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: "22px"
          }}>
            <div>
              <h2 style={{
                fontSize: "20px", fontWeight: "700", color: "#e9d5ff"
              }}>
                ⚡ Featured Products
              </h2>
              <p style={{ color: "#6b7280", fontSize: "13px", marginTop: "4px" }}>
                Handpicked premium items just for you
              </p>
            </div>
            <button
              onClick={() => navigate("/products")}
              style={{
                padding: "9px 20px",
                backgroundColor: "rgba(147,51,234,0.1)",
                border: "1px solid rgba(147,51,234,0.25)",
                borderRadius: "20px", color: "#c084fc",
                fontSize: "13px", fontWeight: "600",
                cursor: "pointer",
                display: "flex", alignItems: "center", gap: "5px"
              }}
            >
              View All <FaArrowRight size={10} />
            </button>
          </div>

          {loading ? <Loader /> : products.length === 0 ? (
            <div style={{
              textAlign: "center", padding: "60px",
              backgroundColor: "#13131f",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.05)"
            }}>
              <div style={{ fontSize: "50px", marginBottom: "12px", opacity: 0.5 }}>📦</div>
              <p style={{ color: "#6b7280" }}>No products yet — add from Admin panel</p>
            </div>
          ) : (
            <div className="grid-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>

        {/* ── FEATURES ── */}
        <div style={{ marginBottom: "50px" }}>
          <h2 style={{
            fontSize: "20px", fontWeight: "700",
            color: "#e9d5ff", marginBottom: "20px",
            textAlign: "center"
          }}>
            Why Choose FlowZE? 💎
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "14px"
          }}>
            {[
              { icon: "🚀", title: "Fast Delivery", desc: "24-48 hours nationwide", color: "rgba(147,51,234,0.6)" },
              { icon: "🔒", title: "Secure Payments", desc: "100% encrypted", color: "rgba(16,185,129,0.6)" },
              { icon: "↩️", title: "Easy Returns", desc: "10-day policy", color: "rgba(245,158,11,0.6)" },
              { icon: "💎", title: "Premium Quality", desc: "Only genuine products", color: "rgba(236,72,153,0.6)" },
            ].map((item, i) => (
              <div key={i} style={{
                backgroundColor: "#13131f",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "14px", padding: "22px",
                textAlign: "center", transition: "all 0.25s"
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = item.color;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontSize: "30px", marginBottom: "10px" }}>{item.icon}</div>
                <h3 style={{ fontSize: "14px", color: "#e9d5ff", marginBottom: "6px", fontWeight: "600" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "12px", color: "#6b7280" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── NEWSLETTER ── */}
        <div style={{
          backgroundColor: "#13131f",
          border: "1px solid rgba(147,51,234,0.2)",
          borderRadius: "16px", padding: "45px 30px",
          textAlign: "center"
        }}>
          <h2 style={{
            fontSize: "22px", fontWeight: "700",
            color: "#e9d5ff", marginBottom: "8px"
          }}>
            🎁 Get Exclusive Deals!
          </h2>
          <p style={{ color: "#9ca3af", fontSize: "14px", marginBottom: "22px" }}>
            Join 200K+ shoppers and never miss a deal
          </p>
          <div style={{
            display: "flex", gap: "10px", justifyContent: "center",
            flexWrap: "wrap", maxWidth: "420px", margin: "0 auto"
          }}>
            <input
              type="email" placeholder="Enter your email..."
              style={{
                flex: 1, minWidth: "180px", padding: "11px 18px",
                backgroundColor: "#0d0d14",
                border: "1px solid rgba(147,51,234,0.2)",
                borderRadius: "25px", fontSize: "13px",
                color: "#f0f0ff", outline: "none"
              }}
              onFocus={e => e.target.style.borderColor = "rgba(147,51,234,0.5)"}
              onBlur={e => e.target.style.borderColor = "rgba(147,51,234,0.2)"}
            />
            <button style={{
              padding: "11px 22px",
              background: "linear-gradient(135deg, #9333ea, #7c3aed)",
              border: "none", borderRadius: "25px",
              color: "white", fontSize: "13px",
              fontWeight: "600", cursor: "pointer",
              boxShadow: "0 4px 15px rgba(147,51,234,0.3)"
            }}>
              Subscribe ⚡
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;