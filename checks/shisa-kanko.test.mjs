import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {searchLessons} from '../src/lesson-search.ts';
test('Shisa Kankō is a searchable paper check without a false recording claim',()=>{
 const app=readFileSync(new URL('../src/App.tsx',import.meta.url),'utf8');
 const start=app.indexOf('\n  {\n    "id": "shisa-kanko-check-observed-label"');
 const close=app.indexOf('\n];',start);
 const next=app.indexOf('\n  {',start+1);
 const l=JSON.parse(app.slice(start,next<0||next>close?close:next).trim().replace(/,$/,''));
 assert.equal(searchLessons([l],'discipline','shisa kanko').length,1);
 assert.equal(searchLessons([l],'discipline','指差喚呼').length,1);
 assert.match(l.twoMinuteExercise.instruction,/not verified/);
 assert.match(l.limitations,/Paper practice only/);
 assert.match(l.scienceAndPsychology,/does not establish/);
 assert.equal(l.citations.length,2);
 assert.ok(l.tamilAudio.quickScript.every(s=>/[\u0b80-\u0bff]/.test(s)));
 assert.match(app,/showRecordingPending=\{\[[^\]]*'shisa-kanko-check-observed-label'[^\]]*\]\.includes\(lesson\.id\)\}/);
});
