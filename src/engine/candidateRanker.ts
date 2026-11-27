import type { CandidateMatch } from './candidateRetriever';

export function rankCandidates(candidates: CandidateMatch[]): CandidateMatch[] {
  return [...candidates].sort((a, b) => b.score - a.score);
}
