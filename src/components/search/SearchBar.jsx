import React, { useEffect, useState } from "react";
import { api } from "../../services/api";

export default function SearchBar({ value, onChange, placeholder }) {
  const [suggestions, setSuggestions] = useState([]);
  useEffect(() => {
    let mounted = true;
    if (!value) {
      setSuggestions([]);
      return;
    }
    const t = setTimeout(() => {
      api.searchSuggestions(value).then((s) => mounted && setSuggestions(s));
    }, 200);
    return () => {
      mounted = false;
      clearTimeout(t);
    };
  }, [value]);

  return (
    <div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "Search"}
        className="w-full border rounded px-3 py-2"
      />
      {suggestions.length > 0 && (
        <div className="border rounded mt-1 bg-white">
          {suggestions.map((s) => (
            <div key={s.id} className="px-3 py-2 text-sm hover:bg-gray-50">{s.title}</div>
          ))}
        </div>
      )}
    </div>
  );
}