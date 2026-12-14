import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
const raw=readFileSync(new URL('../public/sw.js',import.meta.url),'utf8');
const origin='https://example.test/habits/';
function harness(){
 const handlers={},store=new Map(),removed=[],assets=[];
 let offline=false;
 const cache={addAll:async urls=>{assets.push(...urls);for(const url of urls)store.set(url,new Response('asset'));},put:async(k,v)=>{store.set(k?.url??k,v);},match:async(k)=>store.get(k?.url??k)};
 const self={registration:{scope:origin},clients:{claim:async()=>{}},skipWaiting:async()=>{},addEventListener:(name,fn)=>{handlers[name]=fn;}};
 const fetch=async(req)=>{if(offline)throw Error('offline');const u=req.url??req;return new Response(u.endsWith('index.html')?'<script src="./assets/app.js"></script><link href="assets/app.css" rel="stylesheet">':'latest HTML',{headers:{'content-type':'text/html'}});};
 vm.runInNewContext(raw,{self,caches:{open:async()=>cache,keys:async()=>['jlm-pwa-v1','jlm-pwa-v2','other-app-cache'],delete:async k=>removed.push(k)},fetch,URL,Response});
 async function life(name){let p;handlers[name]({waitUntil:x=>{p=x}});await p;}
 function request(path,mode='cors'){let response;handlers.fetch({request:{url:new URL(path,origin).href,mode,method:'GET'},respondWith:x=>{response=x}});return response;}
 return {life,request,assets,removed,setOffline:()=>{offline=true}};
}
test('precache the built shell and replace only our old caches',async()=>{
 const h=harness();await h.life('install');await h.life('activate');
 assert.deepEqual(h.removed,['jlm-pwa-v1']);
 assert(h.assets.includes(origin+'assets/app.js'));assert(h.assets.includes(origin+'assets/app.css'));
});
test('prefer fresh online navigation then serve the installed page offline',async()=>{
 const h=harness();await h.life('install');
 assert.equal(await (await h.request('lesson','navigate')).text(),'latest HTML');
 h.setOffline();assert.match(await (await h.request('lesson','navigate')).text(),/app\.js/);
 assert.equal(await (await h.request('assets/app.js')).text(),'asset');
 await assert.rejects(h.request('assets/not-cached.js'),/offline/);
 assert.equal(h.request('https://another.test/remote'),undefined);
 assert.equal(h.request('unrelated.json'),undefined);
});
