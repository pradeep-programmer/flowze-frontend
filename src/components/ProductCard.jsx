import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { FaStar, FaShoppingCart, FaHeart } from "react-icons/fa";

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const { user } = useAuth();
  const { addItem: addToWishlist, removeItem, isInWishlist } = useWishlist();
  const navigate = useNavigate();
  const inWishlist = isInWishlist(product._id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { navigate("/login"); return; }
    await addItem(product._id, 1);
    alert("Added to cart! 🛒");
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { navigate("/login"); return; }
    if (inWishlist) {
      await removeItem(product._id);
    } else {
      await addToWishlist(product._id);
    }
  };

  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <Link to={`/products/${product._id}`} style={{ textDecoration: "none" }}>
      <div style={{
        background: "linear-gradient(135deg, #1a1a2e, #16213e)",
        border: "1px solid #2d2d5e",
        borderRadius: "16px", overflow: "hidden",
        transition: "all 0.3s", cursor: "pointer",
        height: "100%", position: "relative"
      }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "translateY(-5px)";
          e.currentTarget.style.borderColor = "#7c3aed";
          e.currentTarget.style.boxShadow = "0 10px 30px rgba(124,58,237,0.3)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.borderColor = "#2d2d5e";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {/* Discount Badge */}
        {discount > 0 && (
          <div style={{
            position: "absolute", top: "10px", left: "10px",
            background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
            color: "white", padding: "3px 8px",
            borderRadius: "20px", fontSize: "11px",
            fontWeight: "bold", zIndex: 1
          }}>
            {discount}% OFF
          </div>
        )}

        {/* Wishlist Heart */}
        <button
          onClick={handleWishlist}
          style={{
            position: "absolute", top: "10px", right: "10px",
            width: "34px", height: "34px",
            backgroundColor: inWishlist
              ? "rgba(236,72,153,0.25)"
              : "rgba(0,0,0,0.5)",
            border: `2px solid ${inWishlist ? "#ec4899" : "rgba(255,255,255,0.2)"}`,
            borderRadius: "50%", cursor: "pointer",
            display: "flex", alignItems: "center",
            justifyContent: "center", zIndex: 10,
            transition: "all 0.2s"
          }}
        >
          <FaHeart size={14} color={inWishlist ? "#ec4899" : "#a0aec0"} />
        </button>

        {/* Image */}
        <div style={{
          height: "200px",
          background: "linear-gradient(135deg, #1e1e3a, #0f0f23)",
          display: "flex", alignItems: "center",
          justifyContent: "center", overflow: "hidden"
        }}>
          {product.images && product.images.length > 0 ? (
            <img
              src={`http://localhost:8888${product.images[0]}`}
              alt={product.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <div style={{ fontSize: "60px", opacity: 0.5 }}>📦</div>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: "15px" }}>
          <p style={{
            fontSize: "11px", color: "#7c3aed",
            fontWeight: "600", marginBottom: "5px",
            textTransform: "uppercase", letterSpacing: "1px"
          }}>
            {product.brand || "FlowZE"}
          </p>
          <h3 style={{
            fontSize: "14px", color: "white",
            marginBottom: "8px", whiteSpace: "nowrap",
            overflow: "hidden", textOverflow: "ellipsis",
            fontWeight: "600"
          }}>
            {product.name}
          </h3>

          {/* Rating */}
          <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "10px" }}>
            <div style={{ display: "flex", gap: "2px" }}>
              {[1,2,3,4,5].map(s => (
                <FaStar key={s} size={10}
                  color={s <= Math.round(product.ratings || 4) ? "#fbbf24" : "#2d2d5e"}
                />
              ))}
            </div>
            <span style={{ fontSize: "11px", color: "#718096" }}>
              ({product.numReviews || 0})
            </span>
          </div>

          {/* Price */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <span style={{
              fontSize: "18px", fontWeight: "800",
              background: "linear-gradient(135deg, #a78bfa, #ffffff)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>
              ₹{(product.discountPrice || product.price)?.toLocaleString()}
            </span>
            {discount > 0 && (
              <span style={{ fontSize: "12px", color: "#718096", textDecoration: "line-through" }}>
                ₹{product.price?.toLocaleString()}
              </span>
            )}
          </div>

          {/* Cart Button */}
          <button
            onClick={handleAddToCart}
            style={{
              width: "100%", padding: "10px",
              background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
              border: "none", borderRadius: "10px",
              color: "white", fontWeight: "600",
              fontSize: "13px", display: "flex",
              alignItems: "center", justifyContent: "center",
              gap: "6px", transition: "opacity 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            <FaShoppingCart size={12} /> Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;