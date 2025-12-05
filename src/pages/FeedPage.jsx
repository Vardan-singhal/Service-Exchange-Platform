import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import ServiceCard from "../components/cards/ServiceCard";
import SearchBar from "../components/search/SearchBar";

export default function FeedPage() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    let mounted = true;
    api.listServices({ q }).then((list) => mounted && setItems(list));
    return () => (mounted = false);
  }, [q]);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <SearchBar value={q} onChange={setQ} placeholder="Search requests or offers" />
      <div className="mt-4 space-y-3">
        {items.length === 0 ? <div>No items found</div> : items.map((i) => <ServiceCard key={i.id} service={i} />)}
      </div>
    </div>
  );
}