"use client";

import { useMemo, useState } from "react";
import * as Slider from "@radix-ui/react-slider";

interface Props {
  prices: number[];
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  absoluteMinPrice: number;
  absoluteMaxPrice: number;
}

export default function PriceSlider({
  prices,
  priceRange,
  setPriceRange,
  absoluteMinPrice,
  absoluteMaxPrice,
}: Props) {
  const minPrice = absoluteMinPrice;
  const maxPrice = absoluteMaxPrice;
  const bucketCount = Math.max(10, Math.min(25, 30));
  const bucketSize = (maxPrice - minPrice) / bucketCount || 1;

  const histogram = useMemo(() => {
    const buckets: number[] = Array(bucketCount).fill(0);
    for (const price of prices) {
      if (price >= priceRange[0] && price <= priceRange[1]) {
        let index = Math.floor((price - minPrice) / bucketSize);
        index = Math.min(Math.max(index, 0), bucketCount - 1);
        buckets[index]++;
      }
    }
    return buckets;
  }, [prices, priceRange, bucketCount, bucketSize, minPrice, maxPrice]);

  const average = useMemo(() => {
    const filtered = prices.filter(
      (p) => p >= priceRange[0] && p <= priceRange[1]
    );
    if (filtered.length === 0) return 0;
    const sum = filtered.reduce((a, b) => a + b, 0);
    return (sum / filtered.length).toFixed(2);
  }, [prices, priceRange]);

  const [edit, setEdit] = useState<{
    which: "min" | "max" | null;
    value: string;
  }>({
    which: null,
    value: "",
  });

  const commitEdit = (which: "min" | "max") => {
    let val =
      edit.value === ""
        ? which === "min"
          ? priceRange[0]
          : priceRange[1]
        : Number(edit.value);
    if (isNaN(val)) val = which === "min" ? priceRange[0] : priceRange[1];
    if (which === "min" && val <= priceRange[1])
      setPriceRange([val, priceRange[1]]);
    else if (which === "max" && val >= priceRange[0])
      setPriceRange([priceRange[0], val]);
    setEdit({ which: null, value: "" });
  };

  const getPriceLabel = (i: number) => {
    if (i === 0) return minPrice;
    if (i === bucketCount - 1) return maxPrice;
    const step = Math.round(bucketCount / 5);
    return step > 0 && i % step === 0
      ? Math.round(minPrice + i * bucketSize)
      : null;
  };

  const maxCount = Math.max(...histogram, 1);
  const yMax = Math.ceil(maxCount * 1.25);
  const yTicks = [0, Math.round(yMax / 2), yMax].filter(
    (v, i, arr) => arr.indexOf(v) === i
  );

  return (
    <div className="p-4 bg-gray-50 rounded-lg">
      <div className="relative flex items-end h-24 w-full mb-0 overflow-hidden">
        <div className="relative flex-1 flex items-end h-full">
          {histogram.map((count, i) => (
            <div
              key={i}
              className="rounded-t bg-light-purple-500 transition-all duration-200"
              style={{
                height: `${count === 0 ? 4 : (count / yMax) * 96 + 8}px`,
                flex: `1 1 0%`,
                minWidth: 0,
                marginLeft: i === 0 ? 0 : 1,
                marginRight: i === histogram.length - 1 ? 0 : 1,
                zIndex: 2,
              }}
            />
          ))}
        </div>
      </div>
      <div className="flex w-full mt-1 pl-8 pr-2">
        {histogram.map((_, i) => {
          const label = getPriceLabel(i);
          return (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div className="w-px h-0.5 bg-gray-300 mb-0.5" />
              {label !== null && (
                <span className="text-[10px] text-gray-400 select-none mt-0.5">
                  ${label}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Radix Slider Replaced Here */}
      <Slider.Root
        min={minPrice}
        max={maxPrice}
        step={1}
        value={priceRange}
        onValueChange={(val) => setPriceRange(val as [number, number])}
        className="relative flex items-center select-none touch-none w-full my-3"
      >
        <Slider.Track className="bg-light-purple-100 relative grow rounded-full h-2">
          <Slider.Range className="absolute bg-light-purple-500 rounded-full h-full" />
        </Slider.Track>
        <Slider.Thumb
          className="block w-5 h-5 bg-white border-2 border-light-purple-500 rounded-full shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-light-purple-400"
          aria-label="Minimum"
        />
        <Slider.Thumb
          className="block w-5 h-5 bg-white border-2 border-light-purple-500 rounded-full shadow hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-light-purple-400"
          aria-label="Maximum"
        />
      </Slider.Root>
      {/* Input fields */}
      <div className="flex items-center justify-between mt-4 gap-4">
        {(["min", "max"] as const).map((type) => (
          <div key={type} className="relative w-24 flex items-center">
            <span className="absolute left-2 text-gray-500 pointer-events-none select-none">
              $
            </span>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              className="w-full p-2 pl-6 border rounded text-center"
              value={
                edit.which === type
                  ? edit.value
                  : priceRange[type === "min" ? 0 : 1]
              }
              onFocus={() => setEdit({ which: type, value: "" })}
              onBlur={() => commitEdit(type)}
              onChange={(e) =>
                setEdit((prev) => ({ ...prev, value: e.target.value }))
              }
              onKeyDown={(e) => e.key === "Enter" && commitEdit(type)}
            />
          </div>
        ))}
      </div>

      <p className="mt-2 text-sm text-center">
        Avgerage price: ${average} &middot;{" "}
        {prices.filter((p) => p >= priceRange[0] && p <= priceRange[1]).length}{" "}
        items in range
      </p>
    </div>
  );
}
