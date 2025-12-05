import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { api } from "../services/api";
import { rankCandidates } from "../services/matchEngine";
import ServiceCard from "../components/cards/ServiceCard";

export default function Home() {
  const { user } = useAuth();
  const [feed, setFeed] = useState([]);
  const [recommended, setRecommended] = useState([]);

  useEffect(() => {
    let mounted = true;
    api.listServices().then((list) => mounted && setFeed(list));
    return () => (mounted = false);
  }, []);

  useEffect(() => {
    if (!user) return;
    api.listServices().then(async (list) => {
      const ranked = await rankCandidates(
        { skills: user.skills || [], location: user.location || user?.location },
        list
      );
      setRecommended(ranked.slice(0, 3));
    });
  }, [user]);

  return (
    <main className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Discover local help & offers</h1>

      {recommended.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Top AI Matches</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {recommended.map((r) => (
              <ServiceCard key={r.id} service={r} showMatch />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-xl font-semibold mb-2">Recent Board</h2>
        <div className="grid gap-3">
          {feed.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>
    </main>
  );
}