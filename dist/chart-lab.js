// Paper market execution and the free, data-grounded visual tutor.
let marketQuote=null,pendingMarket=null,marketPreparing=false,chartTopic='trend',chartGeometry=null;
async function fetchQuote(asset){
 const started=Date.now(),r=await fetch(`/api/market?kind=quote&asset=${encodeURIComponent(asset)}`,{cache:'no-store',signal:AbortSignal.timeout(BantayRules.execution.fetchTimeoutMs)});
 if(!r.ok)throw Error(globalThis.BantayCopy.raw('t_f14a2f666f01'));
 const j=await r.json(),q=Object.values(j.result||{})[0],bid=Number(q?.b?.[0]),ask=Number(q?.a?.[0]);
 if(j.error?.length||!(bid>0&&ask>=bid)||Date.now()-started>BantayRules.execution.fetchTimeoutMs)throw Error(globalThis.BantayCopy.raw('t_48000ddf5732'));
 const at=Number(j._paperpit?.receivedAt);if(!Number.isFinite(at)||Date.now()-at>BantayRules.execution.quoteMaxMs||at>Date.now()+BantayRules.execution.quoteClockToleranceMs)throw Error(globalThis.BantayCopy.raw('t_48000ddf5732'));
 return {asset,bid,ask,at};
}
function updateEntryMode(){
 const immediate=$('trigger').value==='market';$('marketEntryTools').hidden=!immediate;$('entry').readOnly=immediate;$('expiry').disabled=immediate;
 $('entryModeHint').textContent=immediate?globalThis.BantayCopy.raw('t_31938f1136c4'):$('trigger').value==='breakout'?globalThis.BantayCopy.raw('t_bbf931d7bedc'):globalThis.BantayCopy.raw('t_7d4057ae1720');
 if(immediate&&!state.trades.some(t=>E.OPEN.includes(t.status)))$('lockPlan').textContent=globalThis.BantayCopy.raw('t_d6f2d0802959');
}
async function prepareNow(direction){
 if(marketPreparing)return;marketPreparing=true;const asset=$('asset').value;
 try{const m=market[asset];if(!m?.analysis||Date.now()-m.fetched>BantayRules.execution.marketFreshMs)throw Error(globalThis.BantayCopy.raw('t_7e068c96a0fa'));
 const q=await fetchQuote(asset);if($('asset').value!==asset)throw Error(globalThis.BantayCopy.raw('t_b0edd5bfee1c'));
 const entry=direction==='Long'?q.ask:q.bid,sign=direction==='Long'?1:-1,d=m.analysis.atr*BantayRules.analysis.stopAtrMultiple;
 if(entry-sign*d<=0||entry+sign*d*BantayRules.analysis.targetR<=0)throw Error(globalThis.BantayCopy.raw('t_f70942b31cfe'));
 marketQuote=q;loadedSuggestion=null;$('trigger').value='market';$('direction').value=direction;$('entry').value=entry.toFixed(6);$('stop').value=(entry-sign*d).toFixed(6);$('target').value=(entry+sign*d*BantayRules.analysis.targetR).toFixed(6);
 $('thesis').value=globalThis.BantayCopy.format('t_644ae74f0da1',asset,direction,m.analysis.trend.toLowerCase());
 ['checkRisk','checkStop','checkTrigger'].forEach(id=>$(id).checked=false);preview();toast(globalThis.BantayCopy.raw('t_d785512b393e'));
 }catch(e){toast(e.message)}finally{marketPreparing=false}
}
function checkPlan(p){
 const size=E.sizing(p);if(storageFailed||window.BantayCloud?.blocked)throw Error(globalThis.BantayCopy.raw('t_e529c3743c86'));
 if(state.trades.some(t=>E.OPEN.includes(t.status)))throw Error(globalThis.BantayCopy.raw('t_95d2a6ad7cb8'));
 if(size.margin>p.capital||size.hpDamage>E.health(state).hp||size.reward<=0)throw Error(globalThis.BantayCopy.raw('t_33a1c89b093a'));
 if(!p.thesis||p.thesis.trim().length<10)throw Error(globalThis.BantayCopy.raw('t_ccce56cc1e64'));return size;
}
async function reviewImmediate(p){
 const q=await fetchQuote(p.asset);p={...p,entry:p.direction==='Long'?q.ask:q.bid,quoteAt:q.at};
 const size=checkPlan(p);marketQuote=q;pendingMarket=p;$('entry').value=p.entry.toFixed(6);preview();
 $('marketEntryTitle').textContent=`${p.asset} · ${p.direction} now`;
 $('marketEntrySummary').innerHTML=globalThis.BantayCopy.format('t_afed2c118acd',cash(p.entry),cash(p.stop),cash(p.target),cash(p.risk),size.hpDamage.toFixed(1),cash(size.margin),cash(size.notional),cash(size.reward),size.rr.toFixed(2),p.direction==='Long'?'ask':'bid',pht(q.at));
 $('marketEntryError').textContent='';if(!$('marketEntryDialog').open)$('marketEntryDialog').showModal();
}
$('planner').onsubmit=async e=>{
 e.preventDefault();const button=$('lockPlan');button.disabled=true;
 try{const p=readPlan(),m=market[p.asset];if(!m?.fetched||Date.now()-m.fetched>BantayRules.execution.marketFreshMs)throw Error(globalThis.BantayCopy.raw('t_3651ee9158e7'));
 if(!['checkTrigger','checkRisk','checkStop'].every(id=>$(id).checked))throw Error(globalThis.BantayCopy.raw('t_61182c508958'));
 if(p.trigger==='market'){await reviewImmediate(p);return}
 const latest=await fetchBars(p.asset,1);if(p.trigger==='limit'&&((p.direction==='Long'&&p.entry>latest.at(-1).c)||(p.direction==='Short'&&p.entry<latest.at(-1).c)))throw Error(globalThis.BantayCopy.raw('t_1884c4a1b77c'));
 await mutate(s=>E.arm(s,p));loadedSuggestion=null;toast(globalThis.BantayCopy.raw('t_5fe17544f947'));if(window.BantayMissionUI)BantayMissionUI.open();else $('activePanel').scrollIntoView({behavior:'smooth'});trackMission();
 }catch(err){toast(err.message)}finally{preview()}
};
$('confirmMarketEntry').onclick=async()=>{
 const button=$('confirmMarketEntry');if(!pendingMarket||button.disabled)return;button.disabled=true;
 try{if(Date.now()-pendingMarket.quoteAt>10000){await reviewImmediate(pendingMarket);$('marketEntryError').textContent=globalThis.BantayCopy.raw('t_b6e908c8d7ea');return}
 const p=structuredClone(pendingMarket);await mutate(s=>E.arm(s,p));pendingMarket=null;loadedSuggestion=null;$('marketEntryDialog').close();toast(globalThis.BantayCopy.raw('t_23e6b67135a8'));if(window.BantayMissionUI)BantayMissionUI.open();else $('activePanel').scrollIntoView({behavior:'smooth'});trackMission();
 }catch(e){$('marketEntryError').textContent=e.message}finally{button.disabled=false;preview()}
};
for(const id of ['closeMarketEntry','cancelMarketEntry'])$(id).onclick=()=>{$('marketEntryDialog').close();pendingMarket=null};
$('marketEntryDialog').addEventListener('cancel',()=>{pendingMarket=null});
$('prepareLongNow').onclick=()=>prepareNow('Long');$('prepareShortNow').onclick=()=>prepareNow('Short');
const basePreview=preview;preview=function(){basePreview();updateEntryMode();updateChartLab()};
const baseAnalysis=renderAnalysis;renderAnalysis=function(){baseAnalysis();updateChartLab()};
function draftLevels(){const active=state.trades.find(t=>E.OPEN.includes(t.status)&&t.asset===selected);if(active)return {...active,capital:active.balanceAtEntry,planOrigin:'locked'};try{const p=readPlan();if(p.asset!==selected)return null;E.sizing(p);return p}catch{return null}}
function emaSeries(rows,n){let v=rows[0].c;return rows.map((r,i)=>({t:r.t,v:v=i?r.c*2/(n+1)+v*(1-2/(n+1)):r.c}))}
// Keep existing candle/indicator calculations; adapt SVG geometry, not font scale.
function fitChartLabels(svg,rows){
 const cfg=BantayRules.homeUI.chart,legacyWidth=840,width=Math.max(cfg.minimumWidth,svg.getBoundingClientRect().width||cfg.minimumWidth),scale=width/legacyWidth,colors=getComputedStyle(document.documentElement),map={'#101925':'--chart-surface','#344153':'--chart-grid','#aabbd0':'--chart-axis','#9aa9bd':'--chart-axis','#8bd6c2':'--chart-gain','#db929d':'--chart-loss','#6dbdc7':'--chart-support','#e5a0ba':'--chart-resistance','#e992a2':'--chart-loss','#efa9ad':'--chart-loss','#f1cc86':'--chart-fast','#bea7ef':'--chart-slow'};
 for(const node of svg.querySelectorAll('*')){for(const attr of ['x','x1','x2','width']){const n=Number(node.getAttribute(attr));if(node.hasAttribute(attr)&&Number.isFinite(n))node.setAttribute(attr,n*scale)}if(node.hasAttribute('points'))node.setAttribute('points',node.getAttribute('points').split(' ').map(pair=>{const[x,y]=pair.split(',');return `${Number(x)*scale},${y}`}).join(' '));for(const attr of ['stroke','fill']){const token=map[node.getAttribute(attr)];if(token)node.setAttribute(attr,colors.getPropertyValue(token).trim())}}
 const texts=[...svg.querySelectorAll('text')],axis=texts.filter(n=>Number(n.getAttribute('x'))>width*.85),times=texts.filter(n=>n.getAttribute('y')==='248'),levels=texts.filter(n=>/^(SUPPORT|RESISTANCE|ENTRY|SL|TP) /.test(n.textContent));
 for(const n of texts){n.setAttribute('font-size',cfg.minimumLabelPx);if(axis.includes(n)||levels.includes(n))n.textContent=n.textContent.replace(/[\d,]+\.\d+/g,value=>Number(value.replaceAll(',','')).toLocaleString('en-US',{minimumFractionDigits:cfg.labelDecimals,maximumFractionDigits:cfg.labelDecimals}))}axis.forEach((n,i)=>{if(i%2)n.remove();else{n.setAttribute('x',width-4);n.setAttribute('text-anchor','end')}});
 times.forEach((n,i)=>{if(i>=cfg.maxTicks){n.remove();return}const k=Math.round(i/(cfg.maxTicks-1)*(rows.length-1));n.setAttribute('x',i===0?4:i===cfg.maxTicks-1?width-4:width/2);n.setAttribute('text-anchor',i===0?'start':i===cfg.maxTicks-1?'end':'middle');n.textContent=new Intl.DateTimeFormat('en-PH',{timeZone:'Asia/Manila',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(rows[k].t*1000)});
 const occupied=[];for(const n of levels.sort((a,b)=>Number(a.getAttribute('y'))-Number(b.getAttribute('y')))){let y=Math.max(12,Math.min(228,Number(n.getAttribute('y'))));if(occupied.length)y=Math.max(y,occupied.at(-1)+cfg.labelGapPx);occupied.push(y);n.setAttribute('y',y);n.setAttribute('paint-order','stroke');n.setAttribute('stroke',colors.getPropertyValue('--chart-surface').trim());n.setAttribute('stroke-width','3');n.setAttribute('stroke-linejoin','round')}
 const legend=texts.find(n=>n.getAttribute('y')==='272');if(legend){let caption=$('chartLegend');if(!caption){caption=document.createElement('p');caption.id='chartLegend';caption.className='caption';svg.closest('.chart-wrap').after(caption)}caption.textContent=legend.textContent;legend.remove()}
 svg.setAttribute('viewBox',`0 0 ${width} 260`);chartGeometry={...chartGeometry,width,dx:chartGeometry.dx*scale,startX:18*scale};
}
function updateChartLab(){
 const m=market[selected],svg=$('chart');if(!m?.analysis||!m.rows?.length){chartGeometry=null;$('chartLesson').textContent=globalThis.BantayCopy.raw('t_0d5d56d179ff');return}
 const a=m.analysis,rows=m.rows.slice(-Number($('chartWindow').value)),plan=$('layerPlan').checked?draftLevels():null;
 const values=rows.flatMap(b=>[b.l,b.h]);if($('layerLevels').checked)values.push(a.support,a.resistance);if(plan)values.push(plan.entry,plan.stop,plan.target);
 const emas=[emaSeries(m.rows.slice(0,-1),BantayRules.analysis.fastEma),emaSeries(m.rows.slice(0,-1),BantayRules.analysis.slowEma)];
 if($('layerEma').checked)for(const series of emas)values.push(...series.filter(v=>v.t>=rows[0].t).map(v=>v.v));
 const lo=Math.min(...values),hi=Math.max(...values),pad=(hi-lo||1)*.15,y=v=>220-(v-lo+pad)/(hi-lo+2*pad)*195,dx=720/rows.length;
 let html=globalThis.BantayCopy.raw('t_66784396e6a1');
 for(let i=0;i<5;i++){const v=lo-pad+(hi-lo+pad*2)*i/4;html+=globalThis.BantayCopy.format('t_41c7c99568cd',y(v),y(v),y(v)+4,price(v))}
 const line=(v,label,color,dash=globalThis.BantayCopy.raw('t_32652af05f28'))=>globalThis.BantayCopy.format('t_1ed56f1152ba',y(v),y(v),color,dash,y(v)-5,color,label,price(v));
 if(plan){for(const [v,color]of[[plan.stop,'#e992a2'],[plan.target,'#8bd6c2']])html+=globalThis.BantayCopy.format('t_e838b2ab3d19',Math.min(y(plan.entry),y(v)),Math.abs(y(plan.entry)-y(v)),color)}
 rows.forEach((b,i)=>{const x=18+i*dx,color=b.c>=b.o?'#8bd6c2':'#db929d',forming=i===rows.length-1;html+=globalThis.BantayCopy.format('t_29c1192a0944',forming?'.5':'1',x,x,y(b.h),y(b.l),color,x-dx*.28,Math.min(y(b.o),y(b.c)),dx*.56,Math.max(1,Math.abs(y(b.o)-y(b.c))),color)});
 if($('layerEma').checked)emas.forEach((series,i)=>{const points=series.filter(v=>v.t>=rows[0].t).map(v=>`${18+rows.findIndex(r=>r.t===v.t)*dx},${y(v.v)}`).join(globalThis.BantayCopy.raw('t_654e0aaee80e'));html+=globalThis.BantayCopy.format('t_3be91f9e5896',points,i?'#bea7ef':'#f1cc86')});
 if($('layerLevels').checked)html+=line(a.support,'SUPPORT','#6dbdc7')+line(a.resistance,'RESISTANCE','#e5a0ba');
 if(plan)html+=line(plan.entry,'ENTRY','#f1cc86')+line(plan.stop,'SL','#efa9ad')+line(plan.target,'TP','#8bd6c2');
 for(let i=0;i<rows.length;i+=Math.ceil(rows.length/4))html+=globalThis.BantayCopy.format('t_144a46ecb1ae',10+i*dx,pht(rows[i].t*1000));
 html+=globalThis.BantayCopy.raw('t_55b2fe2f517e');
 svg.setAttribute('viewBox',globalThis.BantayCopy.raw('t_b48156cd303c'));svg.innerHTML=html;chartGeometry={rows,dx,y};fitChartLabels(svg,rows);
 const stale=Date.now()-m.fetched>BantayRules.execution.marketFreshMs,closed=m.rows.at(-2);
 const lessons={trend:globalThis.BantayCopy.format('t_36a3a91df3d3',cash(closed.c),cash(a.fast),cash(a.slow),a.trend==='Bullish'?globalThis.BantayCopy.raw('t_0178b9afe3a0'):a.trend==='Bearish'?globalThis.BantayCopy.raw('t_0ddb5987def2'):globalThis.BantayCopy.raw('t_27b497b89f27')),levels:globalThis.BantayCopy.format('t_46efa04c23c9',cash(a.support),cash(a.resistance)),risk:plan?globalThis.BantayCopy.format('t_fc0a3b3b852e',plan.planOrigin==='locked'?globalThis.BantayCopy.raw('t_25146109f64f'):globalThis.BantayCopy.raw('t_c91ead40654b'),cash(plan.entry),cash(plan.stop),cash(plan.target),E.sizing(plan).rr.toFixed(2)):globalThis.BantayCopy.raw('t_8ff52e12d18c')};
 $('chartLesson').innerHTML=(stale?globalThis.BantayCopy.raw('t_8531ce5ce766'):'')+lessons[chartTopic];
 const prompt=globalThis.BantayCopy.format('t_e14ee9a436ad',selected,new Date(m.fetched).toISOString(),new Date(a.closedAt).toISOString(),stale?globalThis.BantayCopy.raw('t_7321b0eb40d5'):globalThis.BantayCopy.raw('t_4add7741e3c7'),closed.c,a.fast,a.slow,a.atr,a.support,a.resistance,a.trend,plan?globalThis.BantayCopy.format('t_2d1b92484f41',plan.planOrigin==='locked'?globalThis.BantayCopy.raw('t_4deef05c88fe'):'draft',plan.direction,plan.trigger,plan.entry,plan.stop,plan.target,plan.risk,plan.cost*100,plan.leverage):globalThis.BantayCopy.raw('t_9cfd3e6dd7f5'));
 // Keep an expanded manual AI prompt stable while the user is selecting it.
 if(document.activeElement!==$('chartPrompt'))$('chartPrompt').value=prompt;
}
for(const id of ['chartWindow','layerLevels','layerEma','layerPlan'])$(id).onchange=updateChartLab;
document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{chartTopic=b.dataset.topic;document.querySelectorAll('[data-topic]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(chartTopic==='trend')$('layerEma').checked=true;if(chartTopic==='levels')$('layerLevels').checked=true;if(chartTopic==='risk')$('layerPlan').checked=true;updateChartLab()});
function inspectCandle(event){if(!chartGeometry)return;const svg=$('chart'),r=svg.getBoundingClientRect(),x=(event.clientX-r.left)/r.width*chartGeometry.width,i=Math.max(0,Math.min(chartGeometry.rows.length-1,Math.round((x-chartGeometry.startX)/chartGeometry.dx))),b=chartGeometry.rows[i];$('candleReadout').textContent=globalThis.BantayCopy.format('t_a81a00fb4c6b',pht(b.t*1000),price(b.o),price(b.h),price(b.l),price(b.c),i===chartGeometry.rows.length-1?globalThis.BantayCopy.raw('t_53b9c2904a11'):'');const px=chartGeometry.startX+i*chartGeometry.dx;$('chartCrosshair').innerHTML=globalThis.BantayCopy.format('t_960afc8ca1e8',px,px)}
$('chart').addEventListener('pointermove',inspectCandle);$('chart').addEventListener('click',inspectCandle);
$('copyChartPrompt').onclick=async()=>{try{await navigator.clipboard.writeText($('chartPrompt').value);toast(globalThis.BantayCopy.raw('t_8d89e827bf2a'))}catch{$('chartPrompt').focus();$('chartPrompt').select();toast(globalThis.BantayCopy.raw('t_9be41c79ff1a'))}};
$('exportChart').onclick=async()=>{try{
 const m=market[selected];if(!m?.analysis)throw Error(globalThis.BantayCopy.raw('t_f27d88d84b0a'));updateChartLab();const svg=$('chart').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');const exportConfig=Rules.homeUI.chart,exportWidth=exportConfig.exportWidth,exportHeight=Math.round(exportWidth*svg.viewBox.baseVal.height/svg.viewBox.baseVal.width);svg.setAttribute('width',exportWidth);svg.setAttribute('height',exportHeight);svg.querySelector('#chartCrosshair')?.remove();
 const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}),url=URL.createObjectURL(blob),img=new Image();
 try{await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error(globalThis.BantayCopy.raw('t_3e9743cf3b3a')));img.src=url});const canvas=document.createElement('canvas');canvas.width=exportWidth;canvas.height=exportHeight+exportConfig.exportHeaderPx+exportConfig.exportFooterPx;const ctx=canvas.getContext('2d');ctx.fillStyle='#101925';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#e6c78e';ctx.font=globalThis.BantayCopy.raw('t_b24685d24134');ctx.fillText(globalThis.BantayCopy.format('t_f4eb80b5eac4',selected),30,40);ctx.fillStyle='#afc1d7';ctx.font=globalThis.BantayCopy.raw('t_18b5f582b677');ctx.fillText(globalThis.BantayCopy.format('t_71ec09372437',new Date(m.fetched).toISOString()),30,75);ctx.drawImage(img,0,exportConfig.exportHeaderPx);ctx.fillText($('chartLegend')?.textContent||'',30,canvas.height-exportConfig.exportFooterPx/2);ctx.fillText(globalThis.BantayCopy.raw('t_0c92828c4c9f'),30,canvas.height-20);const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!png)throw Error(globalThis.BantayCopy.raw('t_0a863a8b19aa'));const out=URL.createObjectURL(png),link=document.createElement('a');link.href=out;link.download=`paperpit-${selected}-chart-${Date.now()}.png`;link.click();setTimeout(()=>URL.revokeObjectURL(out),1000);toast(globalThis.BantayCopy.raw('t_bd89133097fb'))}finally{URL.revokeObjectURL(url)}
 }catch(e){toast(e.message)}};
