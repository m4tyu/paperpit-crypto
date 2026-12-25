const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const S=require('../dist/site-routing.js'),R=require('../dist/tradingRules.config.js');
const prefix=R.account.cachePrefix;
const storage=entries=>({length:entries.length,key:i=>entries[i][0],getItem:key=>entries.find(x=>x[0]===key)?.[1]});
test('legacy address transfers path, query and route to the official PaperPit host',()=>{
 assert.equal(S.target('https://bantay-crypto.vercel.app/?campaign=lesson#settings/missions'),'https://paperpit.vercel.app/?campaign=lesson#settings/missions');
 assert.equal(S.target('https://bantay-crypto.vercel.app/auth/callback?code=example'),'https://paperpit.vercel.app/auth/callback?code=example');
 for(const host of ['paperpit.vercel.app','127.0.0.1:4189','other.vercel.app','bantay-crypto.vercel.app.evil.test'])assert.equal(S.target('https://'+host+'/#arena'),null);
 assert.equal(S.target('https://bantay-crypto.vercel.app/?paperpit-recovery=1#settings'),null);
});
test('pending local account progress delays transfer without writing or removing data',()=>{
 assert.equal(S.pending(storage([])),false);
 assert.equal(S.pending(storage([[prefix+'a',JSON.stringify({pending:false})]])),false);
 assert.equal(S.pending(storage([[prefix+'a',JSON.stringify({pending:true})]])),true);
 assert.equal(S.pending(storage([['unrelated','broken']])),false);
 assert.equal(S.pending(storage([[prefix+'a','broken']])),true);
 assert.equal(S.pending({get length(){throw Error('denied')}}),true);
});
test('browser only redirects after pending progress is saved; denied storage fails safely',()=>{
 let saved=false,redirects=[];
 const context={URL,BantayRules:R,location:{href:'https://bantay-crypto.vercel.app/#arena',replace:x=>redirects.push(x)},localStorage:{length:1,key:()=>prefix+'qa',getItem:()=>JSON.stringify({pending:!saved})}};
 context.window=context;vm.createContext(context);vm.runInContext(fs.readFileSync('dist/site-routing.js','utf8'),context);
 assert.equal(redirects.length,0);saved=true;assert.equal(context.PaperPitSite.redirectIfSafe(),true);assert.deepEqual(redirects,['https://paperpit.vercel.app/#arena']);
 Object.defineProperty(context,'localStorage',{get(){throw Error('denied')}});assert.equal(context.PaperPitSite.redirectIfSafe(),false);
});
test('bubble stays at body root above header; actual header bounds are refreshed after launch',()=>{
 const drag=fs.readFileSync('dist/bubble-drag.js','utf8'),ui=fs.readFileSync('dist/mission-ui.js','utf8'),css=fs.readFileSync('dist/arena-layout.css','utf8');
 assert.match(ui,/document\.body\.append\(bubble\)/);assert.match(css,/z-index:var\(--z-mission-bubble\)/);
 assert(R.arenaUI.bubble.layer>40);assert.match(drag,/training-header'\)\?\.getBoundingClientRect\(\)\.bottom/);
 assert.match(ui,/layout:clampBubbleViewport/);assert.match(fs.readFileSync('src/cloud.js','utf8'),/BantayMissionUI\?\.layout\(\)/);
 assert.doesNotMatch(drag,/addEventListener\(['"]scroll/);
 assert.match(drag,/measure\.getBoundingClientRect\(\)\.height\|\|document\.documentElement\.clientHeight/);
});
