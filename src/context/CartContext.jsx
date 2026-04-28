import { createContext, useContext, useState, useEffect } from "react";
import { getCart, addToCart, removeFromCart, clearCart } from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchCart();
    else setCart({ items: [], totalPrice: 0 });
  }, [user]);

  const fetchCart = async () => {
    try {
      const res = await getCart();
      setCart(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addItem = async (productId, quantity = 1) => {
    await addToCart({ productId, quantity });
    fetchCart();
  };

  const removeItem = async (productId) => {
    await removeFromCart(productId);
    fetchCart();
  };

  const emptyCart = async () => {
    await clearCart();
    setCart({ items: [], totalPrice: 0 });
  };

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, emptyCart, fetchCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);