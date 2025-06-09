import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PriceSlider from "./PriceSlider";
import {
  Slider,
  SliderTrack,
  SliderRange,
  SliderThumb,
} from "@radix-ui/react-slider";

interface FilterModalProps {
  open: boolean;
  onClose: () => void;
  categoryOptions: string[];
  brandOptions: string[];
  sizeOptions: string[];
  materialOptions: string[];
  tagOptions: string[];
  colorOptions: string[];
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  minPrice: number;
  maxPrice: number;
  absoluteMinPrice: number;
  absoluteMaxPrice: number;
  avgPrice: number;
  histogram: number[];
  handlePriceChange: any;
  category: string[];
  setCategory: (v: string[]) => void;
  brand: string[];
  setBrand: (v: string[]) => void;
  size: string[];
  setSize: (v: string[]) => void;
  material: string[];
  setMaterial: (v: string[]) => void;
  tag: string[];
  setTag: (v: string[]) => void;
  color: string[];
  setColor: (v: string[]) => void;
  bestseller: boolean;
  setBestseller: (v: boolean) => void;
  newArrival: boolean;
  setNewArrival: (v: boolean) => void;
  onSale: boolean;
  setOnSale: (v: boolean) => void;
  featured: boolean;
  setFeatured: (v: boolean) => void;
  filteredBeforePrice: any[];
}

