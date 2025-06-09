import React, { useRef, useEffect, useState } from "react";

const sortOptions = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
];

export default function SortDropdown({
  sort,
  setSort,
}: {
  sort: string;
  setSort: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-700 font-inter font-medium hover:bg-light-purple-50"
        onClick={() => setOpen((v) => !v)}
      >
        Sort <span className="ml-1">&#9662;</span>
      </button>
      {open && (
        <div className="absolute z-10 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg">
          {sortOptions.map((opt) => (
            <button
              key={opt.value}
              className={`block w-full text-left px-4 py-2 hover:bg-light-purple-50 ${sort === opt.value ? "bg-light-purple-100 font-bold" : ""}`}
              onClick={() => {
                setSort(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
