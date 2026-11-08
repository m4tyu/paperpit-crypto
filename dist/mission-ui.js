// One existing mission view, one shared open-trade selector, no new ledger state.
function openMissionTab(){location.hash='settings/missions';route();$('missionHeading').focus({preventScroll:true})}
function buildMissionTab(){
 pageTitles.missions=Copy.arena.mission;
 const page=newElement('section','page');page.id='missions';page.hidden=true;
 const heading=newElement('h2','',Copy.arena.missions);heading.id='missionHeading';heading.tabIndex=-1;
 const back=newElement('a','button ghost',Copy.arena.back);back.href='#arena';
 page.append(heading,back,$('activePanel'));$('replay').before(page);
 for(const host of [document.querySelector('.sidebar nav'),$('mobileMoreDialog')]){const a=newElement('a','mission-nav',Copy.arena.mission);a.href='#missions';a.dataset.page='missions';host.append(a);if(host.id==='mobileMoreDialog')a.onclick=()=>host.close()}
 const bubble=newElement('a','open-trades-bubble');bubble.id='openTradesBubble';bubble.href='#settings/missions';bubble.hidden=true;bubble.title=Copy.arena.bubbleTitle;
 const icon=newElement('span','mission-icon','◉');icon.setAttribute('aria-hidden','true');const badge=newElement('span','mission-count');badge.id='openTradesCount';badge.setAttribute('aria-hidden','true');bubble.append(icon,badge);document.body.append(bubble);
 initializeBubblePosition(bubble);
 const original=renderActive;renderActive=function(){original();updateMissionBubble()};
 window.addEventListener('hashchange',()=>{updateMissionBubble();syncNavigation()});
 // Dialog visibility only; it must never change the stored position.
 new MutationObserver(updateMissionBubble).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 updateMissionBubble();
}
function updateMissionBubble(){const b=$('openTradesBubble');if(!b)return;const view=ArenaView.bubbleState(state.trades,E.OPEN,location.hash.includes('settings/missions')?'missions':location.hash.slice(1)||'lobby',Rules.arenaUI.bubble);b.hidden=!view.visible||!!document.querySelector('dialog[open]');$('openTradesCount').textContent=view.count;b.setAttribute('aria-label',Copy.arena.bubble(view.count));document.body.classList.toggle('has-mission-bubble',!b.hidden)}
window.BantayMissionUI={open:openMissionTab,layout:clampBubbleViewport};
buildMissionTab();
