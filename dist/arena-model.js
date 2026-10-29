(function(root){
'use strict';
// Read-only view models. Never mutate the trade ledger or invent price levels.
function openTrades(trades,statuses){return trades.filter(t=>statuses.includes(t.status))}
function bubbleState(trades,statuses,page,config){const count=openTrades(trades,statuses).length;return {count,visible:config.enabled&&count>0&&!config.hiddenPages.includes(page)}}
function suggestion(s,a,text,format){return {brief:[text.direction(s.direction),text.entry(format(s.entry)),text.exits(format(s.stop),format(s.tp2))],explanation:[text.source,text.context(a.trend,format(a.support),format(a.resistance),format(a.atr)),text.confirmation(s.direction,format(s.entry),format(s.tp1))]}}
function marketReference(asset,market,now,freshMs){const m=market[asset],price=m?.analysis?.price,fetched=m?.fetched;if(m?.error||!Number.isFinite(price)||price<=0||!Number.isFinite(fetched)||fetched<=0)return {price:null,fetched:null,status:'unavailable'};return {price,fetched,status:now>=fetched&&now-fetched<=freshMs?'fresh':'stale'}}
const api={openTrades,bubbleState,suggestion,marketReference};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.BantayArena=api;
})(typeof globalThis!=='undefined'?globalThis:this);
