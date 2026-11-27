import type { CandidateMatch } from './candidateRetriever';

export type AmbiguityDecision =
  | { status: 'resolved'; winner: CandidateMatch }
  | { status: 'ambiguous'; candidates: CandidateMatch[] }
  | { status: 'none' };

const DIRECT_THRESHOLD = 75;
const MIN_GAP = 4;

export function resolveAmbiguity(ranked: CandidateMatch[]): AmbiguityDecision {
  const top = ranked[0];
  if (!top || top.score < DIRECT_THRESHOLD) {
    return { status: 'none' };
  }

  const second = ranked[1];
  if (second && second.score >= DIRECT_THRESHOLD && top.score - second.score < MIN_GAP) {
    const closeCandidates = ranked.filter((c) => top.score - c.score < MIN_GAP && c.score >= DIRECT_THRESHOLD);
    return { status: 'ambiguous', candidates: closeCandidates };
  }

  return { status: 'resolved', winner: top };
}
