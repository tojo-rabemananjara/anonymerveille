"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import ProductGrid from "../../../components/ProductGrid";

const FeaturedProducts = () => {
  // Placeholder data - replace with real data from your API/CMS
  const featuredProducts = [
    {
      id: 1,
      name: "Elegant Silk Dress",
      price: "299",
      image: "/api/placeholder/300/400",
      category: "Dresses",
      description: "A luxurious silk dress that drapes beautifully.",
      images: ["/api/placeholder/300/400"],
      title: "Elegant Silk Dress",
    },
    {
      id: 2,
      name: "Classic Blazer",
      price: "199",
      image: "/api/placeholder/300/400",
      category: "Outerwear",
      description: "A timeless blazer with a tailored fit.",
      images: ["/api/placeholder/300/400"],
      title: "Classic Blazer",
    },
    {
      id: 3,
      name: "Designer Handbag",
      price: "399",
      image: "/api/placeholder/300/400",
      category: "Accessories",
      description: "A statement handbag crafted from premium leather.",
      images: ["/api/placeholder/300/400"],
      title: "Designer Handbag",
    },
    {
      id: 4,
      name: "Luxury Scarf",
      price: "89",
      image: "/api/placeholder/300/400",
      category: "Accessories",
      description: "A soft, lightweight scarf with a subtle pattern.",
      images: ["/api/placeholder/300/400"],
      title: "Luxury Scarf",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
            Featured Collection
          </h2>
          <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
            Discover our handpicked selection of timeless pieces that define
            modern elegance
          </p>
        </motion.div>

        <ProductGrid paginatedProducts={featuredProducts} />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link href="/products">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary text-lg px-8 py-3"
            >
              View All Products
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
