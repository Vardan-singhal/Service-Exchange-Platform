import React from "react";

export default function Pagination({ page, totalPages, onChange }) {
  return (
    <nav className="flex items-center gap-2">
      <button onClick={() => onChange(Math.max(1, page - 1))} disabled={page <= 1} className="px-2 py-1 border rounded">Prev</button>
      <div>Page {page} / {totalPages}</div>
      <button onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page >= totalPages} className="px-2 py-1 border rounded">Next</button>
    </nav>
  );
}