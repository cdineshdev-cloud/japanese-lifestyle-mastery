import type {Review} from './recording-gate';

// Separately maintained release allowlist populated only from actual independent listening receipts.
export const narrationReviews: Readonly<Record<string, Review>> = {};
