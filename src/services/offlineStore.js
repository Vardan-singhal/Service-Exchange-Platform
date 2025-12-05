// Simple localStorage caching helper for offline-first UX
const PREFIX = "xp_cache_";

export function save(key, data) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ ts: Date.now(), data }));
  } catch {}
}

export function load(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed.data;
  } catch {
    return null;
  }
}

export function clear(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {}
}