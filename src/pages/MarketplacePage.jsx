import React from "react";

export default function MarketplacePage() {
  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold">Credits Marketplace</h1>
      <p className="mt-2">Earn credits by volunteering and spend them on services.</p>
      <div className="mt-6 grid gap-3">
        <div className="p-4 border rounded">Earn credits (mock)</div>
        <div className="p-4 border rounded">Redeem credits (mock)</div>
        <div className="p-4 border rounded">Transactions history (mock)</div>
      </div>
    </div>
  );
}