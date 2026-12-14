import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {searchLessons} from '../src/lesson-search.ts';
test('Genchi Genbutsu lesson is discoverable and only advertises supported narration',()=>{
 const app=readFileSync(new URL('../src/App.tsx',import.meta.url),'utf8');
 const start=app.indexOf('\n  {\n    "id": "genchi-genbutsu-observe-first"');
 const end=app.indexOf('\n];',start);
 const l=JSON.parse(app.slice(start,end));
 assert.equal(searchLessons([l],'skills','現地現物').length,1);
 assert.equal(searchLessons([l],'skills','genbutsu').length,1);
 assert.equal(searchLessons([l],'art','genbutsu').length,0);
 assert.match(l.mythVsReality.reality,/not why/);
 assert.match(l.twoMinuteExercise.instruction,/circle the hypothesis/);
 assert.equal(l.citations.length,1);
 assert.ok(l.tamilAudio.deepScript.every(s=>/[\u0b80-\u0bff]/.test(s)));
 assert.match(app,/showRecordingPending=\{\[[^\]]*'genchi-genbutsu-observe-first'\]\.includes\(lesson\.id\)\}/);
});
