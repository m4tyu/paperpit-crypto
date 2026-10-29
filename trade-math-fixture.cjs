// Isolated accounting fixture for deterministic engine-math tests. Never accepted as a new cloud trade.
const E=require('./dist/training-engine.js');
module.exports=function legacyArm(s,p,now,id='legacy'){
 if(!['market','limit','breakout'].includes(p.trigger))throw Error('Unsupported trigger');
 if(p.trigger==='market'&&(!Number.isFinite(p.quoteAt)||now-p.quoteAt>15000||p.quoteAt>now+1000))throw Error('Quote expired');
 const t={id,asset:p.asset,direction:p.direction,entry:p.entry,stop:p.stop,target:p.target,tp1:p.tp1||null,risk:p.risk,leverage:p.leverage,cost:p.cost,thesis:p.thesis.trim(),balanceAtEntry:E.balance(s),...E.sizing({...p,capital:E.balance(s)}),createdAt:now,expiresAt:p.expiresAt,status:p.trigger==='market'?'active':p.trigger==='breakout'?'watching':'queued',trigger:p.trigger,zoneLow:p.zoneLow||p.entry,zoneHigh:p.zoneHigh||p.entry,cursor:Math.ceil(now/60000)*60,events:[{at:now,label:'Historical plan locked'}],review:null};
 if(p.trigger==='market')Object.assign(t,{quoteAt:p.quoteAt,quoteSource:'Kraken spot bid/ask snapshot',fill:p.entry,filledAt:now,cursor:Math.floor(now/60000)*60});
 s.trades.push(t);return t;
};
