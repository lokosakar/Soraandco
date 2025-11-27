'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const { user } = useAuth();

  // Load cart dari DB saat login
  useEffect(() => {
    if (user && user.email) {
      fetch(`/api/cart?email=${user.email}`)
        .then(res => res.json())
        .then(data => {
            if(Array.isArray(data)) {
                setItems(data);
            }
        })
        .catch(err => console.error("Gagal load cart:", err));
    }
  }, [user]); 

  // Simpan ke DB
  const syncToDB = (newCart) => {
    if (user && user.email) {
      fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user.email, cart: newCart })
      });
    }
  };

  // ADD TO CART
  const addToCart = (product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      let newCart;
      
      if (existing) {
        newCart = prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        newCart = [...prev, { ...product, qty: 1 }];
      }
      
      syncToDB(newCart);
      return newCart;
    });
  };

  // REMOVE FROM CART
  const removeFromCart = (id) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      let newCart;
      
      if (existing && existing.qty > 1) {
        // Kurangi quantity
        newCart = prev.map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        );
      } else {
        // Hapus item
        newCart = prev.filter((item) => item.id !== id);
      }
      
      syncToDB(newCart);
      return newCart;
    });
  };

  // UPDATE QUANTITY
  const updateQuantity = (id, amount) => {
    setItems((prev) => {
      const newCart = prev.map((item) => {
        if (item.id === id) {
          return { ...item, qty: Math.max(1, item.qty + amount) };
        }
        return item;
      });
      syncToDB(newCart);
      return newCart;
    });
  };

  // CLEAR CART
  const clearCart = () => {
    setItems([]);
    syncToDB([]);
  };

  // HITUNG TOTAL
  const totalPrice = items.reduce((sum, item) => sum + (item.price || 0) * (item.qty || 0), 0);
  const totalItems = items.reduce((sum, item) => sum + (item.qty || 0), 0);

  return (
    <CartContext.Provider value={{ 
      items, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      totalPrice,
      totalItems 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);