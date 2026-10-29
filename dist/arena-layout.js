// Move the existing controls; their listeners and safety review remain intact.
const ArenaView=BantayArena;
function arenaDisclosure(id,title,children){const d=newElement('details','arena-disclosure');d.id=id;const summary=newElement('summary','',title);summary.setAttribute('aria-controls',id+'Body');const body=newElement('div','disclosure-body');body.id=id+'Body';body.append(...children);d.append(summary,body);try{d.open=sessionStorage.getItem('bantay-arena:'+id)==='open'}catch{}const sync=()=>{summary.setAttribute('aria-expanded',String(d.open));try{sessionStorage.setItem('bantay-arena:'+id,d.open?'open':'closed')}catch{}};d.addEventListener('toggle',sync);sync();return d}
function buildArenaLayout(){
 const arena=$('arena'),grid=arena.querySelector('.arena-grid'),analysis=arena.querySelector('.analysis-panel'),planner=arena.querySelector('.planner-panel'),old=$('arenaCharts');
 const marketHeading=old.querySelector('.section-heading');marketHeading.querySelector('h2').textContent=Copy.arena.market;marketHeading.querySelector('p').hidden=true;marketHeading.querySelector('.eyebrow').hidden=true;
 const coinCards=$('coinCards'),analysisHeading=$('coinTitle').closest('.section-heading'),chartTools=analysis.querySelector('.chart-tools'),coach=analysis.querySelector('.chart-coach'),layers=chartTools.querySelector('.chart-layers');
 const source=$('suggestions').nextElementSibling;
 const tutor=arenaDisclosure('chartTutor',Copy.arena.tutor,[layers,$('analysisSummary'),coach,source]);
 const suggestions=newElement('article','panel suggested-panel');suggestions.id='suggestedPanel';suggestions.append(newElement('h2','',Copy.arena.suggested),newElement('p','suggestion-warning',Copy.arena.disclaimer),$('scenarioLock'),$('suggestions'));
 analysis.replaceChildren(marketHeading,coinCards,analysisHeading,chartTools,analysis.querySelector('.chart-wrap'),$('chartNote'),$('candleReadout'));analysis.id='marketDetails';
 grid.replaceChildren(analysis,tutor,suggestions,planner);old.remove();
 const intro=arena.querySelector('.arena-primary'),gate=$('conceptGate');planner.insertBefore(intro,planner.firstChild);intro.after(gate);
 // Keep market/chart above the fold on phones without losing account or safety text.
 const context=arenaDisclosure('arenaContext',Copy.arena.contextLabel,[]);arena.append(context);
 function placeContext(){if(location.hash==='#arena'){context.querySelector('.disclosure-body').append(document.querySelector('.topbar'),document.querySelector('.paper-note'));document.body.dataset.arenaLayout='true'}else{const content=$('content'),strip=document.querySelector('.player-strip');content.insertBefore(document.querySelector('.topbar'),strip);content.insertBefore(document.querySelector('.paper-note'),strip);delete document.body.dataset.arenaLayout}}
 window.addEventListener('hashchange',placeContext);placeContext();
}
buildArenaLayout();
