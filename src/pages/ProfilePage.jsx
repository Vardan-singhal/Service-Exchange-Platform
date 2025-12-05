import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return <div className="p-4">Please sign in</div>;
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">{user.name}</h1>
      <p>Rating: {user.rating ?? "N/A"}</p>
      <div className="mt-4">
        <h2 className="font-semibold">Badges</h2>
        <div className="flex gap-2 mt-2">{(user.badges || []).map((b) => <span key={b} className="px-2 py-1 bg-yellow-200 rounded">{b}</span>)}</div>
      </div>
    </div>
  );
}