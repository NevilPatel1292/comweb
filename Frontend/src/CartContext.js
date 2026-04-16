import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {

  const getUserCart = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      const savedCart = localStorage.getItem(`cart_${user.email}`);
      return savedCart ? JSON.parse(savedCart) : [];
    }

    return [];
  };

  const [cartItems, setCartItems] = useState(getUserCart);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      localStorage.setItem(`cart_${user.email}`, JSON.stringify(cartItems));
    }

  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems(prev => {

      const existing = prev.find(item => item.id === product.id);

      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const increaseQty = (id) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        totalAmount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};