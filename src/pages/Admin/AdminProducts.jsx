import { useState, useEffect } from "react";
import { getProducts, deleteProduct, getCategories, createProduct, updateProduct } from "../../services/api";
import Loader from "../../components/Loader";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState({
    name: "", description: "", price: "",
    stock: "", brand: "", category: "", discountPrice: ""
  });
  const [images, setImages] = useState([]);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    const [prodRes, catRes] = await Promise.all([
      getProducts({ limit: 100 }), getCategories()
    ]);
    setProducts(prodRes.data.products);
    setCategories(catRes.data.categories);
    setLoading(false);
  };

  const handleEdit = (product) => {
    setEditProduct(product);
    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      stock: product.stock || "",
      brand: product.brand || "",
      category: product.category?._id || "",
      discountPrice: product.discountPrice || ""
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(form).forEach(key => { if (form[key]) formData.append(key, form[key]); });
    images.forEach(img => formData.append("images", img));
    try {
      if (editProduct) {
        await updateProduct(editProduct._id, formData);
        alert("✅ Product updated!");
      } else {
        await createProduct(formData);
        alert("✅ Product created!");
      }
      setShowForm(false);
      setEditProduct(null);
      setForm({ name: "", description: "", price: "", stock: "", brand: "", category: "", discountPrice: "" });
      setImages([]);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await deleteProduct(id);
    fetchData();
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditProduct(null);
    setForm({ name: "", description: "", price: "", stock: "", brand: "", category: "", discountPrice: "" });
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px",
    backgroundColor: "#0f0f1a",
    border: "1px solid #2d2d5e",
    borderRadius: "10px", fontSize: "14px",
    color: "white", outline: "none",
    boxSizing: "border-box"
  };

  if (loading) return <Loader />;

  return (
    <div style={{ backgroundColor: "#0f0f0f", minHeight: "100vh" }}>
      <div className="container" style={{ padding: "25px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px" }}>
          <h1 style={{
            fontSize: "24px", fontWeight: "800",
            background: "linear-gradient(135deg, #a78bfa, #ffffff)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            📦 Products ({products.length})
          </h1>
          <button
            onClick={() => { setEditProduct(null); setShowForm(!showForm); }}
            style={{
              padding: "10px 22px",
              background: showForm ? "transparent" : "linear-gradient(135deg, #7c3aed, #5b21b6)",
              border: showForm ? "1px solid #7c3aed" : "none",
              borderRadius: "12px", color: showForm ? "#a78bfa" : "white",
              fontSize: "14px", fontWeight: "700", cursor: "pointer"
            }}
          >
            {showForm ? "✕ Cancel" : "+ Add Product"}
          </button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div style={{
            background: "linear-gradient(135deg, #1a1a2e, #16213e)",
            border: `1px solid ${editProduct ? "#10b981" : "#7c3aed"}`,
            borderRadius: "20px", padding: "30px",
            marginBottom: "25px"
          }}>
            <h2 style={{
              color: editProduct ? "#10b981" : "#a78bfa",
              fontSize: "18px", fontWeight: "700", marginBottom: "20px"
            }}>
              {editProduct ? "✏️ Edit Product" : "✨ Add New Product"}
            </h2>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                {[
                  { key: "name", label: "Product Name", required: true },
                  { key: "brand", label: "Brand" },
                  { key: "price", label: "Price (₹)", type: "number", required: true },
                  { key: "discountPrice", label: "Discount Price (₹)", type: "number" },
                  { key: "stock", label: "Stock", type: "number", required: true },
                ].map(({ key, label, type = "text", required }) => (
                  <div key={key}>
                    <label style={{ color: "#a0aec0", fontSize: "12px", display: "block", marginBottom: "6px", fontWeight: "600" }}>
                      {label}
                    </label>
                    <input
                      type={type} value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      required={required} style={inputStyle}
                      onFocus={e => e.target.style.borderColor = "#7c3aed"}
                      onBlur={e => e.target.style.borderColor = "#2d2d5e"}
                    />
                  </div>
                ))}

                <div>
                  <label style={{ color: "#a0aec0", fontSize: "12px", display: "block", marginBottom: "6px", fontWeight: "600" }}>
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    required
                    style={{ ...inputStyle, appearance: "none" }}
                    onFocus={e => e.target.style.borderColor = "#7c3aed"}
                    onBlur={e => e.target.style.borderColor = "#2d2d5e"}
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ marginTop: "15px" }}>
                <label style={{ color: "#a0aec0", fontSize: "12px", display: "block", marginBottom: "6px", fontWeight: "600" }}>
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  style={{ ...inputStyle, minHeight: "80px", resize: "vertical" }}
                  onFocus={e => e.target.style.borderColor = "#7c3aed"}
                  onBlur={e => e.target.style.borderColor = "#2d2d5e"}
                />
              </div>

              <div style={{ marginTop: "15px" }}>
                <label style={{ color: "#a0aec0", fontSize: "12px", display: "block", marginBottom: "6px", fontWeight: "600" }}>
                  {editProduct ? "New Images (leave empty to keep old)" : "Product Images (max 5)"}
                </label>
                <input
                  type="file" multiple accept="image/*"
                  onChange={(e) => setImages(Array.from(e.target.files))}
                  style={{ color: "#a0aec0", fontSize: "13px" }}
                />
              </div>

              <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
                <button type="submit" style={{
                  padding: "12px 30px",
                  background: editProduct
                    ? "linear-gradient(135deg, #10b981, #059669)"
                    : "linear-gradient(135deg, #7c3aed, #5b21b6)",
                  border: "none", borderRadius: "12px",
                  color: "white", fontSize: "15px",
                  fontWeight: "700", cursor: "pointer"
                }}>
                  {editProduct ? "✅ Update Product" : "✅ Create Product"}
                </button>
                <button type="button" onClick={handleCancel} style={{
                  padding: "12px 25px",
                  background: "transparent",
                  border: "1px solid #2d2d5e",
                  borderRadius: "12px", color: "#718096",
                  fontSize: "14px", cursor: "pointer"
                }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Products Table */}
        <div style={{
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: "1px solid #2d2d5e",
          borderRadius: "16px", overflow: "hidden"
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #2d2d5e" }}>
                {["Image", "Name", "Category", "Price", "Stock", "Actions"].map(h => (
                  <th key={h} style={{
                    padding: "14px 16px", textAlign: "left",
                    fontSize: "11px", color: "#718096",
                    fontWeight: "700", letterSpacing: "1px",
                    backgroundColor: "#0f0f1a"
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} style={{ borderBottom: "1px solid #2d2d5e" }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(124,58,237,0.05)"}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
                >
                  <td style={{ padding: "12px 16px" }}>
                    {product.images?.[0] ? (
                      <img
                        src={`http://localhost:8888${product.images[0]}`}
                        alt={product.name}
                        style={{ width: "45px", height: "45px", objectFit: "cover", borderRadius: "8px" }}
                      />
                    ) : <span style={{ fontSize: "28px" }}>📦</span>}
                  </td>
                  <td style={{ padding: "12px 16px", color: "white", fontSize: "14px", fontWeight: "600" }}>
                    {product.name}
                    <p style={{ color: "#718096", fontSize: "11px", marginTop: "2px" }}>{product.brand}</p>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{
                      backgroundColor: "rgba(124,58,237,0.15)",
                      border: "1px solid rgba(124,58,237,0.3)",
                      color: "#a78bfa", padding: "3px 10px",
                      borderRadius: "20px", fontSize: "12px"
                    }}>
                      {product.category?.name || "-"}
                    </span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{
                      fontSize: "14px", fontWeight: "700",
                      background: "linear-gradient(135deg, #a78bfa, #ffffff)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                    }}>
                      ₹{product.price?.toLocaleString()}
                    </span>
                    {product.discountPrice > 0 && (
                      <p style={{ color: "#10b981", fontSize: "11px" }}>
                        ₹{product.discountPrice?.toLocaleString()} offer
                      </p>
                    )}
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{
                      color: product.stock > 10 ? "#10b981" : product.stock > 0 ? "#f59e0b" : "#ef4444",
                      fontSize: "14px", fontWeight: "600"
                    }}>
                      {product.stock > 0 ? `${product.stock} left` : "Out of Stock"}
                    </span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        onClick={() => handleEdit(product)}
                        style={{
                          padding: "6px 14px",
                          backgroundColor: "rgba(16,185,129,0.1)",
                          border: "1px solid rgba(16,185,129,0.3)",
                          borderRadius: "8px", color: "#10b981",
                          cursor: "pointer", fontSize: "12px", fontWeight: "600"
                        }}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        style={{
                          padding: "6px 14px",
                          backgroundColor: "rgba(239,68,68,0.1)",
                          border: "1px solid rgba(239,68,68,0.3)",
                          borderRadius: "8px", color: "#fc8181",
                          cursor: "pointer", fontSize: "12px", fontWeight: "600"
                        }}
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;