import React from "react";

import Link from "next/link";
import { motion } from "framer-motion";

const Header = () => {
  return (
    <div className="bg-gray-900 text-white text-center py-2">
      <p className="text-sm font-inter">Free shipping on orders over $100</p>
    </div>
  );
};

export default Header;
