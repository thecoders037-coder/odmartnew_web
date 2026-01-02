/* src/context/CartContext.js */
'use client';
import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  // Load cart from localStorage if available
  const [cart, setCart] = useState([]);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    // Check if window exists (client-side)
    const savedCart = localStorage.getItem('odmartCart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('odmartCart', JSON.stringify(cart));
  }, [cart]);

  // Add Item Function
  const addToCart = (product, quantity = 1, color, size) => {
    setCart((prevCart) => {
      // Check if item already exists with same ID, Color, and Size
      const existingItem = prevCart.find(
        (item) => item.id === product.id && item.color === color && item.size === size
      );

      if (existingItem) {
        // If exists, just increase quantity
        return prevCart.map((item) =>
          item.id === product.id && item.color === color && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // If new, add to array
        return [...prevCart, { ...product, quantity, color, size }];
      }
    });
    alert("Item added to cart!"); // Simple feedback
  };

  // Remove Item Function
  const removeFromCart = (id, color, size) => {
    setCart((prevCart) => 
      prevCart.filter((item) => !(item.id === id && item.color === color && item.size === size))
    );
  };

  // Update Quantity Function
  const updateQuantity = (id, color, size, amount) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id && item.color === color && item.size === size) {
          return { ...item, quantity: Math.max(1, item.quantity + amount) };
        }
        return item;
      })
    );
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}