/* COPY_BOOTSTRAP */ if(typeof module!=='undefined'&&module.exports)require('./app-copy.js');
(function(root){
const R=typeof module!=='undefined'&&module.exports?require('./tradingRules.config.js'):root.BantayRules;
function ema(values,n){let value=values[0],k=2/(n+1);for(const p of values.slice(1))value=p*k+value*(1-k);return value}
function analyze(rows,now=Date.now()){
 if(!Array.isArray(rows)||rows.length<R.analysis.minimumClosedBars+1)throw Error(globalThis.BantayCopy.internal('t_b46c99c9d214'));
 if(rows.some((r,i)=>!['t','o','h','l','c'].every(k=>Number.isFinite(r[k]))||r.l<=0||r.h<r.l||r.h<Math.max(r.o,r.c)||r.l>Math.min(r.o,r.c)||(i&&r.t-rows[i-1].t!==3600)))throw Error(globalThis.BantayCopy.internal('t_f96866ea70ff'));
 const live=rows.at(-1),age=now/1000-live.t;if(age < -120 || age>3720)throw Error(globalThis.BantayCopy.internal('t_b4660558bb0c'));
 const closed=rows.slice(0,-1),last=closed.at(-1),closes=closed.map(r=>r.c),fast=ema(closes,R.analysis.fastEma),slow=ema(closes,R.analysis.slowEma);
 const ranges=closed.slice(-R.analysis.atrPeriod).map((r,i)=>{const prev=closed[closed.length-R.analysis.atrPeriod-1+i].c;return Math.max(r.h-r.l,Math.abs(r.h-prev),Math.abs(r.l-prev))});
 const atr=ranges.reduce((a,b)=>a+b,0)/R.analysis.atrPeriod;if(!(atr>0))throw Error(globalThis.BantayCopy.internal('t_54415148221c'));
 const recent=closed.slice(-R.analysis.rangeBars),support=Math.min(...recent.map(r=>r.l)),resistance=Math.max(...recent.map(r=>r.h));
 const trend=last.c>fast&&fast>slow?'Bullish':last.c<fast&&fast<slow?'Bearish':globalThis.BantayCopy.raw('t_a4f732c71a5d');
 const scenarios=(trend==='Bullish'?['Long']:trend==='Bearish'?['Short']:['Long','Short']).map(direction=>{
  const s=direction==='Long'?1:-1,entry=direction==='Long'?Math.max(resistance,live.c)+atr*R.analysis.entryAtrOffset:Math.min(support,live.c)-atr*R.analysis.entryAtrOffset;
  const stop=direction==='Long'?Math.min(entry-atr*R.analysis.stopAtrMultiple,live.c-atr*R.analysis.stopMinimumAtrFraction):Math.max(entry+atr*R.analysis.stopAtrMultiple,live.c+atr*R.analysis.stopMinimumAtrFraction),distance=Math.abs(entry-stop),tp1=entry+s*distance,tp2=entry+s*distance*R.analysis.targetR;
  if(Math.min(entry,stop,tp1,tp2)<=0)return null;
  return {direction,entry,stop,tp1,tp2,zoneLow:entry-atr*R.analysis.entryAtrOffset,zoneHigh:entry+atr*R.analysis.entryAtrOffset};
 }).filter(Boolean);
 return {trend,fast,slow,atr,support,resistance,price:live.c,closedAt:(last.t+3600)*1000,expiresAt:(live.t+R.execution.suggestionHours*3600)*1000,scenarios};
}
function sizeScenario(s,{risk,capital,leverage,cost}){if(![risk,capital,leverage,cost].every(Number.isFinite)||risk<=0||capital<=0||risk>capital||leverage<1||leverage>R.leverage.legacyMaximum||cost<0||cost>R.execution.maxRoundTripCost)return null;const distance=Math.abs(s.entry-s.stop)/s.entry,notional=risk/(distance+cost),fees=notional*cost,margin=notional/leverage,reward1=notional*Math.abs(s.tp1-s.entry)/s.entry-fees,reward2=notional*Math.abs(s.tp2-s.entry)/s.entry-fees;return {notional,margin,fees,reward1,reward2,rr:reward2/risk,qty:notional/s.entry,feasible:margin<=capital&&reward2>0}}
const api={analyze,sizeScenario};if(typeof module!=='undefined'&&module.exports)module.exports=api;if(typeof window==='undefined'||typeof module==='undefined'||!module.exports)root.BantayAnalysis=api;
})(typeof globalThis!=='undefined'?globalThis:this);
