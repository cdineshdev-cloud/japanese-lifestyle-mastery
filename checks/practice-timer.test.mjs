import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  practiceTimerLabel, practiceTimerSeconds, resetPracticeTimer,
  togglePracticeTimer, updatePracticeTimer,
} from '../src/practice-timer.ts';

test('delayed callbacks honor elapsed time and a finished timer restarts at two minutes', () => {
  let t = resetPracticeTimer();
  assert.equal(practiceTimerLabel(t), 'Start 2m');
  t = togglePracticeTimer(t, 10_000);
  assert.equal(practiceTimerLabel(t), 'Pause');
  t = updatePracticeTimer(t, 61_750);
  assert.equal(practiceTimerSeconds(t), 69);
  t = updatePracticeTimer(t, 180_000);
  assert.deepEqual(t, { phase: 'done', remainingMs: 0, deadline: null });
  assert.equal(practiceTimerLabel(t), 'Restart 2m');
  t = togglePracticeTimer(t, 181_000);
  assert.equal(practiceTimerSeconds(t),120);
  assert.equal(t.deadline,301_000);
});

test('pause retains fractions and resuming does not count paused time', () => {
  let t = togglePracticeTimer(resetPracticeTimer(), 1_000);
  t = togglePracticeTimer(t, 1_750);
  assert.equal(t.remainingMs,119_250);
  assert.equal(practiceTimerLabel(t), 'Resume');
  assert.equal(updatePracticeTimer(t, 200_000),t);
  t = togglePracticeTimer(t, 200_000);
  assert.equal(t.deadline,319_250);
  assert.equal(practiceTimerSeconds(updatePracticeTimer(t,318_251)),1);
  assert.equal(togglePracticeTimer(t,319_250).phase,'done');
});

test('App resumes ticks on focus, resets on lesson change and never treats timeout as completion credit', () => {
  const a = readFileSync(new URL('../src/App.tsx',import.meta.url),'utf8');
  const section = a.slice(a.indexOf('  // The deadline is monotonic'), a.indexOf('  // TAMIL AUDIO ENGINE'));
  assert.match(section,/visibilitychange/);
  assert.match(section,/removeEventListener\('focus', tick\)/);
  assert.match(section,/setPracticeTimer\(resetPracticeTimer\(\)\)/);
  assert.match(section,/Practice timer finished/);
  assert.doesNotMatch(section,/completedLessons|toggleLessonComplete|setAppState/);
  assert.match(a,/role="timer" aria-label="Practice time remaining" aria-live="off"/);
  assert.match(a,/role="status" aria-atomic="true"/);
});
