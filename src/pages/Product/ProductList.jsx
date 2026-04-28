import { useState, useEffect } from "react";
import { getProducts, getCategories } from "../../services/api";
import ProductCard from "../../components/ProductCard";
import Loader from "../../components/Loader";
import { useSearchParams } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const categoryFilter = searchParams.get("category") || "";
  const [filters, setFilters] = useState({
    minPrice: "", maxPrice: "", sort: "", category: categoryFilter,
  });

  useEffect(() => { fetchCategories(); }, []);
  useEffect(() => { fetchProducts(); }, [page, search, filters]);

  const fetchCategories = async () => {
    const res = await getCategories();
    setCategories(res.data.categories);
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {
        page, limit: 12,
        ...(search && { search }),
        ...(filters.category && { category: filters.category }),
        ...(filters.minPrice && { minPrice: filters.minPrice }),
        ...(filters.maxPrice && { maxPrice: filters.maxPrice }),
        ...(filters.sort && { sort: filters.sort }),
      };
      const res = await getProducts(params);
      setProducts(res.data.products);
      setTotal(res.data.total);
    } catch (err) { console.log(err); }
    setLoading(false);
  };

  const inputStyle = {
    width: "100%", padding: "10px 12px",
    backgroundColor: "#0f0f1a",
    border: "1px solid #2d2d5e",
    borderRadius: "10px", fontSize: "13px",
    color: "white", outline: "none",
    boxSizing: "border-box"
  };

  return (
    <div style={{ backgroundColor: "#0f0f0f", minHeight: "100vh" }}>
      <div className="container" style={{ padding: "25px 20px", display: "flex", gap: "25px" }}>

        {/* Filters Sidebar */}
        <div style={{
          width: "240px", flexShrink: 0,
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: "1px solid #2d2d5e",
          borderRadius: "16px", padding: "20px",
          height: "fit-content"
        }}>
          <h3 style={{
            fontSize: "16px", fontWeight: "700",
            color: "#a78bfa", marginBottom: "20px",
            paddingBottom: "12px",
            borderBottom: "1px solid #2d2d5e"
          }}>
            ⚙️ Filters
          </h3>

          {/* Categories */}
          <div style={{ marginBottom: "25px" }}>
            <h4 style={{ fontSize: "11px", color: "#718096", marginBottom: "12px", letterSpacing: "1px", fontWeight: "700" }}>
              CATEGORY
            </h4>
            <div
              onClick={() => setFilters({ ...filters, category: "" })}
              style={{
                padding: "8px 12px", cursor: "pointer",
                fontSize: "13px", borderRadius: "8px",
                marginBottom: "4px",
                backgroundColor: filters.category === "" ? "rgba(124,58,237,0.2)" : "transparent",
                color: filters.category === "" ? "#a78bfa" : "#a0aec0",
                border: filters.category === "" ? "1px solid rgba(124,58,237,0.3)" : "1px solid transparent",
                transition: "all 0.2s"
              }}
            >
              All Categories
            </div>
            {categories.map((cat) => (
              <div
                key={cat._id}
                onClick={() => setFilters({ ...filters, category: cat._id })}
                style={{
                  padding: "8px 12px", cursor: "pointer",
                  fontSize: "13px", borderRadius: "8px", marginBottom: "4px",
                  backgroundColor: filters.category === cat._id ? "rgba(124,58,237,0.2)" : "transparent",
                  color: filters.category === cat._id ? "#a78bfa" : "#a0aec0",
                  border: filters.category === cat._id ? "1px solid rgba(124,58,237,0.3)" : "1px solid transparent",
                  transition: "all 0.2s"
                }}
              >
                {cat.name}
              </div>
            ))}
          </div>

          {/* Price Range */}
          <div style={{ marginBottom: "25px" }}>
            <h4 style={{ fontSize: "11px", color: "#718096", marginBottom: "12px", letterSpacing: "1px", fontWeight: "700" }}>
              PRICE RANGE
            </h4>
            <input
              type="number" placeholder="Min Price"
              value={filters.minPrice}
              onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              style={{ ...inputStyle, marginBottom: "8px" }}
              onFocus={e => e.target.style.borderColor = "#7c3aed"}
              onBlur={e => e.target.style.borderColor = "#2d2d5e"}
            />
            <input
              type="number" placeholder="Max Price"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#7c3aed"}
              onBlur={e => e.target.style.borderColor = "#2d2d5e"}
            />
          </div>

          {/* Sort */}
          <div style={{ marginBottom: "25px" }}>
            <h4 style={{ fontSize: "11px", color: "#718096", marginBottom: "12px", letterSpacing: "1px", fontWeight: "700" }}>
              SORT BY
            </h4>
            {[
              { label: "Newest First", value: "" },
              { label: "Price: Low to High", value: "price_asc" },
              { label: "Price: High to Low", value: "price_desc" },
              { label: "Top Rated", value: "rating" },
            ].map((option) => (
              <div
                key={option.value}
                onClick={() => setFilters({ ...filters, sort: option.value })}
                style={{
                  padding: "8px 12px", cursor: "pointer",
                  fontSize: "13px", borderRadius: "8px", marginBottom: "4px",
                  backgroundColor: filters.sort === option.value ? "rgba(124,58,237,0.2)" : "transparent",
                  color: filters.sort === option.value ? "#a78bfa" : "#a0aec0",
                  border: filters.sort === option.value ? "1px solid rgba(124,58,237,0.3)" : "1px solid transparent",
                  transition: "all 0.2s"
                }}
              >
                {option.label}
              </div>
            ))}
          </div>

          <button
            onClick={() => setFilters({ minPrice: "", maxPrice: "", sort: "", category: "" })}
            style={{
              width: "100%", padding: "10px",
              background: "transparent",
              border: "1px solid #7c3aed",
              borderRadius: "10px", color: "#a78bfa",
              fontSize: "13px", cursor: "pointer",
              fontWeight: "600", transition: "all 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(124,58,237,0.1)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            Clear Filters
          </button>
        </div>

        {/* Products */}
        <div style={{ flex: 1 }}>
          <div style={{
            background: "linear-gradient(135deg, #1a1a2e, #16213e)",
            border: "1px solid #2d2d5e",
            borderRadius: "12px", padding: "15px 20px",
            marginBottom: "20px",
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <h2 style={{ fontSize: "16px", color: "white", fontWeight: "700" }}>
              {search ? `Results for "${search}"` : "All Products"}
              <span style={{ color: "#718096", fontWeight: "400", marginLeft: "8px", fontSize: "14px" }}>
                ({total} items)
              </span>
            </h2>
          </div>

          {loading ? <Loader /> : products.length === 0 ? (
            <div style={{
              textAlign: "center", padding: "60px",
              background: "linear-gradient(135deg, #1a1a2e, #16213e)",
              borderRadius: "16px", border: "1px solid #2d2d5e"
            }}>
              <div style={{ fontSize: "60px", marginBottom: "15px" }}>🔍</div>
              <h3 style={{ color: "white", marginBottom: "8px" }}>No products found</h3>
              <p style={{ color: "#718096" }}>Try different filters</p>
            </div>
          ) : (
            <>
              <div className="grid-3">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {Math.ceil(total / 12) > 1 && (
                <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "30px" }}>
                  {Array.from({ length: Math.ceil(total / 12) }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      style={{
                        padding: "8px 14px",
                        background: page === p ? "linear-gradient(135deg, #7c3aed, #5b21b6)" : "#1a1a2e",
                        color: page === p ? "white" : "#a0aec0",
                        border: `1px solid ${page === p ? "#7c3aed" : "#2d2d5e"}`,
                        borderRadius: "8px", cursor: "pointer", fontSize: "14px"
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;