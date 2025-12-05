import React, { useEffect, useState } from "react";
import { api } from "../../services/api";

/*
  This component is Leaflet-friendly: if your `MapView` expects children,
  you can render markers from here. For maximum compatibility it returns
  an array of marker-friendly objects via render props could be added.
*/

export default function MapMarkers({ onSelect }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let mounted = true;
    api.listServices().then((list) => mounted && setItems(list));
    return () => (mounted = false);
  }, []);

  // If your MapView expects actual <Marker> elements, import Leaflet there
  // Here we provide a fallback simple list
  return (
    <div className="absolute left-3 top-3 max-w-xs bg-white/90 p-2 rounded shadow">
      <h4 className="font-semibold text-sm">Nearby markers</h4>
      <ul className="mt-2 text-sm">
        {items.map((it) => (
          <li key={it.id} className="py-1 cursor-pointer hover:bg-gray-50" onClick={() => onSelect && onSelect(it)}>
            {it.title} • {it.category}
          </li>
        ))}
      </ul>
    </div>
  );
}