import React, { useState } from "react";

export default function PaginationControls({
  page,
  totalPages,
  setPage,
}: {
  page: number;
  totalPages: number;
  setPage: (p: number) => void;
}) {
  const [inputValue, setInputValue] = useState(page.toString());

  // Sync input value with page prop
  React.useEffect(() => {
    setInputValue(page.toString());
  }, [page]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setInputValue(val);
  };

  const handleInputBlur = () => {
    if (!inputValue) {
      setInputValue(page.toString());
      return;
    }
    const num = Math.max(1, Math.min(totalPages, Number(inputValue)));
    setPage(num);
    setInputValue(num.toString());
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleInputBlur();
    }
  };

  return (
    <div className="flex justify-center items-center gap-4 mt-12">
      <button
        onClick={() => setPage(Math.max(1, page - 1))}
        disabled={page === 1}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 font-inter font-medium hover:bg-light-purple-50 disabled:opacity-50"
      >
        Previous
      </button>
      <span className="font-inter text-gray-700 flex items-center gap-2">
        Page
        <input
          type="number"
          min={1}
          max={totalPages}
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          onKeyDown={handleInputKeyDown}
          className="w-16 px-2 py-1 border rounded text-center"
        />
        of {totalPages}
      </span>
      <button
        onClick={() => setPage(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 font-inter font-medium hover:bg-light-purple-50 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