export default function FilterModal({
  open,
  onClose,
  categoryOptions,
  brandOptions,
  sizeOptions,
  materialOptions,
  tagOptions,
  colorOptions,
  priceRange,
  setPriceRange,
  minPrice,
  maxPrice,
  absoluteMinPrice,
  absoluteMaxPrice,
  avgPrice,
  histogram,
  handlePriceChange,
  category,
  setCategory,
  brand,
  setBrand,
  size,
  setSize,
  material,
  setMaterial,
  tag,
  setTag,
  color,
  setColor,
  bestseller,
  setBestseller,
  newArrival,
  setNewArrival,
  onSale,
  setOnSale,
  featured,
  setFeatured,
  filteredBeforePrice = [],
}: FilterModalProps) {
  const filterRef = useRef<HTMLDivElement>(null);
  const [minInput, setMinInput] = useState("");
  const [maxInput, setMaxInput] = useState("");
  const [openSections, setOpenSections] = useState({
    "Special Flags": true,
    "Price Range": true,
    Category: true,
    Brand: false,
    Sizes: false,
    Materials: false,
    Tags: false,
    Colors: false,
  });
  const toggleSection = (label: string) => {
    setOpenSections((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  useEffect(() => {
    if (!open) return;
    function handle(e: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("mousedown", handle);
    document.addEventListener("keydown", handleEsc);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("mousedown", handle);
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onClose]);

  const handleClearFilters = () => {
    setCategory([]);
    setBrand([]);
    setSize([]);
    setMaterial([]);
    setTag([]);
    setColor([]);
    setBestseller(false);
    setNewArrival(false);
    setOnSale(false);
    setFeatured(false);
    setPriceRange([absoluteMinPrice, absoluteMaxPrice]);
    setMinInput("");
    setMaxInput("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
          />
          <motion.div
            ref={filterRef}
            className="relative bg-white rounded-2xl shadow-2xl p-8 pt-12 sm:pt-8 w-full max-w-lg max-h-[95vh] sm:max-h-[80vh] sm:my-12 overflow-y-auto"
            style={{
              marginTop: "max(4vh, 2rem)",
              marginBottom: "max(2vh, 1rem)",
            }}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
          >
            <div className="flex justify-between items-center mb-4">
              <button
                onClick={handleClearFilters}
                className="py-1 px-3 rounded bg-light-purple-100 text-light-purple-700 text-xs font-bold hover:bg-light-purple-200 focus:outline-none"
              >
                Clear Filters
              </button>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-light-purple-500 rounded-full p-1"
                aria-label="Close filter modal"
              >
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            {/* Filter Sections with Dropdowns and Previews */}
            {[
              {
                label: "Special Flags",
                options: [
                  {
                    label: "Bestseller",
                    checked: bestseller,
                    set: setBestseller,
                  },
                  {
                    label: "New Arrival",
                    checked: newArrival,
                    set: setNewArrival,
                  },
                  { label: "On Sale", checked: onSale, set: setOnSale },
                  { label: "Featured", checked: featured, set: setFeatured },
                ],
                selected: [
                  bestseller && "Bestseller",
                  newArrival && "New Arrival",
                  onSale && "On Sale",
                  featured && "Featured",
                ].filter(Boolean),
                render: (flag) => (
                  <label
                    key={flag.label}
                    className="flex items-center gap-2 text-sm font-inter cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={flag.checked}
                      onChange={() => flag.set((v: boolean) => !v)}
                      className="accent-light-purple-600"
                    />
                    {flag.label}
                  </label>
                ),
              },
              {
                label: "Price Range",
                options: [],
                selected: [`$${priceRange[0]} - $${priceRange[1]}`],
                render: () => (
                  <PriceSlider
                    prices={filteredBeforePrice.map((p: any) => p.price)}
                    priceRange={priceRange}
                    setPriceRange={setPriceRange}
                    absoluteMinPrice={absoluteMinPrice}
                    absoluteMaxPrice={absoluteMaxPrice}
                  />
                ),
              },
              {
                label: "Category",
                options: categoryOptions,
                selected: category,
                set: setCategory,
              },
              {
                label: "Brand",
                options: brandOptions,
                selected: brand,
                set: setBrand,
              },
              {
                label: "Sizes",
                options: sizeOptions,
                selected: size,
                set: setSize,
              },
              {
                label: "Materials",
                options: materialOptions,
                selected: material,
                set: setMaterial,
              },
              {
                label: "Tags",
                options: tagOptions,
                selected: tag,
                set: setTag,
              },
              {
                label: "Colors",
                options: colorOptions,
                selected: color,
                set: setColor,
              },
            ].map((section) => {
              const selectedPreview =
                section.selected && section.selected.length
                  ? section.selected.slice(0, 3).join(", ") +
                    (section.selected.length > 3
                      ? ` +${section.selected.length - 3}`
                      : "")
                  : "";
              return (
                <div className="mb-4" key={section.label}>
                  <button
                    type="button"
                    className="flex items-center justify-between w-full font-medium mb-1 text-left group"
                    onClick={() => toggleSection(section.label)}
                    aria-expanded={openSections[section.label]}
                  >
                    <span>{section.label}</span>
                    <span className="flex items-center gap-2">
                      {selectedPreview && !openSections[section.label] && (
                        <span className="text-xs text-gray-500 whitespace-normal break-words max-w-[320px] block">
                          {selectedPreview}
                        </span>
                      )}
                      <span className="ml-2 text-lg font-bold select-none">
                        {openSections[section.label] ? "−" : "+"}
                      </span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openSections[section.label] && (
                      <motion.div
                        key="dropdown"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                          duration: 0.18,
                        }}
                        className="mt-2"
                      >
                        {section.label === "Price Range" && section.render ? (
                          section.render(section.options)
                        ) : section.label === "Special Flags" &&
                          section.render ? (
                          section.options.map((flag) => section.render(flag))
                        ) : (
                          <div className="flex flex-wrap gap-3">
                            {(section.options as string[]).map((opt) => (
                              <label
                                key={opt}
                                className="flex items-center gap-2 text-sm cursor-pointer min-w-[160px] px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 hover:bg-light-purple-50 transition-all shadow-sm mb-2"
                                style={{
                                  flex: "1 1 220px",
                                  maxWidth: "calc(50% - 0.75rem)",
                                }}
                              >
                                {section.set && (
                                  <input
                                    type="checkbox"
                                    checked={section.selected.includes(opt)}
                                    onChange={() => {
                                      if (!section.set) return;
                                      const prev = section.selected;
                                      const newArr = prev.includes(opt)
                                        ? prev.filter((v) => v !== opt)
                                        : [...prev, opt];
                                      section.set(newArr);
                                    }}
                                    className="accent-light-purple-600"
                                  />
                                )}
                                <span className="truncate font-medium text-gray-800">
                                  {opt}
                                </span>
                              </label>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
