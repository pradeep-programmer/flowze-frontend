import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { FaHeart, FaShoppingCart, FaTrash } from "react-icons/fa";

const Wishlist = () => {
  const { wishlist, removeItem } = useWishlist();
  const { user } = useAuth();
  const { addItem } = useCart();
  const navigate = useNavigate();

  if (!user) { navigate("/login"); return null; }

  const handleMoveToCart = async (productId) => {
    await addItem(productId, 1);
    await removeItem(productId);
    alert("Moved to cart! 🛒");
  };

  return (
    <div style={{ backgroundColor: "#0f0f0f", minHeight: "100vh" }}>
      <div className="container" style={{ padding: "25px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "25px" }}>
          <FaHeart color="#ec4899" size={24} />
          <h1 style={{
            fontSize: "24px", fontWeight: "800",
            background: "linear-gradient(135deg, #ec4899, #ffffff)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            My Wishlist ({wishlist.length})
          </h1>
        </div>

        {wishlist.length === 0 ? (
          <div style={{
            textAlign: "center", padding: "80px",
            background: "linear-gradient(135deg, #1a1a2e, #16213e)",
            borderRadius: "20px", border: "1px solid #2d2d5e"
          }}>
            <FaHeart size={60} color="#2d2d5e" style={{ marginBottom: "20px" }} />
            <h2 style={{ color: "white", marginBottom: "10px" }}>
              Your wishlist is empty!
            </h2>
            <p style={{ color: "#718096", marginBottom: "25px" }}>
              Save your favourite products here
            </p>
            <button
              onClick={() => navigate("/products")}
              style={{
                padding: "12px 30px",
                background: "linear-gradient(135deg, #ec4899, #be185d)",
                border: "none", borderRadius: "25px",
                color: "white", fontSize: "15px",
                fontWeight: "700", cursor: "pointer"
              }}
            >
              Explore Products
            </button>
          </div>
        ) : (
          <div className="grid-4">
            {wishlist.map((product) => (
              <div key={product._id} style={{
                background: "linear-gradient(135deg, #1a1a2e, #16213e)",
                border: "1px solid #2d2d5e",
                borderRadius: "16px", overflow: "hidden",
                transition: "all 0.3s"
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "#ec4899";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(236,72,153,0.2)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "#2d2d5e";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Image */}
                <div
                  onClick={() => navigate(`/products/${product._id}`)}
                  style={{
                    height: "200px",
                    background: "#0f0f1a",
                    display: "flex", alignItems: "center",
                    justifyContent: "center", cursor: "pointer",
                    overflow: "hidden"
                  }}
                >
                  {product.images?.[0] ? (
                    <img
                      src={`http://localhost:8888${product.images[0]}`}
                      alt={product.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    <span style={{ fontSize: "60px", opacity: 0.5 }}>📦</span>
                  )}
                </div>

                {/* Info */}
                <div style={{ padding: "15px" }}>
                  <p style={{ fontSize: "11px", color: "#ec4899", fontWeight: "700", marginBottom: "4px", textTransform: "uppercase" }}>
                    {product.brand}
                  </p>
                  <h3 style={{
                    color: "white", fontSize: "14px",
                    fontWeight: "600", marginBottom: "8px",
                    whiteSpace: "nowrap", overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}>
                    {product.name}
                  </h3>
                  <p style={{
                    fontSize: "18px", fontWeight: "800",
                    background: "linear-gradient(135deg, #a78bfa, #ffffff)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    marginBottom: "12px"
                  }}>
                    ₹{(product.discountPrice || product.price)?.toLocaleString()}
                  </p>

                  {/* Buttons */}
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={() => handleMoveToCart(product._id)}
                      style={{
                        flex: 1, padding: "9px",
                        background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
                        border: "none", borderRadius: "10px",
                        color: "white", fontSize: "12px",
                        fontWeight: "700", cursor: "pointer",
                        display: "flex", alignItems: "center",
                        justifyContent: "center", gap: "5px"
                      }}
                    >
                      <FaShoppingCart size={11} /> Add to Cart
                    </button>
                    <button
                      onClick={() => removeItem(product._id)}
                      style={{
                        width: "36px", height: "36px",
                        backgroundColor: "rgba(239,68,68,0.1)",
                        border: "1px solid rgba(239,68,68,0.3)",
                        borderRadius: "10px", color: "#fc8181",
                        cursor: "pointer", display: "flex",
                        alignItems: "center", justifyContent: "center"
                      }}
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;