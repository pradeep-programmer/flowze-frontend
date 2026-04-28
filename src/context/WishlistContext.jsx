import { createContext, useContext, useState, useEffect } from "react";
import {
  getWishlist, addToWishlist,
  removeFromWishlist
} from "../services/api";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchWishlist();
    else setWishlist([]);
  }, [user]);

  const fetchWishlist = async () => {
    try {
      const res = await getWishlist();
      setWishlist(res.data.products || []);
    } catch (err) {
      console.log(err);
    }
  };

  const addItem = async (productId) => {
    try {
      await addToWishlist(productId);
      fetchWishlist();
      return true;
    } catch (err) {
      if (err.response?.data?.message === "Already in wishlist") {
        return false;
      }
    }
  };

  const removeItem = async (productId) => {
    try {
      await removeFromWishlist(productId);
      fetchWishlist();
    } catch (err) {
      console.log(err);
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some(p => p._id === productId);
  };

  return (
    <WishlistContext.Provider value={{
      wishlist, addItem, removeItem,
      isInWishlist, fetchWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);