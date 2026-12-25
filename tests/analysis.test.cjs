const assert=require('node:assert/strict');
const {analyze,sizeScenario}=require('../dist/analysis-engine.js');
const now=Date.now(),hour=Math.floor(now/3600000)*3600;
function series(step){return Array.from({length:100},(_,i)=>{const c=200+i*step;return {t:hour-(99-i)*3600,o:c-.1,h:c+1,l:c-1,c}})}
for(const[step,trend,direction]of[[1,'Bullish','Long'],[-1,'Bearish','Short']]){const a=analyze(series(step),now);assert.equal(a.trend,trend);assert.equal(a.scenarios.length,1);const s=a.scenarios[0];assert.equal(s.direction,direction);if(step>0){assert(s.stop<a.price&&a.price<s.entry&&s.entry<s.tp1&&s.tp1<s.tp2)}else{assert(s.stop>a.price&&a.price>s.entry&&s.entry>s.tp1&&s.tp1>s.tp2)}const sized=sizeScenario(s,{risk:2,capital:200,leverage:2,cost:.002});assert(Math.abs(sized.notional*Math.abs(s.entry-s.stop)/s.entry+sized.fees-2)<1e-9);assert(Math.abs(Math.abs(s.tp2-s.entry)/Math.abs(s.entry-s.stop)-2)<1e-9);assert(sized.reward2/sized.rr===2)}
assert.equal(analyze(series(0),now).scenarios.length,2);
assert.throws(()=>analyze(series(1),now+7200000),/stale/);
const gap=series(1);gap[10].t-=1;assert.throws(()=>analyze(gap,now),/Invalid/);
const invalid=series(1);invalid[10].h=NaN;assert.throws(()=>analyze(invalid,now),/Invalid/);
assert.throws(()=>analyze([],now),/60 closed/);
assert.equal(sizeScenario(analyze(series(1),now).scenarios[0],{risk:201,capital:200,leverage:1,cost:0}),null);
console.log('PASS: bullish/bearish/range setups, entry/SL/TP ordering, cost-inclusive risk sizing, stale/gapped/invalid feeds, capital validation.');
