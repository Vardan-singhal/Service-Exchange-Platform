// Returns mock match scores and explanation for a candidate
export function scoreMatch({ user, candidate }) {
  // Basic heuristics: skill overlap + rating + proximity
  const skillScore = (() => {
    if (!candidate.skills || !user.skills) return 0;
    const overlap = candidate.skills.filter((s) => user.skills.includes(s)).length;
    return Math.min(1, overlap / Math.max(1, candidate.skills.length));
  })();

  const ratingScore = (candidate.rating || 3) / 5; // 0..1
  const proximityScore = (() => {
    if (!user.location || !candidate.location) return 0.3;
    const d = distanceKm(user.location, candidate.location);
    return Math.max(0, 1 - Math.min(1, d / 20));
  })();

  const total = Math.round(((skillScore * 0.5 + ratingScore * 0.3 + proximityScore * 0.2) * 100));
  const reasons = [
    skillScore > 0 ? `Skill overlap ${Math.round(skillScore * 100)}%` : "No direct skill match",
    `Rating ${candidate.rating || "N/A"}`,
    `Proximity score ${Math.round(proximityScore * 100)}%`
  ];
  return { score: total, reasons };
}

function distanceKm(a, b) {
  // Haversine (approx)
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  return 2 * R * Math.asin(Math.sqrt(h));
}