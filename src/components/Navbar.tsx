"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

interface NavbarProps {
  onCartOpen: () => void;
}

const Navbar = ({ onCartOpen }: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Simplified state for demo
  const isLoading = false;
  const isAuthenticated = false;
  const user = null;
  const itemCount = 0;

  const handleAuthAction = () => {
    console.log("Auth action clicked");
  };

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Contact", href: "/contact" },
    { name: "About", href: "/about" },
  ];

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    function handle(e: MouseEvent) {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [isMobileMenuOpen]);

  // Overlay logo for mobile menu open
  const showMobileCenterLogo = isMobileMenuOpen;

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-22 relative">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 flex justify-center md:justify-start"
          >
            {/* Left logo for desktop only */}
            <Link href="/" className="hidden md:flex items-center space-x-6">
              <img
                src="/logo-eye.png"
                alt="Anonymerveille Eye Logo"
                className="w-10 h-10 rounded-full object-cover transition-all duration-200"
              />
            </Link>
            {/* Off-center logo for mobile only */}
            <Link
              href="/"
              className="block md:hidden absolute left-1/4 top-1/2 -translate-y-1/2"
            >
              <img
                src="/logo-eye.png"
                alt="Anonymerveille Eye Logo"
                className="w-14 h-14 rounded-full object-cover transition-all duration-200"
              />
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={item.href}
                  className={
                    `px-3 py-2 text-sm font-inter font-medium transition-colors duration-200 border-b-2 ` +
                    (pathname === item.href
                      ? "text-light-purple-600 font-bold border-light-purple-600 bg-light-purple-50"
                      : "text-gray-700 hover:text-light-purple-600 border-transparent hover:border-light-purple-600")
                  }
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Cart Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCartOpen}
              className="relative p-2 text-gray-700 hover:text-light-purple-600 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-light-purple-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
                >
                  {itemCount}
                </motion.span>
              )}
            </motion.button>

            {/* User Icon */}
            <button className="p-2 text-gray-700 hover:text-light-purple-600 transition-colors">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </button>

            {/* Auth Section - Hidden on mobile, shown in menu */}
            {isLoading ? (
              <div className="hidden sm:flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-light-purple-600"></div>
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-3">
                {isAuthenticated && user && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center space-x-2"
                  >
                    <span className="text-sm text-gray-700 font-inter">
                      Welcome!
                    </span>
                  </motion.div>
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAuthAction}
                  className={`px-4 py-2 rounded-lg text-sm font-inter font-medium transition-all duration-200 ${
                    isAuthenticated
                      ? "bg-red-500 hover:bg-red-600 text-white"
                      : "bg-light-purple-500 hover:bg-light-purple-600 text-white"
                  }`}
                >
                  {isAuthenticated ? "Sign Out" : "Sign In"}
                </motion.button>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onMouseDown={(e) => {
                e.stopPropagation();
                setIsMobileMenuOpen((v) => !v);
              }}
              className="md:hidden p-2 text-gray-700 hover:text-light-purple-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence initial={false}>
          {isMobileMenuOpen && (
            <motion.div
              key="mobile-menu"
              ref={mobileMenuRef}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{
                type: "spring",
                stiffness: 350,
                damping: 30,
                duration: 0.18,
              }}
              className="md:hidden border-t border-gray-200 py-4"
            >
              <div className="space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={
                      `block px-3 py-2 rounded-md transition-colors font-inter ` +
                      (pathname === item.href
                        ? "text-light-purple-600 font-bold bg-light-purple-100 border-l-4 border-light-purple-600"
                        : "text-gray-700 hover:text-light-purple-600 hover:bg-light-purple-50")
                    }
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}

                {/* Mobile Auth */}
                <div className="pt-4 border-t border-gray-200">
                  <button
                    onClick={handleAuthAction}
                    className={`w-full text-left px-3 py-2 rounded-md font-inter font-medium transition-colors ${
                      isAuthenticated
                        ? "text-red-600 hover:bg-red-50"
                        : "text-light-purple-600 hover:bg-light-purple-50"
                    }`}
                  >
                    {isAuthenticated ? "Sign Out" : "Sign In"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
