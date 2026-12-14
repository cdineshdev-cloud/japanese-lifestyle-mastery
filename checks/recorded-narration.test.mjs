import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {candidate,scriptPayload,sha256Bytes,verifyRecording} from '../src/recording-gate.ts';
const enc=new TextEncoder(), buf=s=>enc.encode(s).buffer;
const lines=['சோதனை உரை.'], id='safe-example', mode='quick';
const scriptSha256=await sha256Bytes(buf(scriptPayload(id,mode,lines)));
const body=buf('not real audio: test integrity bytes only');
const audioSha256=await sha256Bytes(body);
const entry={version:1,lessonId:id,mode,file:`narration/${id}-${mode}-${audioSha256}.mp3`,bytes:body.byteLength,duration:1,scriptSha256,audioSha256,reviewId:'review-test'};
const review={id:'review-test',lessonId:id,mode,decision:'approved',independent:true,checkedScriptSha256:scriptSha256,checkedAudioSha256:audioSha256};
test('entry is never approved without exact independent receipt',()=>{
 assert.equal(candidate(id,mode,entry),undefined);
 assert.equal(candidate(id,'deep',entry,review),undefined);
 assert.equal(candidate(id,mode,entry,{...review,independent:false}),undefined);
 assert.equal(candidate(id,mode,entry,{...review,checkedAudioSha256:'0'.repeat(64)}),undefined);
 assert.equal(candidate(id,mode,{...entry,file:'//other.test/x.mp3'},review),undefined);
 assert.equal(candidate(id,mode,entry,review),entry);
});
const base=new URL('https://example.test/sub/'), signal=new AbortController().signal;
test('exact versioned script and reviewed bytes must both verify',async()=>{
 const mock=async url=>{assert.equal(url.href,new URL(entry.file,base).href);return new Response(body)};
 assert.equal((await verifyRecording(entry,lines,base,signal,mock)).size,body.byteLength);
 await assert.rejects(verifyRecording(entry,['மாற்றம்'],base,signal,()=>assert.fail('stale script must not fetch')),/Script changed/);
 await assert.rejects(verifyRecording(entry,lines,base,signal,async()=>new Response(new Uint8Array(body.byteLength))),/digest mismatch/);
 await assert.rejects(verifyRecording(entry,lines,base,signal,async()=>new Response(new Uint8Array(body.byteLength+1))),/exceeds/);
});
test('empty manifest/receipt preserve the browser transcript path; native controls fit mobile width',()=>{
 const read=p=>readFileSync(new URL('../src/'+p,import.meta.url),'utf8');
 assert.match(read('recorded-narration-manifest.ts'),/= \{\};/);
 assert.match(read('recorded-narration-reviews.ts'),/= \{\};/);
 const p=read('RecordedNarration.tsx'), a=read('App.tsx');
 assert.match(p,/if \(!current\) return showRecordingPending/);
 assert.match(p,/<audio[^>]+max-w-full w-full[^>]+controls/);
 assert.match(a,/View Tamil Transcript/);
});
