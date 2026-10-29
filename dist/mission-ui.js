// One existing mission view, one shared open-trade selector, no new ledger state.
function openMissionTab(){location.hash='missions';route();$('missionHeading').focus({preventScroll:true})}
function buildMissionTab(){
 pageTitles.missions=Copy.arena.mission;
 const page=newElement('section','page');page.id='missions';page.hidden=true;
 const heading=newElement('h2','',Copy.arena.missions);heading.id='missionHeading';heading.tabIndex=-1;
 const back=newElement('a','button ghost',Copy.arena.back);back.href='#arena';
 page.append(heading,back,$('activePanel'));$('replay').before(page);
 for(const host of [document.querySelector('.sidebar nav'),$('mobileMoreDialog')]){const a=newElement('a','mission-nav',Copy.arena.mission);a.href='#missions';a.dataset.page='missions';host.append(a);if(host.id==='mobileMoreDialog')a.onclick=()=>host.close()}
 const bubble=newElement('a','open-trades-bubble');bubble.id='openTradesBubble';bubble.href='#missions';bubble.hidden=true;bubble.title=Copy.arena.bubbleTitle;
 const icon=newElement('span','mission-icon','◉');icon.setAttribute('aria-hidden','true');const badge=newElement('span','mission-count');badge.id='openTradesCount';badge.setAttribute('aria-hidden','true');bubble.append(icon,badge);document.body.append(bubble);
 const config=Rules.arenaUI.bubble;bubble.style.setProperty('--bubble-size',config.diameterPx+'px');bubble.style.setProperty('--bubble-gap',config.gapPx+'px');bubble.style.setProperty('--bubble-nav',config.mobileNavPx+'px');
 const original=renderActive;renderActive=function(){original();updateMissionBubble()};
 window.addEventListener('hashchange',()=>{updateMissionBubble();syncNavigation()});
 // Keep the default corner, moving aside when a page control occupies that space.
 // While a dialog is open its native top layer covers the dock; prevent focus behind it.
 new MutationObserver(updateMissionBubble).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 window.addEventListener('scroll',positionMissionBubble,{passive:true});window.addEventListener('resize',positionMissionBubble);document.addEventListener('focusin',positionMissionBubble);
 updateMissionBubble();
}
function updateMissionBubble(){const b=$('openTradesBubble');if(!b)return;const view=ArenaView.bubbleState(state.trades,E.OPEN,location.hash.slice(1)||'lobby',Rules.arenaUI.bubble);b.hidden=!view.visible||!!document.querySelector('dialog[open]');$('openTradesCount').textContent=view.count;b.setAttribute('aria-label',Copy.arena.bubble(view.count));document.body.classList.toggle('has-mission-bubble',!b.hidden);positionMissionBubble()}
function positionMissionBubble(){const b=$('openTradesBubble');if(!b||b.hidden)return;const c=Rules.arenaUI.bubble,size=c.diameterPx,gap=c.gapPx,nav=document.querySelector('.mobile-dock'),floor=nav&&getComputedStyle(nav).display!=='none'?nav.getBoundingClientRect().top:innerHeight;const rects=[...document.querySelectorAll('main button,main input,main select,main textarea,main summary,main a,.mobile-dock')].filter(el=>el.getClientRects().length).map(el=>el.getBoundingClientRect());const overlap=(x,y,r)=>x<r.right&&x+size>r.left&&y<r.bottom&&y+size>r.top;let spot;for(let y=floor-size-gap;y>=gap&&!spot;y-=size+gap){for(const x of [document.documentElement.clientWidth-size-gap,gap])if(!rects.some(r=>overlap(x,y,r))){spot={x,y};break}}if(!spot){b.style.visibility='hidden';return}b.style.visibility='';b.style.left=spot.x+'px';b.style.top=spot.y+'px';b.style.right='auto';b.style.bottom='auto'}
window.BantayMissionUI={open:openMissionTab};
buildMissionTab();
