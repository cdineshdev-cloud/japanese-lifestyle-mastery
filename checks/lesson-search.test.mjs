import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {lessonSearchKey,searchLessons} from '../src/lesson-search.ts';
const data=[{category:'skills',jpName:'Go-Fun-Mae Kōdō',kanji:'五分前行動',pronunciation:'go fun mae koo doo',title:{en:'Five minutes early',ta:'செயல்',tanglish:'Seekiram'},summary:{en:'buffer to prepare',ta:'முன்னதாக',tanglish:'konjam munnadi'},englishExplanation:'Use a reminder.'}];
test('search recognizes romanized macrons, surrounding/repeated space and original Japanese',()=>{
 for(const q of ['  KODO  ', 'ko\u0304do\u0304','  five  minutes ', '五分前','koo doo','reminder']) assert.deepEqual(searchLessons(data,'all',q),data);
 assert.deepEqual(searchLessons(data,'art','kodo'),[]);
 assert.deepEqual(searchLessons(data,'skills',' '),data);
});
test('Tamil stays intact while Tamil/Tanglish summaries are searchable',()=>{
 assert.equal(lessonSearchKey('கோ'),'கோ');
 assert.notEqual(lessonSearchKey('கோ'),lessonSearchKey('கெ'));
 for(const q of ['செயல்','முன்னதாக','konjam munnadi']) assert.deepEqual(searchLessons(data,'all',q),data);
 assert.deepEqual(searchLessons(data,'all','missing'),[]);
});
test('Explore integrates search with accessible input and filter state',()=>{
 const app=readFileSync(new URL('../src/App.tsx',import.meta.url),'utf8');
 assert.match(app,/searchLessons\(LESSONS, categoryFilter, searchQuery\)/);
 assert.match(app,/type="search"\s+aria-label={t.searchPlaceholder}/);
 assert.match(app,/aria-pressed={categoryFilter === c.id}/);
});
