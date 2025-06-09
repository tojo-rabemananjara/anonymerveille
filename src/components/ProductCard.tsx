import React from "react";
import { motion } from "framer-motion";

export default function ProductCard({
  product,
  index,
}: {
  product: any;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="card group cursor-pointer hover:shadow-xl transition-all duration-300"
    >
      <div className="aspect-w-3 aspect-h-4 mb-4 overflow-hidden rounded-lg">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-64 object-cover rounded-lg"
        />
      </div>
      <div className="space-y-2">
        <p className="text-sm text-light-purple-600 font-inter font-medium">
          {product.category}
        </p>
        <h3 className="text-lg font-playfair font-semibold text-gray-900 group-hover:text-light-purple-600 transition-colors">
          {product.title}
        </h3>
        <p className="text-xl font-inter font-bold text-gray-900">
          ${product.price}
        </p>
        <p className="text-sm text-gray-500 font-inter">
          {product.description}
        </p>
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 btn-primary"
      >
        Add to Cart
      </motion.button>
    </motion.div>
  );
}
