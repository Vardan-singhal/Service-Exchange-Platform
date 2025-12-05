import React from "react";

export default function ServiceCard({ service, showMatch }) {
  return (
    <article className="border rounded p-3 bg-white shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold">{service.title}</h3>
          <div className="text-sm text-gray-600">{service.category} • {service.type}</div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold">{service.matchScore ? `${service.matchScore}%` : ""}</div>
          <div className="text-sm text-gray-500">{service.rating ? `⭐ ${service.rating}` : ""}</div>
        </div>
      </div>
      <p className="mt-2 text-sm text-gray-700">{service.description}</p>
      {showMatch && service.matchReasons && (
        <ul className="mt-2 text-xs text-gray-600">
          {service.matchReasons.map((r, i) => <li key={i}>{r}</li>)}
        </ul>
      )}
      <div className="mt-3 flex gap-2">
        <button className="px-3 py-1 bg-blue-600 text-white rounded">Request</button>
        <button className="px-3 py-1 border rounded">Message</button>
      </div>
    </article>
  );
}