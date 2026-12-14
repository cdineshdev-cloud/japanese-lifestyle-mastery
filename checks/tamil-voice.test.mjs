import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
const helper = app.match(/function selectTamilVoice\(voices: SpeechSynthesisVoice\[\]\) \{[\s\S]+?\n\}/)[0].replace(': SpeechSynthesisVoice[]','');
const select = vm.runInNewContext('('+helper+')');
test('choose genuine ta voices; cannot mistake an Indian English or Hindi voice for Tamil', () => {
 assert.equal(select([{lang:'en-IN'},{lang:'hi-IN'}]),undefined);
 assert.equal(select([{lang:'ta-SG'},{lang:'TA_in'}]).lang,'TA_in');
 assert.equal(select([{lang:'ta'}]).lang,'ta');
 assert.equal(select([{lang:'tampered'}]),undefined);
});
test('unavailable voice guards actual synthesis and transcript remains a separate action', () => {
 const action = app.slice(app.indexOf('const speakSentenceAt'),app.indexOf('const playLessonAudio'));
 assert.match(action,/if \(!taVoice\) \{[\s\S]+?transcript[\s\S]+?return;/);
 assert(action.indexOf('if (!taVoice)') < action.indexOf('new SpeechSynthesisUtterance'));
 assert.match(action,/utter\.voice = taVoice/);
 assert.match(app,/View Tamil Transcript/);
 assert.match(app,/Audio itself is not downloaded/);
 assert.doesNotMatch(app,/Cached Tamil audio script|Browser Tamil Speech Synthesis Fallback Active/);
});
