import React, { createContext, useContext, useState, useEffect } from 'react';

const WishlistContext = createContext({
  wishlist: [],
  toggleWishlist: () => {},
  isInWishlist: () => false
});

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('estatex_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('estatex_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (property) => {
    setWishlist(prev => {
      const exists = prev.find(p => p._id === property._id);
      if (exists) {
        return prev.filter(p => p._id !== property._id);
      }
      return [...prev, property];
    });
  };

  const isInWishlist = (propertyId) => {
    return wishlist.some(p => p._id === propertyId);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
