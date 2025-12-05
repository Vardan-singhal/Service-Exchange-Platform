// Simple fetch wrapper and local mocks for services/requests
const BASE = process.env.VITE_API_URL || "";

async function fetchJson(path, opts) {
  const res = await fetch(BASE + path, opts);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

// Mock dataset to start
const mockServices = [
  {
    id: "s_1",
    title: "Grocery pickup for elderly",
    type: "request",
    category: "Errands",
    description: "Pick up groceries and deliver to doorstep.",
    location: { lat: 40.73061, lng: -73.935242 },
    distanceKm: 1.2,
    rating: 4.8,
    skills: ["driving", "packing"],
    createdAt: Date.now() - 1000 * 60 * 60
  },
  {
    id: "s_2",
    title: "Lawn mowing for neighbour",
    type: "offer",
    category: "Home",
    description: "2 hours lawn mowing service",
    location: { lat: 40.732, lng: -73.937 },
    distanceKm: 2.5,
    rating: 4.5,
    skills: ["gardening"],
    createdAt: Date.now() - 1000 * 60 * 20
  }
];

export const api = {
  listServices: async ({ q = "", category, rangeKm = 10 } = {}) => {
    // Simple mock filter
    const filtered = mockServices.filter((s) => {
      if (category && s.category !== category) return false;
      if (q && !(`${s.title} ${s.description}`.toLowerCase().includes(q.toLowerCase()))) return false;
      return true;
    });
    return Promise.resolve(filtered);
  },

  getService: async (id) => {
    const item = mockServices.find((m) => m.id === id);
    if (item) return Promise.resolve(item);
    return fetchJson(`/services/${id}`);
  },

  createService: async (payload) => {
    const newItem = { id: `s_${Date.now()}`, ...payload, createdAt: Date.now() };
    mockServices.unshift(newItem);
    return Promise.resolve(newItem);
  },

  searchSuggestions: async (q) => {
    if (!q) return [];
    return Promise.resolve(
      mockServices
        .filter((s) => s.title.toLowerCase().includes(q.toLowerCase()))
        .slice(0, 6)
        .map((s) => ({ id: s.id, title: s.title }))
    );
  }
};

export default api;