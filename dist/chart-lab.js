// Paper market execution and the free, data-grounded visual tutor.
let marketQuote=null,pendingMarket=null,marketPreparing=false,chartTopic='trend',chartGeometry=null;
async function fetchQuote(asset){
 const started=Date.now(),r=await fetch(`https://api.kraken.com/0/public/Ticker?pair=${coins[asset].pair}`,{cache:'no-store',signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw Error('Current quote unavailable. No paper entry was opened.');
 const j=await r.json(),q=Object.values(j.result||{})[0],bid=Number(q?.b?.[0]),ask=Number(q?.a?.[0]);
 if(j.error?.length||!(bid>0&&ask>=bid)||Date.now()-started>8000)throw Error('Invalid or delayed bid/ask quote. Try again.');
 return {asset,bid,ask,at:Date.now()};
}
function updateEntryMode(){
 const immediate=$('trigger').value==='market';$('marketEntryTools').hidden=!immediate;$('entry').readOnly=immediate;$('expiry').disabled=immediate;
 $('entryModeHint').textContent=immediate?'Immediate paper entry uses a fresh buy ask / sell bid. Confirm the refreshed risk before opening.':$('trigger').value==='breakout'?'Wait for a future hourly close beyond entry, followed by a later holding retest.':'A limit plan waits for a future touch of your chosen price.';
 if(immediate&&!state.trades.some(t=>E.OPEN.includes(t.status)))$('lockPlan').textContent='Review immediate paper entry →';
}
async function prepareNow(direction){
 if(marketPreparing)return;marketPreparing=true;const asset=$('asset').value;
 try{const m=market[asset];if(!m?.analysis||Date.now()-m.fetched>120000)throw Error('Refresh chart data before preparing an entry.');
 const q=await fetchQuote(asset);if($('asset').value!==asset)throw Error('Coin changed. Prepare the new coin again.');
 const entry=direction==='Long'?q.ask:q.bid,sign=direction==='Long'?1:-1,d=m.analysis.atr*1.5;
 if(entry-sign*d<=0||entry+sign*d*2<=0)throw Error('ATR levels are invalid for this price.');
 marketQuote=q;loadedSuggestion=null;$('trigger').value='market';$('direction').value=direction;$('entry').value=entry.toFixed(6);$('stop').value=(entry-sign*d).toFixed(6);$('target').value=(entry+sign*d*2).toFixed(6);
 $('thesis').value=`${asset} ${direction}: immediate paper reference entry. Review the ${m.analysis.trend.toLowerCase()} hourly context; invalidate at the original SL. No breakout confirmation is required for this custom entry.`;
 ['checkRisk','checkStop','checkTrigger'].forEach(id=>$(id).checked=false);preview();toast('Fresh reference loaded. Review SL, TP, risk and checklist; then confirm separately.');
 }catch(e){toast(e.message)}finally{marketPreparing=false}
}
function checkPlan(p){
 const size=E.sizing(p);if(storageFailed||window.BantayCloud?.blocked)throw Error('Resolve the save issue before opening a mission.');
 if(state.trades.some(t=>E.OPEN.includes(t.status)))throw Error('Finish your current mission first.');
 if(size.margin>p.capital||size.hpDamage>E.health(state).hp||size.reward<=0)throw Error('Review available margin, HP and target reward.');
 if(!p.thesis||p.thesis.trim().length<10)throw Error('Explain your entry and invalidation.');return size;
}
async function reviewImmediate(p){
 const q=await fetchQuote(p.asset);p={...p,entry:p.direction==='Long'?q.ask:q.bid,quoteAt:q.at};
 const size=checkPlan(p);marketQuote=q;pendingMarket=p;$('entry').value=p.entry.toFixed(6);preview();
 $('marketEntryTitle').textContent=`${p.asset} · ${p.direction} now`;
 $('marketEntrySummary').innerHTML=`<div class="level-grid"><div><small>Paper reference fill</small><b>${cash(p.entry)}</b></div><div><small>Locked SL</small><b class="sl">${cash(p.stop)}</b></div><div><small>Full TP</small><b>${cash(p.target)}</b></div></div><p>Estimated net loss at SL: <strong>${cash(p.risk)} · −${size.hpDamage.toFixed(1)} HP</strong></p><p>Margin ${cash(size.margin)} · exposure ${cash(size.notional)}<br>Estimated net TP ${cash(size.reward)} · ${size.rr.toFixed(2)} reward/risk</p><p class="caption">Fresh Kraken spot ${p.direction==='Long'?'ask':'bid'} · ${pht(q.at)} PHT. Futures prices and real fills can differ. Your original SL/TP have not moved; sizing was recalculated for this entry.</p>`;
 $('marketEntryError').textContent='';if(!$('marketEntryDialog').open)$('marketEntryDialog').showModal();
}
$('planner').onsubmit=async e=>{
 e.preventDefault();const button=$('lockPlan');button.disabled=true;
 try{const p=readPlan(),m=market[p.asset];if(!m?.fetched||Date.now()-m.fetched>120000)throw Error('Refresh current market data before starting a mission.');
 if(!['checkTrigger','checkRisk','checkStop'].every(id=>$(id).checked))throw Error('Complete every pre-trade check.');
 if(p.trigger==='market'){await reviewImmediate(p);return}
 const latest=await fetchBars(p.asset,1);if(p.trigger==='limit'&&((p.direction==='Long'&&p.entry>latest.at(-1).c)||(p.direction==='Short'&&p.entry<latest.at(-1).c)))throw Error('Limit entry must be at/below current reference for Long, or at/above for Short.');
 await mutate(s=>E.arm(s,p));loadedSuggestion=null;toast('Plan locked. Waiting for your entry conditions.');$('activePanel').scrollIntoView({behavior:'smooth'});trackMission();
 }catch(err){toast(err.message)}finally{preview()}
};
$('confirmMarketEntry').onclick=async()=>{
 const button=$('confirmMarketEntry');if(!pendingMarket||button.disabled)return;button.disabled=true;
 try{if(Date.now()-pendingMarket.quoteAt>10000){await reviewImmediate(pendingMarket);$('marketEntryError').textContent='Quote refreshed. Review the updated price and risk, then confirm again.';return}
 const p=structuredClone(pendingMarket);await mutate(s=>E.arm(s,p));pendingMarket=null;loadedSuggestion=null;$('marketEntryDialog').close();toast('Paper position active. No real order was placed.');$('activePanel').scrollIntoView({behavior:'smooth'});trackMission();
 }catch(e){$('marketEntryError').textContent=e.message}finally{button.disabled=false;preview()}
};
for(const id of ['closeMarketEntry','cancelMarketEntry'])$(id).onclick=()=>{$('marketEntryDialog').close();pendingMarket=null};
$('marketEntryDialog').addEventListener('cancel',()=>{pendingMarket=null});
$('prepareLongNow').onclick=()=>prepareNow('Long');$('prepareShortNow').onclick=()=>prepareNow('Short');
const basePreview=preview;preview=function(){basePreview();updateEntryMode();updateChartLab()};
const baseAnalysis=renderAnalysis;renderAnalysis=function(){baseAnalysis();updateChartLab()};
function draftLevels(){const active=state.trades.find(t=>E.OPEN.includes(t.status)&&t.asset===selected);if(active)return {...active,capital:active.balanceAtEntry,planOrigin:'locked'};try{const p=readPlan();if(p.asset!==selected)return null;E.sizing(p);return p}catch{return null}}
function emaSeries(rows,n){let v=rows[0].c;return rows.map((r,i)=>({t:r.t,v:v=i?r.c*2/(n+1)+v*(1-2/(n+1)):r.c}))}
function updateChartLab(){
 const m=market[selected],svg=$('chart');if(!m?.analysis||!m.rows?.length){chartGeometry=null;$('chartLesson').textContent='Waiting for valid chart data. No analysis is invented.';return}
 const a=m.analysis,rows=m.rows.slice(-Number($('chartWindow').value)),plan=$('layerPlan').checked?draftLevels():null;
 const values=rows.flatMap(b=>[b.l,b.h]);if($('layerLevels').checked)values.push(a.support,a.resistance);if(plan)values.push(plan.entry,plan.stop,plan.target);
 const emas=[emaSeries(m.rows.slice(0,-1),20),emaSeries(m.rows.slice(0,-1),50)];
 if($('layerEma').checked)for(const series of emas)values.push(...series.filter(v=>v.t>=rows[0].t).map(v=>v.v));
 const lo=Math.min(...values),hi=Math.max(...values),pad=(hi-lo||1)*.15,y=v=>220-(v-lo+pad)/(hi-lo+2*pad)*195,dx=720/rows.length;
 let html='<rect width="840" height="280" fill="#101925"/>';
 for(let i=0;i<5;i++){const v=lo-pad+(hi-lo+pad*2)*i/4;html+=`<line x1="10" x2="735" y1="${y(v)}" y2="${y(v)}" stroke="#344153" stroke-dasharray="3 5"/><text x="743" y="${y(v)+4}" fill="#aabbd0" font-size="10">${price(v)}</text>`}
 const line=(v,label,color,dash='6 4')=>`<line x1="10" x2="735" y1="${y(v)}" y2="${y(v)}" stroke="${color}" stroke-dasharray="${dash}"/><text x="15" y="${y(v)-5}" fill="${color}" font-size="10">${label} ${price(v)}</text>`;
 if(plan){for(const [v,color]of[[plan.stop,'#e992a2'],[plan.target,'#8bd6c2']])html+=`<rect x="10" y="${Math.min(y(plan.entry),y(v))}" width="725" height="${Math.abs(y(plan.entry)-y(v))}" fill="${color}" opacity=".07"/>`}
 rows.forEach((b,i)=>{const x=18+i*dx,color=b.c>=b.o?'#8bd6c2':'#db929d',forming=i===rows.length-1;html+=`<g opacity="${forming?'.5':'1'}"><line x1="${x}" x2="${x}" y1="${y(b.h)}" y2="${y(b.l)}" stroke="${color}"/><rect x="${x-dx*.28}" y="${Math.min(y(b.o),y(b.c))}" width="${dx*.56}" height="${Math.max(1,Math.abs(y(b.o)-y(b.c)))}" fill="${color}"/></g>`});
 if($('layerEma').checked)emas.forEach((series,i)=>{const points=series.filter(v=>v.t>=rows[0].t).map(v=>`${18+rows.findIndex(r=>r.t===v.t)*dx},${y(v.v)}`).join(' ');html+=`<polyline points="${points}" fill="none" stroke="${i?'#bea7ef':'#f1cc86'}" stroke-width="1.8"/>`});
 if($('layerLevels').checked)html+=line(a.support,'SUPPORT','#6dbdc7')+line(a.resistance,'RESISTANCE','#e5a0ba');
 if(plan)html+=line(plan.entry,'ENTRY','#f1cc86')+line(plan.stop,'SL','#efa9ad')+line(plan.target,'TP','#8bd6c2');
 for(let i=0;i<rows.length;i+=Math.ceil(rows.length/4))html+=`<text x="${10+i*dx}" y="248" fill="#9aa9bd" font-size="9">${pht(rows[i].t*1000)}</text>`;
 html+='<text x="10" y="272" fill="#f1cc86" font-size="10">1H · EMA20 gold / EMA50 purple · last candle forming · PHT</text><g id="chartCrosshair"></g>';
 svg.setAttribute('viewBox','0 0 840 280');svg.innerHTML=html;chartGeometry={rows,dx,y};
 const stale=Date.now()-m.fetched>120000,closed=m.rows.at(-2);
 const lessons={trend:`<h4>① Follow the gold and purple lines</h4><p>Last closed price: <b>${cash(closed.c)}</b>. EMA20 (gold): <b>${cash(a.fast)}</b>; EMA50 (purple): <b>${cash(a.slow)}</b>. ${a.trend==='Bullish'?'Price > EMA20 > EMA50: upward alignment.':a.trend==='Bearish'?'Price < EMA20 < EMA50: downward alignment.':'These three are not aligned: the trend rule says mixed / ranging.'}</p><p>Moving averages summarize past prices and can lag. The faded last candle is still forming; it does not confirm the trend.</p>`,levels:`<h4>② Find the recent price boundaries</h4><p>Support <b>${cash(a.support)}</b> is the lowest low of the last 20 closed hourly candles. Resistance <b>${cash(a.resistance)}</b> is their highest high. Dashed cyan and pink lines mark them.</p><p>A touch does not prove a reversal. Breakout plans wait for a later close and retest; an immediate entry skips that confirmation.</p>`,risk:plan?`<h4>③ ${plan.planOrigin==='locked'?'Follow your locked mission':'Read your risk map before entering'}</h4><p>Gold entry <b>${cash(plan.entry)}</b>, red SL <b>${cash(plan.stop)}</b>, green TP <b>${cash(plan.target)}</b>. Red shading is the price distance at risk; green is the target distance.</p><p>The shading shows price distances, not success probability. Estimated net reward/risk: <b>${E.sizing(plan).rr.toFixed(2)}R</b> after your chosen costs. SL gaps can increase loss.</p>`:'<h4>③ Build a plan to reveal its risk map</h4><p>Load a suggested plan or prepare an immediate Long/Short. A valid entry, SL and TP for this coin will appear directly on the chart.</p>'};
 $('chartLesson').innerHTML=(stale?'<p class="notice-text">Chart snapshot is stale. Refresh before making a new plan.</p>':'')+lessons[chartTopic];
 const prompt=`Act as a patient Taglish paper-trading tutor. Analyze my attached annotated chart visually and cross-check against the supplied numbers. This is educational practice, not a request for a guaranteed signal.\n${selected}/USD, Kraken SPOT reference, 1-hour candles. Snapshot fetched ${new Date(m.fetched).toISOString()}; latest completed candle ends ${new Date(a.closedAt).toISOString()}. Last candle is forming. ${stale?'SNAPSHOT STALE.':'Data is a snapshot, not streaming ticks.'}\nClosed price ${closed.c}; EMA20 ${a.fast}; EMA50 ${a.slow}; ATR14 ${a.atr}; support20 ${a.support}; resistance20 ${a.resistance}; rule-based trend ${a.trend}.\n${plan?`My ${plan.planOrigin==='locked'?'locked paper':'draft'} ${plan.direction} plan: mode ${plan.trigger}, entry ${plan.entry}, SL ${plan.stop}, TP ${plan.target}, estimated net risk $${plan.risk}, chosen round-trip costs ${plan.cost*100}%, leverage ${plan.leverage}x. These are simulated levels, not a verified exchange fill.`:'No draft trade is selected.'}\nExplain: 1) observable trend and uncertainty; 2) support/resistance with visual references; 3) Long, Short and Wait scenarios with clear invalidation; 4) entry vs confirmation, SL, TP and net reward/risk; 5) one short lesson and a comprehension question. Identify numbers you cannot read; do not invent candles, probabilities, news, backtests or order-flow data. No automatic execution. If discussing news, verify separately with current web sources and timestamps. The chart cannot predict a guaranteed winner.`;
 // Keep an expanded manual AI prompt stable while the user is selecting it.
 if(document.activeElement!==$('chartPrompt'))$('chartPrompt').value=prompt;
}
for(const id of ['chartWindow','layerLevels','layerEma','layerPlan'])$(id).onchange=updateChartLab;
document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{chartTopic=b.dataset.topic;document.querySelectorAll('[data-topic]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(chartTopic==='trend')$('layerEma').checked=true;if(chartTopic==='levels')$('layerLevels').checked=true;if(chartTopic==='risk')$('layerPlan').checked=true;updateChartLab()});
function inspectCandle(event){if(!chartGeometry)return;const svg=$('chart'),r=svg.getBoundingClientRect(),x=(event.clientX-r.left)/r.width*840,i=Math.max(0,Math.min(chartGeometry.rows.length-1,Math.round((x-18)/chartGeometry.dx))),b=chartGeometry.rows[i];$('candleReadout').textContent=`${pht(b.t*1000)} PHT · O ${price(b.o)} · H ${price(b.h)} · L ${price(b.l)} · C ${price(b.c)}${i===chartGeometry.rows.length-1?' · forming, not confirmed':''}`;const px=18+i*chartGeometry.dx;$('chartCrosshair').innerHTML=`<line x1="${px}" x2="${px}" y1="15" y2="225" stroke="#e6c78e" stroke-dasharray="3 3"/>`}
$('chart').addEventListener('pointermove',inspectCandle);$('chart').addEventListener('click',inspectCandle);
$('copyChartPrompt').onclick=async()=>{try{await navigator.clipboard.writeText($('chartPrompt').value);toast('Prompt copied. Attach the downloaded chart in ChatGPT.')}catch{$('chartPrompt').focus();$('chartPrompt').select();toast('Select and copy the review prompt manually.')}};
$('exportChart').onclick=async()=>{try{
 const m=market[selected];if(!m?.analysis)throw Error('Load valid market data first.');updateChartLab();const svg=$('chart').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width','1680');svg.setAttribute('height','560');svg.querySelector('#chartCrosshair')?.remove();
 const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}),url=URL.createObjectURL(blob),img=new Image();
 try{await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('Chart image could not be created.'));img.src=url});const canvas=document.createElement('canvas');canvas.width=1680;canvas.height=700;const ctx=canvas.getContext('2d');ctx.fillStyle='#101925';ctx.fillRect(0,0,1680,700);ctx.fillStyle='#e6c78e';ctx.font='bold 26px sans-serif';ctx.fillText(`BANTAY · ${selected}/USD · KRAKEN SPOT · 1H`,30,40);ctx.fillStyle='#afc1d7';ctx.font='20px sans-serif';ctx.fillText(`Snapshot ${new Date(m.fetched).toISOString()} · last candle forming · paper training`,30,75);ctx.drawImage(img,0,100);ctx.fillText('Rule-based overlays · not an AI prediction · attach the copied review prompt for exact values',30,680);const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!png)throw Error('PNG export unavailable.');const out=URL.createObjectURL(png),link=document.createElement('a');link.href=out;link.download=`bantay-${selected}-chart-${Date.now()}.png`;link.click();setTimeout(()=>URL.revokeObjectURL(out),1000);toast('Annotated chart downloaded.')}finally{URL.revokeObjectURL(url)}
 }catch(e){toast(e.message)}};
