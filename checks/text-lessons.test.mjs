import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { TEXT_ONLY_LESSONS } from '../src/text-lessons.ts';

test('text-only lesson IDs are unique against the existing catalog', () => {
  const source = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
  const catalog = source.slice(source.indexOf('const LESSONS:'), source.indexOf('const AUDIO_LESSONS'));
  const previous = [...catalog.matchAll(/^    (?:id|"id"):\s*["']([^"']+)/gm)].map(m => m[1]);
  assert.ok(TEXT_ONLY_LESSONS.length >= 4);
  assert.equal(new Set([...previous, ...TEXT_ONLY_LESSONS.map(l => l.id)]).size, previous.length + TEXT_ONLY_LESSONS.length);
  assert.match(catalog, /LESSONS\.push\(\.\.\.TEXT_ONLY_LESSONS\)/);
});
test('each lesson has all language versions, a public source, a text diagram, a practice and retrieval cues, but no audio', () => {
  for (const l of TEXT_ONLY_LESSONS) {
    for (const s of [...Object.values(l.title), ...Object.values(l.summary), l.englishExplanation, l.tamilExplanation, l.tanglishExplanation, l.diagramData.caption, l.twoMinuteExercise.instruction, l.challenges.weekly, l.memoryTechnique]) assert.ok(s.trim(), l.id);
    assert.ok(l.diagramData.nodes.length >= 3, l.id);
    assert.ok(l.stepByStep.length >= 3 && l.reflectionQuestions.length > 1, l.id);
    assert.ok(l.citations.length >= 2 && l.citations.every(c => new URL(c.url).protocol === 'https:'), l.id);
    assert.deepEqual(l.tamilAudio, { quickScript: [], deepScript: [] });
  }
});
test('text-only entries are gated out of the audio player and Audio Library', () => {
  const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
  assert.match(app, /const AUDIO_LESSONS = LESSONS\.filter\(lessonHasAudio\)/);
  assert.match(app, /const target = AUDIO_LESSONS\.find\(l => l\.id === lessonId\);\n    if \(!target\) return;/);
  assert.match(app, /\{AUDIO_LESSONS\.map\(lesson => \{/);
  assert.match(app, /lessonHasAudio\(continueLesson\) &&/);
});
