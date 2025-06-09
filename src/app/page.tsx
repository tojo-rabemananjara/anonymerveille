import React from "react";
import Hero from "../components/Hero";
import FeaturedProducts from "./home/components/FeaturedProducts";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <FeaturedProducts />
    </div>
  );
}
