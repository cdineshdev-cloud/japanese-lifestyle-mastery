import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {searchLessons} from '../src/lesson-search.ts';
test('Chigiri-e is a distinct art lesson with a practical exercise and honest narration state',()=>{
 const app=readFileSync(new URL('../src/App.tsx',import.meta.url),'utf8');
 const end=app.indexOf('\n];',app.indexOf('const LESSONS: Lesson[] = ['));
 const raw=app.slice(app.lastIndexOf('\n  {',end),end);
 const lesson=JSON.parse(raw.trim());
 assert.equal(lesson.id,'chigirie-torn-edge');
 assert.equal(searchLessons([lesson],'art','ちぎり絵').length,1);
 assert.equal(searchLessons([lesson],'art','Chigiri-e').length,1);
 assert.equal(searchLessons([lesson],'learning','Chigiri-e').length,0);
 assert.equal(lesson.citations.length,2);
 assert.ok(lesson.twoMinuteExercise.instruction.includes('two tears'));
 assert.ok(lesson.tamilAudio.quickScript.every(s=>/[\u0b80-\u0bff]/.test(s)));
 assert.match(app,/showRecordingPending=\{\[[^\]]*'chigirie-torn-edge'\]\.includes\(lesson\.id\)\}/);
});
