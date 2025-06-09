"use client";

import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative bg-gradient-sunset min-h-[65vh] flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/logo-anonymerveille-us.png"
            alt="Anonymerveille US Logo"
            className="h-32 mx-auto mb-6"
          />
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto font-inter">
            Discover fashion that celebrates your individuality and empowers
            your confidence
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-8 py-4"
          >
            Shop Collection
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
