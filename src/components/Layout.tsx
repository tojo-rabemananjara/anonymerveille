"use client";

import React, { useState, ReactNode } from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ShoppingCart from "./ShoppingCart";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleCartOpen = () => {
    setIsCartOpen(true);
  };

  const handleCartClose = () => {
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Navigation */}
      <Navbar onCartOpen={handleCartOpen} />

      {/* Shopping Cart */}
      <ShoppingCart isOpen={isCartOpen} onClose={handleCartClose} />

      {/* Page Content */}
      {children}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;
