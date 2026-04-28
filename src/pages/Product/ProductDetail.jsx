import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, addReview } from "../../services/api";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/Loader";
import { FaStar } from "react-icons/fa";
import PriceNegotiator from "../../components/PriceNegotiator";
import SentimentAnalysis from "../../components/SentimentAnalysis";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await getProductById(id);
      setProduct(res.data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const handleAddToCart = async () => {
    if (!user) { navigate("/login"); return; }
    await addItem(product._id, qty);
    alert("Added to cart!");
  };

  const handleBuyNow = async () => {
    if (!user) { navigate("/login"); return; }
    await addItem(product._id, qty);
    navigate("/cart");
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) { navigate("/login"); return; }
    try {
      await addReview(id, { rating, comment });
      alert("Review added!");
      fetchProduct();
      setComment("");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add review");
    }
  };

  if (loading) return <Loader />;
  if (!product) return <div style={{ textAlign: "center", padding: "50px" }}>Product not found</div>;

  return (
    <div className="container" style={{ padding: "20px" }}>
      <div style={{
        backgroundColor: "white", borderRadius: "8px",
        padding: "30px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        display: "flex", gap: "40px", flexWrap: "wrap"
      }}>
        {/* Images */}
        <div style={{ flex: "0 0 350px" }}>
          <div style={{
            height: "350px", backgroundColor: "#f5f5f5",
            borderRadius: "8px", overflow: "hidden",
            display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: "15px"
          }}>
            {product.images && product.images.length > 0 ? (
              <img
                src={`http://localhost:8888${product.images[selectedImage]}`}
                alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            ) : (
              <div style={{ fontSize: "100px" }}>📦</div>
            )}
          </div>
          {/* Thumbnail Images */}
          {product.images && product.images.length > 1 && (
            <div style={{ display: "flex", gap: "10px" }}>
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={`http://localhost:8888${img}`}
                  alt=""
                  onClick={() => setSelectedImage(i)}
                  style={{
                    width: "60px", height: "60px",
                    objectFit: "cover", borderRadius: "4px",
                    cursor: "pointer",
                    border: selectedImage === i ? "2px solid #2874f0" : "1px solid #e0e0e0"
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div style={{ flex: 1, minWidth: "300px" }}>
          <h1 style={{ fontSize: "24px", marginBottom: "10px" }}>{product.name}</h1>
          <p style={{ color: "#878787", fontSize: "14px", marginBottom: "10px" }}>
            Brand: {product.brand || "Generic"}
          </p>

          {/* Rating */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
            <span style={{
              backgroundColor: "#388e3c", color: "white",
              padding: "3px 8px", borderRadius: "3px", fontSize: "14px",
              display: "flex", alignItems: "center", gap: "4px"
            }}>
              {product.ratings?.toFixed(1) || "4.0"} <FaStar size={12} />
            </span>
            <span style={{ fontSize: "14px", color: "#878787" }}>
              {product.numReviews} reviews
            </span>
          </div>

          {/* Price */}
          <div style={{ marginBottom: "20px" }}>
            <span style={{ fontSize: "28px", fontWeight: "bold" }}>
              ₹{product.discountPrice || product.price}
            </span>
            {product.discountPrice > 0 && (
              <>
                <span style={{
                  fontSize: "18px", color: "#878787",
                  textDecoration: "line-through", marginLeft: "10px"
                }}>
                  ₹{product.price}
                </span>
                <span style={{ color: "#388e3c", fontWeight: "bold", marginLeft: "10px" }}>
                  {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% off
                </span>
              </>
            )}
          </div>

          {/* Stock */}
          <p style={{
            color: product.stock > 0 ? "#388e3c" : "#c62828",
            fontWeight: "bold", marginBottom: "20px"
          }}>
            {product.stock > 0 ? `✅ In Stock (${product.stock} left)` : "❌ Out of Stock"}
          </p>

          {/* Description */}
          <p style={{ fontSize: "14px", color: "#212121", marginBottom: "20px", lineHeight: "1.6" }}>
            {product.description}
          </p>

          {/* Quantity */}
          <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "25px" }}>
            <span style={{ fontSize: "14px", fontWeight: "500" }}>Quantity:</span>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                style={{
                  width: "30px", height: "30px", fontSize: "18px",
                  border: "1px solid #e0e0e0", borderRadius: "4px",
                  backgroundColor: "white", cursor: "pointer"
                }}
              >-</button>
              <span style={{ fontSize: "16px", fontWeight: "bold", minWidth: "20px", textAlign: "center" }}>{qty}</span>
              <button
                onClick={() => setQty(Math.min(product.stock, qty + 1))}
                style={{
                  width: "30px", height: "30px", fontSize: "18px",
                  border: "1px solid #e0e0e0", borderRadius: "4px",
                  backgroundColor: "white", cursor: "pointer"
                }}
              >+</button>
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", gap: "15px" }}>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              style={{
                flex: 1, padding: "14px",
                backgroundColor: "#ff9f00", border: "none",
                borderRadius: "4px", color: "white",
                fontSize: "16px", fontWeight: "bold",
                cursor: product.stock === 0 ? "not-allowed" : "pointer"
              }}
            >
              🛒 Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              style={{
                flex: 1, padding: "14px",
                backgroundColor: "#fb641b", border: "none",
                borderRadius: "4px", color: "white",
                fontSize: "16px", fontWeight: "bold",
                cursor: product.stock === 0 ? "not-allowed" : "pointer"
              }}
            >
              ⚡ Buy Now
            </button>
          </div>
        </div>
      </div>
      {/* AI Price Negotiator */}
<PriceNegotiator
  product={product}
  onDealAccepted={(deal) => {
    alert(`🎉 Deal accepted! Adding to cart at ₹${deal.finalPrice}`);
    addItem(product._id, qty);
    navigate("/cart");
  }}
/>

{/* AI Sentiment Analysis */}
<SentimentAnalysis product={product} />

      {/* Reviews Section */}
      <div style={{
        backgroundColor: "white", borderRadius: "8px",
        padding: "30px", marginTop: "20px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ fontSize: "20px", marginBottom: "20px" }}>Customer Reviews</h2>

        {/* Add Review */}
        {user && (
          <form onSubmit={handleReview} style={{
            backgroundColor: "#f5f5f5", padding: "20px",
            borderRadius: "8px", marginBottom: "25px"
          }}>
            <h3 style={{ fontSize: "16px", marginBottom: "15px" }}>Write a Review</h3>
            <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  size={24}
                  onClick={() => setRating(star)}
                  style={{
                    cursor: "pointer",
                    color: star <= rating ? "#ff9f00" : "#e0e0e0"
                  }}
                />
              ))}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              required
              style={{
                width: "100%", padding: "10px",
                border: "1px solid #e0e0e0", borderRadius: "4px",
                fontSize: "14px", minHeight: "80px",
                outline: "none", marginBottom: "10px",
                resize: "vertical"
              }}
            />
            <button type="submit" style={{
              padding: "10px 25px",
              backgroundColor: "#2874f0", color: "white",
              border: "none", borderRadius: "4px",
              fontSize: "14px", cursor: "pointer"
            }}>
              Submit Review
            </button>
          </form>
        )}

        {/* Reviews List */}
        {product.reviews && product.reviews.length > 0 ? (
          product.reviews.map((review, i) => (
            <div key={i} style={{
              borderBottom: "1px solid #e0e0e0",
              paddingBottom: "15px", marginBottom: "15px"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <div style={{
                  width: "35px", height: "35px",
                  borderRadius: "50%", backgroundColor: "#2874f0",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", color: "white",
                  fontSize: "14px", fontWeight: "bold"
                }}>
                  {review.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p style={{ fontSize: "14px", fontWeight: "500" }}>{review.name}</p>
                  <div style={{ display: "flex", gap: "2px" }}>
                    {[1,2,3,4,5].map((s) => (
                      <FaStar key={s} size={12} color={s <= review.rating ? "#ff9f00" : "#e0e0e0"} />
                    ))}
                  </div>
                </div>
              </div>
              <p style={{ fontSize: "14px", color: "#212121" }}>{review.comment}</p>
            </div>
          ))
        ) : (
          <p style={{ color: "#878787", textAlign: "center", padding: "20px" }}>
            No reviews yet. Be the first to review!
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;