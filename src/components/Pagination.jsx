import React from "react";

export default function Pagination({ page, setPage, totalPages }) {
  return (
    <div className="flex items-center justify-center gap-4 my-6">
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        className="px-3 py-1 border rounded"
      >
        Prev
      </button>
      <span>
        Page {page} of {totalPages || 1}
      </span>
      <button
        onClick={() => setPage((p) => Math.min(totalPages || 1, p + 1))}
        className="px-3 py-1 border rounded"
      >
        Next
      </button>
    </div>
  );
}
