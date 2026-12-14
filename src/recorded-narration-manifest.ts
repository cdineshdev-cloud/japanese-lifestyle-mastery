import type {Recording} from './recording-gate';

// Only reviewed release entries belong here. Pending candidates and draft audio do not.
export const recordedNarrationManifest: Readonly<Record<string, Recording>> = {};
