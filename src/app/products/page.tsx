"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import SortDropdown from "./components/SortDropdown";
import FilterModal from "./components/FilterModal";
import ProductGrid from "../../components/ProductGrid";
import PaginationControls from "./components/PaginationControls";

const sampleProducts = [
  {
    id: "1",
    title: "Elegant Silk Dress",
    description:
      "A luxurious silk dress that drapes beautifully and feels soft against the skin. Perfect for special occasions.",
    price: 299,
    compareAtPrice: 349,
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Dresses",
    brand: "Anonymerveille",
    tags: ["silk", "elegant", "dress"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Champagne", "Black"],
    materials: ["Silk"],
    careInstructions: ["Dry clean only"],
    isActive: true,
    isBestseller: true,
    isNewArrival: false,
    isSale: true,
    seoTitle: "Elegant Silk Dress - Anonymerveille",
    seoDescription:
      "Shop the Elegant Silk Dress at Anonymerveille. Timeless, luxurious, and perfect for special occasions.",
    slug: "elegant-silk-dress",
    createdAt: "2024-05-01T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "2",
    title: "Classic Blazer",
    description:
      "A timeless blazer with a tailored fit, ideal for both work and evening outings.",
    price: 199,
    compareAtPrice: 229,
    images: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Outerwear",
    brand: "Anonymerveille",
    tags: ["blazer", "classic", "outerwear"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "Gray"],
    materials: ["Wool", "Polyester"],
    careInstructions: ["Dry clean only"],
    isActive: true,
    isBestseller: false,
    isNewArrival: true,
    isSale: false,
    seoTitle: "Classic Blazer - Anonymerveille",
    seoDescription:
      "Shop the Classic Blazer at Anonymerveille. A wardrobe staple for every season.",
    slug: "classic-blazer",
    createdAt: "2024-04-15T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "3",
    title: "Designer Handbag",
    description:
      "A statement handbag crafted from premium leather, featuring gold hardware and a spacious interior.",
    price: 399,
    compareAtPrice: 449,
    images: [
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Accessories",
    brand: "Anonymerveille",
    tags: ["handbag", "leather", "accessory"],
    sizes: [],
    colors: ["Black", "Burgundy"],
    materials: ["Leather"],
    careInstructions: ["Wipe with damp cloth"],
    isActive: true,
    isBestseller: true,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Designer Handbag - Anonymerveille",
    seoDescription:
      "Shop the Designer Handbag at Anonymerveille. Premium leather, gold hardware, and timeless style.",
    slug: "designer-handbag",
    createdAt: "2024-03-20T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "4",
    title: "Luxury Scarf",
    description:
      "A soft, lightweight scarf with a subtle pattern, perfect for layering year-round.",
    price: 89,
    compareAtPrice: 109,
    images: [
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Accessories",
    brand: "Anonymerveille",
    tags: ["scarf", "luxury", "accessory"],
    sizes: [],
    colors: ["Ivory", "Lavender"],
    materials: ["Cashmere", "Silk"],
    careInstructions: ["Hand wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: true,
    isSale: true,
    seoTitle: "Luxury Scarf - Anonymerveille",
    seoDescription:
      "Shop the Luxury Scarf at Anonymerveille. Lightweight, soft, and perfect for layering.",
    slug: "luxury-scarf",
    createdAt: "2024-05-05T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "5",
    title: "Chic Wide-Leg Pants",
    description:
      "High-waisted, wide-leg pants that elongate the silhouette and offer all-day comfort.",
    price: 149,
    compareAtPrice: 179,
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Pants",
    brand: "Anonymerveille",
    tags: ["pants", "wide-leg", "chic"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Beige"],
    materials: ["Cotton", "Elastane"],
    careInstructions: ["Machine wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: true,
    isSale: false,
    seoTitle: "Chic Wide-Leg Pants - Anonymerveille",
    seoDescription:
      "Shop the Chic Wide-Leg Pants at Anonymerveille. Flattering, comfortable, and versatile.",
    slug: "chic-wide-leg-pants",
    createdAt: "2024-04-10T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "6",
    title: "Minimalist Turtleneck",
    description:
      "A classic turtleneck in a soft, stretchy knit. A wardrobe essential for cooler months.",
    price: 79,
    compareAtPrice: 99,
    images: [
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Tops",
    brand: "Anonymerveille",
    tags: ["turtleneck", "minimalist", "top"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White", "Camel"],
    materials: ["Viscose", "Nylon"],
    careInstructions: ["Machine wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Minimalist Turtleneck - Anonymerveille",
    seoDescription:
      "Shop the Minimalist Turtleneck at Anonymerveille. Soft, stretchy, and perfect for layering.",
    slug: "minimalist-turtleneck",
    createdAt: "2024-03-01T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "7",
    title: "Statement Earrings",
    description:
      "Bold, gold-plated earrings that add instant glamour to any outfit.",
    price: 59,
    compareAtPrice: 79,
    images: [
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Jewelry",
    brand: "Anonymerveille",
    tags: ["earrings", "statement", "jewelry"],
    sizes: [],
    colors: ["Gold"],
    materials: ["Gold-plated brass"],
    careInstructions: ["Wipe with soft cloth"],
    isActive: true,
    isBestseller: true,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Statement Earrings - Anonymerveille",
    seoDescription:
      "Shop the Statement Earrings at Anonymerveille. Bold, gold-plated, and glamorous.",
    slug: "statement-earrings",
    createdAt: "2024-02-20T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "8",
    title: "Boho Maxi Dress",
    description:
      "A flowy, bohemian-inspired maxi dress with floral prints and a flattering silhouette.",
    price: 179,
    compareAtPrice: 209,
    images: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Dresses",
    brand: "Anonymerveille",
    tags: ["maxi dress", "boho", "floral"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Blue", "Pink"],
    materials: ["Cotton", "Rayon"],
    careInstructions: ["Machine wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: true,
    isSale: false,
    seoTitle: "Boho Maxi Dress - Anonymerveille",
    seoDescription:
      "Shop the Boho Maxi Dress at Anonymerveille. Flowy, floral, and bohemian-inspired.",
    slug: "boho-maxi-dress",
    createdAt: "2024-04-05T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "9",
    title: "Tailored Trousers",
    description:
      "Sleek, tailored trousers that transition seamlessly from office to evening.",
    price: 139,
    compareAtPrice: 159,
    images: [
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Pants",
    brand: "Anonymerveille",
    tags: ["trousers", "tailored", "pants"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Navy", "Gray"],
    materials: ["Wool", "Polyester"],
    careInstructions: ["Dry clean only"],
    isActive: true,
    isBestseller: false,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Tailored Trousers - Anonymerveille",
    seoDescription:
      "Shop the Tailored Trousers at Anonymerveille. Sleek, tailored, and versatile.",
    slug: "tailored-trousers",
    createdAt: "2024-03-15T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "10",
    title: "Cashmere Sweater",
    description:
      "A luxuriously soft cashmere sweater in a relaxed fit, available in multiple colors.",
    price: 249,
    compareAtPrice: 299,
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Tops",
    brand: "Anonymerveille",
    tags: ["cashmere", "sweater", "tops"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Navy", "Beige"],
    materials: ["Cashmere", "Viscose"],
    careInstructions: ["Hand wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Cashmere Sweater - Anonymerveille",
    seoDescription:
      "Shop the Cashmere Sweater at Anonymerveille. Luxurious, soft, and versatile.",
    slug: "cashmere-sweater",
    createdAt: "2024-02-10T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "11",
    title: "Modern Trench Coat",
    description:
      "A modern take on the classic trench, featuring water-resistant fabric and a flattering cut.",
    price: 299,
    compareAtPrice: 349,
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Outerwear",
    brand: "Anonymerveille",
    tags: ["trench coat", "modern", "outerwear"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Navy", "Gray"],
    materials: ["Water-resistant fabric"],
    careInstructions: ["Dry clean only"],
    isActive: true,
    isBestseller: false,
    isNewArrival: true,
    isSale: false,
    seoTitle: "Modern Trench Coat - Anonymerveille",
    seoDescription:
      "Shop the Modern Trench Coat at Anonymerveille. Water-resistant, modern, and versatile.",
    slug: "modern-trench-coat",
    createdAt: "2024-04-20T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "12",
    title: "Silk Camisole",
    description:
      "A delicate silk camisole with adjustable straps, perfect for layering or wearing alone.",
    price: 99,
    compareAtPrice: 119,
    images: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Tops",
    brand: "Anonymerveille",
    tags: ["camisole", "silk", "tops"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Champagne", "Black"],
    materials: ["Silk"],
    careInstructions: ["Hand wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Silk Camisole - Anonymerveille",
    seoDescription:
      "Shop the Silk Camisole at Anonymerveille. Delicate, silk, and versatile.",
    slug: "silk-camisole",
    createdAt: "2024-03-05T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "13",
    title: "Embroidered Midi Skirt",
    description:
      "A midi skirt with intricate embroidery and a flattering A-line shape.",
    price: 169,
    compareAtPrice: 199,
    images: [
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Skirts",
    brand: "Anonymerveille",
    tags: ["midi skirt", "embroidered", "floral"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Pink", "Lavender"],
    materials: ["Cotton", "Silk"],
    careInstructions: ["Hand wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: true,
    isSale: false,
    seoTitle: "Embroidered Midi Skirt - Anonymerveille",
    seoDescription:
      "Shop the Embroidered Midi Skirt at Anonymerveille. Intricate embroidery and a flattering shape.",
    slug: "embroidered-midi-skirt",
    createdAt: "2024-04-10T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "14",
    title: "Faux Fur Jacket",
    description:
      "A plush faux fur jacket that adds instant luxury and warmth to any look.",
    price: 219,
    compareAtPrice: 249,
    images: [
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Outerwear",
    brand: "Anonymerveille",
    tags: ["faux fur", "jacket", "outerwear"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Beige", "Navy"],
    materials: ["Faux fur", "Polyester"],
    careInstructions: ["Dry clean only"],
    isActive: true,
    isBestseller: false,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Faux Fur Jacket - Anonymerveille",
    seoDescription:
      "Shop the Faux Fur Jacket at Anonymerveille. Plush, luxurious, and warm.",
    slug: "faux-fur-jacket",
    createdAt: "2024-03-15T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "15",
    title: "Pleated Culottes",
    description:
      "Chic pleated culottes with a high waist and cropped length for a modern twist.",
    price: 129,
    compareAtPrice: 149,
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Pants",
    brand: "Anonymerveille",
    tags: ["culottes", "pleated", "pants"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Beige", "Navy"],
    materials: ["Cotton", "Elastane"],
    careInstructions: ["Machine wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: true,
    isSale: false,
    seoTitle: "Pleated Culottes - Anonymerveille",
    seoDescription:
      "Shop the Pleated Culottes at Anonymerveille. Chic, pleated, and modern.",
    slug: "pleated-culottes",
    createdAt: "2024-04-05T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "16",
    title: "Ribbed Knit Dress",
    description:
      "A figure-hugging ribbed knit dress that transitions from day to night effortlessly.",
    price: 159,
    compareAtPrice: 179,
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Dresses",
    brand: "Anonymerveille",
    tags: ["knit dress", "ribbed", "floral"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Pink", "Lavender"],
    materials: ["Cotton", "Silk"],
    careInstructions: ["Hand wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Ribbed Knit Dress - Anonymerveille",
    seoDescription:
      "Shop the Ribbed Knit Dress at Anonymerveille. Figure-hugging, ribbed, and floral.",
    slug: "ribbed-knit-dress",
    createdAt: "2024-03-10T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "17",
    title: "Layered Pendant Necklace",
    description: "A set of layered gold necklaces for a trendy, stacked look.",
    price: 69,
    compareAtPrice: 89,
    images: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Jewelry",
    brand: "Anonymerveille",
    tags: ["necklace", "layered", "jewelry"],
    sizes: [],
    colors: ["Gold"],
    materials: ["Gold-plated brass"],
    careInstructions: ["Wipe with soft cloth"],
    isActive: true,
    isBestseller: false,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Layered Pendant Necklace - Anonymerveille",
    seoDescription:
      "Shop the Layered Pendant Necklace at Anonymerveille. Trendy, stacked, and elegant.",
    slug: "layered-pendant-necklace",
    createdAt: "2024-02-05T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "18",
    title: "Oversized Cardigan",
    description:
      "A cozy, oversized cardigan with deep pockets and a relaxed fit.",
    price: 119,
    compareAtPrice: 139,
    images: [
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Tops",
    brand: "Anonymerveille",
    tags: ["cardigan", "oversized", "tops"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Navy"],
    materials: ["Wool", "Polyester"],
    careInstructions: ["Machine wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Oversized Cardigan - Anonymerveille",
    seoDescription:
      "Shop the Oversized Cardigan at Anonymerveille. Cozy, oversized, and versatile.",
    slug: "oversized-cardigan",
    createdAt: "2024-03-15T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "19",
    title: "Satin Slip Skirt",
    description:
      "A bias-cut satin slip skirt that drapes beautifully and catches the light.",
    price: 109,
    compareAtPrice: 129,
    images: [
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Skirts",
    brand: "Anonymerveille",
    tags: ["slip skirt", "satin", "skirt"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Champagne", "Black"],
    materials: ["Satin"],
    careInstructions: ["Hand wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Satin Slip Skirt - Anonymerveille",
    seoDescription:
      "Shop the Satin Slip Skirt at Anonymerveille. Bias-cut, satin, and elegant.",
    slug: "satin-slip-skirt",
    createdAt: "2024-04-05T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
  {
    id: "20",
    title: "Cropped Denim Jacket",
    description:
      "A cropped denim jacket with a modern fit and classic details.",
    price: 149,
    compareAtPrice: 169,
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
    ],
    category: "Outerwear",
    brand: "Anonymerveille",
    tags: ["denim jacket", "cropped", "outerwear"],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Navy", "Beige"],
    materials: ["Denim"],
    careInstructions: ["Machine wash cold"],
    isActive: true,
    isBestseller: false,
    isNewArrival: false,
    isSale: false,
    seoTitle: "Cropped Denim Jacket - Anonymerveille",
    seoDescription:
      "Shop the Cropped Denim Jacket at Anonymerveille. Modern, cropped, and classic.",
    slug: "cropped-denim-jacket",
    createdAt: "2024-03-10T10:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z",
    isFeatured: false,
  },
];

const PRODUCTS_PER_PAGE = 8;

const sortOptions = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
];

function getUniqueOptions(products, key): string[] {
  const set = new Set<string>();
  products.forEach((p) => {
    if (Array.isArray(p[key])) {
      p[key]?.forEach((v: string) => set.add(v));
    } else if (p[key]) {
      set.add(p[key] as string);
    }
  });
  return Array.from(set);
}

function getUniqueColorNames(products) {
  const set = new Set<string>();
  products.forEach((p) => {
    if (Array.isArray(p.colors)) {
      p.colors.forEach((c: any) => {
        if (typeof c === "string") set.add(c);
        else if (
          c &&
          typeof c === "object" &&
          c !== null &&
          "name" in c &&
          typeof c.name === "string"
        )
          set.add(c.name);
      });
    }
  });
  return Array.from(set);
}

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("relevance");
  const [category, setCategory] = useState<string[]>([]);
  const [brand, setBrand] = useState<string[]>([]);
  const [color, setColor] = useState<string[]>([]);
  const [size, setSize] = useState<string[]>([]);
  const [material, setMaterial] = useState<string[]>([]);
  const [tag, setTag] = useState<string[]>([]);
  const [bestseller, setBestseller] = useState(false);
  const [newArrival, setNewArrival] = useState(false);
  const [onSale, setOnSale] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const sortDropdownRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");

  // Dynamic filter options
  const categoryOptions = useMemo(
    () => getUniqueOptions(sampleProducts, "category"),
    []
  );
  const brandOptions = useMemo(
    () => getUniqueOptions(sampleProducts, "brand"),
    []
  );
  const colorOptions = useMemo(() => getUniqueColorNames(sampleProducts), []);
  const sizeOptions = useMemo(
    () => getUniqueOptions(sampleProducts, "sizes"),
    []
  );
  const materialOptions = useMemo(
    () => getUniqueOptions(sampleProducts, "materials"),
    []
  );
  const tagOptions = useMemo(
    () => getUniqueOptions(sampleProducts, "tags"),
    []
  );

  // Compute filtered products before price filter (with search)
  const filteredBeforePrice = useMemo(() => {
    let result = sampleProducts;
    if (category.length)
      result = result.filter((p) => category.includes(p.category));
    if (brand.length) result = result.filter((p) => brand.includes(p.brand));
    if (color.length)
      result = result.filter((p) => {
        if (Array.isArray(p.colors)) {
          return p.colors.some((c: any) =>
            typeof c === "string" ? color.includes(c) : color.includes(c.name)
          );
        }
        return false;
      });
    if (size.length)
      result = result.filter((p) => p.sizes?.some((s) => size.includes(s)));
    if (material.length)
      result = result.filter((p) =>
        p.materials?.some((m) => material.includes(m))
      );
    if (tag.length)
      result = result.filter((p) => p.tags?.some((t) => tag.includes(t)));
    if (bestseller) result = result.filter((p) => p.isBestseller);
    if (newArrival) result = result.filter((p) => p.isNewArrival);
    if (onSale) result = result.filter((p) => p.isSale);
    if (featured) result = result.filter((p) => p.isFeatured);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.tags && p.tags.some((t: string) => t.toLowerCase().includes(q)))
      );
    }
    return result;
  }, [
    category,
    brand,
    color,
    size,
    material,
    tag,
    bestseller,
    newArrival,
    onSale,
    featured,
    search,
  ]);

  // Absolute min/max from all products
  const absoluteMinPrice = useMemo(
    () =>
      sampleProducts.length
        ? Math.min(...sampleProducts.map((p) => p.price))
        : 0,
    []
  );
  const absoluteMaxPrice = useMemo(
    () =>
      sampleProducts.length
        ? Math.max(...sampleProducts.map((p) => p.price))
        : 1000,
    []
  );

  // Price histogram and stats from filteredBeforePrice
  const priceBuckets = 10;
  const prices = useMemo(
    () => filteredBeforePrice.map((p) => p.price),
    [filteredBeforePrice]
  );
  const minPrice = prices.length ? Math.min(...prices) : absoluteMinPrice;
  const maxPrice = prices.length ? Math.max(...prices) : absoluteMaxPrice;
  const avgPrice = prices.length
    ? prices.reduce((a, b) => a + b, 0) / prices.length
    : 0;
  const bucketSize = (absoluteMaxPrice - absoluteMinPrice) / priceBuckets || 1;
  const histogram = Array(priceBuckets).fill(0);
  prices.forEach((price) => {
    const idx = Math.min(
      priceBuckets - 1,
      Math.floor((price - absoluteMinPrice) / bucketSize)
    );
    histogram[idx]++;
  });

  // Set initial priceRange to [minPrice, maxPrice] when filters change, or if priceRange is out of bounds
  useEffect(() => {
    setPriceRange((prev) => {
      // If prev is out of new bounds, reset to [minPrice, maxPrice]
      if (
        prev[0] < absoluteMinPrice ||
        prev[1] > absoluteMaxPrice ||
        prev[0] > prev[1]
      ) {
        return [minPrice, maxPrice];
      }
      return [
        Math.max(absoluteMinPrice, Math.min(prev[0], absoluteMaxPrice)),
        Math.max(absoluteMinPrice, Math.min(prev[1], absoluteMaxPrice)),
      ];
    });
  }, [
    minPrice,
    maxPrice,
    absoluteMinPrice,
    absoluteMaxPrice,
    category,
    brand,
    color,
    size,
    material,
    tag,
    bestseller,
    newArrival,
    onSale,
    featured,
  ]);

  // Filtering (now use priceRange)
  const filteredProducts = useMemo(() => {
    let result = filteredBeforePrice;
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );
    // Sorting
    if (sort === "price-asc")
      result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-desc")
      result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "newest")
      result = [...result].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    return result;
  }, [filteredBeforePrice, priceRange, sort]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * PRODUCTS_PER_PAGE,
    page * PRODUCTS_PER_PAGE
  );

  // Dropdown helpers
  const toggleDropdown = (name: string) =>
    setDropdown(dropdown === name ? null : name);
  const closeDropdown = () => setDropdown(null);
  const handleMultiSelect = (
    value: string,
    selected: string[],
    setSelected: (v: string[]) => void
  ) => {
    setSelected(
      selected.includes(value)
        ? selected.filter((v) => v !== value)
        : [...selected, value]
    );
  };

  // Price range slider handler (clamp and swap if needed)
  const handlePriceChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    idx: 0 | 1
  ) => {
    const val = Number(e.target.value);
    setPriceRange((prev) => {
      let next: [number, number] = [...prev];
      next[idx] = val;
      // Clamp and swap if needed
      if (next[0] > next[1]) {
        next = [Math.min(next[0], next[1]), Math.max(next[0], next[1])];
      }
      // Clamp to absoluteMinPrice/absoluteMaxPrice
      next[0] = Math.max(absoluteMinPrice, Math.min(next[0], absoluteMaxPrice));
      next[1] = Math.max(absoluteMinPrice, Math.min(next[1], absoluteMaxPrice));
      return next;
    });
  };

  // Modal close on outside click or Escape
  useEffect(() => {
    if (!filterOpen) return;
    function handle(e: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setFilterOpen(false);
    }
    document.addEventListener("mousedown", handle);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handle);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [filterOpen]);

  // Close Sort dropdown on outside click
  useEffect(() => {
    if (dropdown !== "sort") return;
    function handle(e: MouseEvent) {
      if (
        sortDropdownRef.current &&
        !sortDropdownRef.current.contains(e.target as Node)
      ) {
        setDropdown(null);
      }
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [dropdown]);

  return (
    <section className="py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FilterModal
          open={filterOpen}
          onClose={() => setFilterOpen(false)}
          categoryOptions={categoryOptions}
          brandOptions={brandOptions}
          sizeOptions={sizeOptions}
          materialOptions={materialOptions}
          tagOptions={tagOptions}
          colorOptions={colorOptions}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          minPrice={minPrice}
          maxPrice={maxPrice}
          absoluteMinPrice={absoluteMinPrice}
          absoluteMaxPrice={absoluteMaxPrice}
          avgPrice={avgPrice}
          histogram={histogram}
          handlePriceChange={handlePriceChange}
          category={category}
          setCategory={setCategory}
          brand={brand}
          setBrand={setBrand}
          size={size}
          setSize={setSize}
          material={material}
          setMaterial={setMaterial}
          tag={tag}
          setTag={setTag}
          color={color}
          setColor={setColor}
          bestseller={bestseller}
          setBestseller={setBestseller}
          newArrival={newArrival}
          setNewArrival={setNewArrival}
          onSale={onSale}
          setOnSale={setOnSale}
          featured={featured}
          setFeatured={setFeatured}
          filteredBeforePrice={filteredBeforePrice}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
            Shop All Products
          </h1>
          <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
            Explore our full collection of timeless, elegant pieces designed to
            empower your individuality.
          </p>
        </motion.div>
        {/* Sticky Top bar: Sort + Search + Filter */}
        <div className="sticky top-[85px] z-30 bg-white/70 backdrop-blur flex flex-wrap justify-between items-center mb-5 gap-4 py-3 px-2">
          <SortDropdown sort={sort} setSort={setSort} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="flex-1 min-w-[180px] max-w-xs px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-700 font-inter font-medium focus:ring-2 focus:ring-light-purple-400 focus:border-light-purple-400 placeholder-gray-400 shadow-sm"
            aria-label="Search products"
          />
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-light-purple-600 bg-light-purple-50 text-light-purple-700 font-inter font-medium hover:bg-light-purple-100 shadow-sm"
            onClick={() => setFilterOpen((v) => !v)}
            aria-haspopup="dialog"
            aria-expanded={filterOpen}
          >
            <svg
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2a1 1 0 0 1-.293.707l-6.414 6.414A1 1 0 0 0 14 13.414V19a1 1 0 0 1-1.447.894l-4-2A1 1 0 0 1 8 17v-3.586a1 1 0 0 0-.293-.707L1.293 6.707A1 1 0 0 1 1 6V4z" />
            </svg>
            Filter
          </button>
        </div>
        <ProductGrid paginatedProducts={paginatedProducts} />
        <PaginationControls
          page={page}
          totalPages={totalPages}
          setPage={setPage}
        />
      </div>
    </section>
  );
}
