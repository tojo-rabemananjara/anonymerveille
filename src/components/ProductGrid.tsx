import React from "react";
import ProductCard from "./ProductCard";

export default function ProductGrid({
  paginatedProducts,
}: {
  paginatedProducts: any[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {paginatedProducts.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
