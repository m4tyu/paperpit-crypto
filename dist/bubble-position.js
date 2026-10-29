(function(root){
'use strict';
const valid=p=>!!p&&p.version===1&&['left','right'].includes(p.edge)&&Number.isFinite(p.ratio)&&p.ratio>=0&&p.ratio<=1;
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
function bounds(view,c){const size=Math.max(c.minimumTapPx,c.diameterPx),gap=c.gapPx,left=(view.safeLeft||0)+gap,right=Math.max(left,view.width-(view.safeRight||0)-gap-size),bottom=Math.max((view.safeTop||0)+gap,view.height-(view.safeBottom||0)-(view.navHeight||0)-gap-size),top=Math.min(bottom,(view.safeTop||0)+c.headerReservePx+gap);return {left,right,top,bottom,height:view.height,size}}
function clampPoint(point,b){return {x:clamp(point.x,b.left,b.right),y:clamp(point.y,b.top,b.bottom)}}
function restore(pref,b){const p=valid(pref)?pref:null,edge=p?.edge||'right';return {edge,...clampPoint({x:edge==='left'?b.left:b.right,y:p?p.ratio*b.height:b.bottom},b)}}
function snap(point,b){const p=clampPoint(point,b),edge=p.x-b.left<b.right-p.x?'left':'right';return {edge,x:edge==='left'?b.left:b.right,y:p.y}}
function resized(point,b){return {edge:point.edge,x:point.edge==='left'?b.left:b.right,y:clamp(point.y,b.top,b.bottom)}}
function moved(start,current,threshold){return (current.x-start.x)**2+(current.y-start.y)**2>threshold**2}
function encode(point,b){return {version:1,edge:point.edge,ratio:clamp(point.y/b.height,0,1)}}
function read(storage,key){try{const prefs=JSON.parse(storage.getItem(key)||'{}');return valid(prefs?.bubblePosition)?{version:1,edge:prefs.bubblePosition.edge,ratio:prefs.bubblePosition.ratio}:null}catch{return null}}
function write(storage,key,position){try{let prefs;try{prefs=JSON.parse(storage.getItem(key)||'{}')}catch{prefs={}}if(!prefs||typeof prefs!=='object'||Array.isArray(prefs))prefs={};if(position!=null&&!valid(position))return false;storage.setItem(key,JSON.stringify({...prefs,bubblePosition:position}));return true}catch{return false}}
const api={valid,bounds,clampPoint,restore,snap,resized,moved,encode,read,write};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.BantayBubblePosition=api;
})(typeof globalThis!=='undefined'?globalThis:this);
