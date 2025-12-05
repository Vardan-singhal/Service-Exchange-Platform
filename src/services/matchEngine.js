import { scoreMatch } from "./mockAI";

export async function rankCandidates(user, candidates = []) {
  const scored = candidates.map((c) => {
    const ai = scoreMatch({ user, candidate: c });
    return { ...c, matchScore: ai.score, matchReasons: ai.reasons };
  });
  scored.sort((a, b) => b.matchScore - a.matchScore);
  return scored;
}