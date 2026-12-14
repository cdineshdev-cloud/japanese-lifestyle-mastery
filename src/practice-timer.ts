export const PRACTICE_MS = 120_000;

export type PracticeTimer = {
  phase: 'idle' | 'running' | 'paused' | 'done';
  remainingMs: number;
  deadline: number | null;
};

export const resetPracticeTimer = (): PracticeTimer => ({
  phase: 'idle', remainingMs: PRACTICE_MS, deadline: null,
});

export function updatePracticeTimer(timer: PracticeTimer, now: number): PracticeTimer {
  if (timer.phase !== 'running' || timer.deadline === null) return timer;
  const remainingMs = Math.max(0, timer.deadline - now);
  if (remainingMs === 0) return { phase: 'done', remainingMs: 0, deadline: null };
  return remainingMs === timer.remainingMs ? timer : { ...timer, remainingMs };
}

export function togglePracticeTimer(timer: PracticeTimer, now: number): PracticeTimer {
  if (timer.phase === 'running') {
    const updated = updatePracticeTimer(timer, now);
    return updated.phase === 'done' ? updated : { ...updated, phase: 'paused', deadline: null };
  }
  const remainingMs = timer.phase === 'done' ? PRACTICE_MS : timer.remainingMs;
  return { phase: 'running', remainingMs, deadline: now + remainingMs };
}

export function practiceTimerSeconds(timer: PracticeTimer): number {
  return Math.ceil(timer.remainingMs / 1000);
}

export function practiceTimerLabel(timer: PracticeTimer): string {
  switch (timer.phase) {
    case 'running': return 'Pause';
    case 'paused': return 'Resume';
    case 'done': return 'Restart 2m';
    default: return 'Start 2m';
  }
}
