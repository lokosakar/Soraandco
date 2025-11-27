'use client'; 

import React from 'react';
import { CartProvider } from "./context/CartContext"; 
import { AuthProvider } from "./context/AuthContext"; 
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingCartButton from "./components/FloatingCartButton";

export default function ClientLayout({ children }) {
  return (
    <AuthProvider>
      <CartProvider>
        <Navbar />
        <main style={{ minHeight: '100vh', position: 'relative' }}>
          {children}
        </main>
        <FloatingCartButton />
        <Footer />
      </CartProvider>
    </AuthProvider>
  );
}