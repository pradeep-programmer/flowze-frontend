import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8888/api",
});

// Automatically add token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);
export const getProfile = () => API.get("/auth/profile");

// Products
export const getProducts = (params) => API.get("/products", { params });
export const getProductById = (id) => API.get(`/products/${id}`);
export const createProduct = (data) => API.post("/products", data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const addReview = (id, data) => API.post(`/products/${id}/review`, data);

// Categories
export const getCategories = () => API.get("/categories");
export const createCategory = (data) => API.post("/categories", data);
export const updateCategory = (id, data) => API.put(`/categories/${id}`, data);
export const deleteCategory = (id) => API.delete(`/categories/${id}`);

// Cart
export const getCart = () => API.get("/cart");
export const addToCart = (data) => API.post("/cart/add", data);
export const removeFromCart = (productId) => API.delete(`/cart/remove/${productId}`);
export const clearCart = () => API.delete("/cart/clear");

// Orders
export const placeOrder = (data) => API.post("/orders", data);
export const getMyOrders = () => API.get("/orders/my");
export const getOrderById = (id) => API.get(`/orders/${id}`);
export const getAllOrders = () => API.get("/orders/all");
export const updateOrderStatus = (id, data) => API.put(`/orders/${id}/status`, data);
export const cancelOrder = (id) => API.put(`/orders/${id}/cancel`);
export const returnOrder = (id) => API.put(`/orders/${id}/return`);

// Wishlist
export const getWishlist = () => API.get("/wishlist");
export const addToWishlist = (productId) => API.post("/wishlist/add", { productId });
export const removeFromWishlist = (productId) => API.delete(`/wishlist/remove/${productId}`);
export const checkWishlist = (productId) => API.get(`/wishlist/check/${productId}`);

// AI Features
export const negotiatePrice = (productId, userMessage) =>
  API.post("/ai/negotiate", { productId, userMessage });
export const getSentimentAnalysis = (productName, brand) =>
  API.post("/ai/sentiment", { productName, brand });
export const chatWithAI = (message, conversationHistory) =>
  API.post("/ai/chat", { message, conversationHistory });
// Weather
export const getWeather = (city) => API.get(`/ai/weather/${city}`);