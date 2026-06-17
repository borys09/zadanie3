import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);

  function addToCart(product) {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(productId, quantity) {
    setCart((items) =>
      items
        .map((item) => (item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item))
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(productId) {
    setCart((items) => items.filter((item) => item.id !== productId));
  }

  function toggleLikedPost(postId) {
    setLikedPosts((items) =>
      items.includes(postId) ? items.filter((id) => id !== postId) : [...items, postId],
    );
  }

  const value = useMemo(
    () => ({
      cart,
      likedPosts,
      addToCart,
      changeQuantity,
      removeFromCart,
      toggleLikedPost,
    }),
    [cart, likedPosts],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return value;
}
