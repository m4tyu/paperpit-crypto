(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports,R=node?require('./tradingRules.config.js'):root.BantayRules,E=node?require('./training-engine.js'):root.BantayTraining,H=node?require('./header-model.js'):root.BantayHeaderModel;
function sentiment(trend){return trend==='Bullish'?{kind:'gain',icon:'↑',key:'bullish'}:trend==='Bearish'?{kind:'loss',icon:'↓',key:'bearish'}:{kind:'neutral',icon:'↔',key:'neutral'}}
function watch(symbol,market,now=Date.now()){
 const m=market[symbol];if(!m)return {symbol,status:'loading',points:[],price:null,change:null};if(m.error||!m.analysis||!m.rows?.length)return {symbol,status:'error',points:[],price:null,change:null};
 const rows=m.rows,latest=rows.at(-1),target=latest.t-R.homeUI.changeHours*3600,base=rows.find(r=>r.t===target),stale=now-m.fetched>R.execution.marketFreshMs||now>latest.t*1000+R.homeUI.candleHours*3600000+R.execution.marketFreshMs;
 return {symbol,status:stale?'stale':'fresh',price:m.analysis.price,change:base?(latest.c/base.c-1)*100:null,points:rows.filter(r=>r.t>=target).map(r=>r.c),fetched:m.fetched,candleAt:latest.t*1000,sentiment:sentiment(m.analysis.trend)};
}
function portfolio(s,market={},now=Date.now()){
 const closed=s.trades.filter(t=>t.status==='closed'&&Number.isFinite(t.pnl)&&Number.isFinite(t.closedAt)).slice().sort((a,b)=>a.closedAt-b.closedAt||a.id.localeCompare(b.id));let balance=s.baseBalance;const history=closed.length?[balance]:[];for(const t of closed){balance+=t.pnl;history.push(balance)}
 const open=s.trades.filter(t=>E.OPEN.includes(t.status)),wallet=H.wallet(s,market,now);
 return {balance:E.balance(s),realized:closed.reduce((n,t)=>n+t.pnl,0),history,closed:closed.length,wins:closed.filter(t=>t.pnl>0).length,losses:closed.filter(t=>t.pnl<0).length,flat:closed.filter(t=>t.pnl===0).length,open:open.length,unrealized:wallet.unrealized,slot:open.length?'positions':'learn'};
}
function points(values){if(values.length<2||!values.every(Number.isFinite))return '';const c=R.homeUI.sparkline,min=Math.min(...values),range=Math.max(...values)-min;return values.map((v,i)=>`${(i/(values.length-1)*c.width).toFixed(2)},${(range?c.padding+(1-(v-min)/range)*(c.height-2*c.padding):c.height/2).toFixed(2)}`).join(' ')}
function introIndex(index,delta){return Math.max(0,Math.min(R.introduction.screens-1,index+delta))}
function swipe(start,end){return Math.abs(end-start)<R.introduction.swipeThresholdPx?0:end<start?1:-1}
function optOut(initial,checked,action){return action==='escape'||initial===checked?null:checked}
const api={watch,portfolio,points,sentiment,introIndex,swipe,optOut};if(node)module.exports=api;else root.PaperPitHomeModel=api;
})(globalThis);
