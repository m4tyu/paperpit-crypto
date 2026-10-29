// A single app-root position store. Never reads page geometry or handles scroll.
const BubblePosition=BantayBubblePosition;
let bubblePoint=null,bubbleDrag=null,bubbleSuppressClick=false,bubbleKeyboardMoved=false,bubbleSnapTimer=null;
function readBubblePosition(){try{return BubblePosition.read(localStorage,Rules.uxStorageKey)}catch{return null}}
let bubbleSavedPreference=JSON.stringify(readBubblePosition());
function initializeBubblePosition(bubble){
 const config=Rules.arenaUI.bubble,size=Math.max(config.minimumTapPx,config.diameterPx);
 for(const[name,value]of Object.entries({'--bubble-size':size+'px','--bubble-gap':config.gapPx+'px','--bubble-rail':(size+config.gapPx*2)+'px','--bubble-snap-duration':config.snapDurationMs+'ms','--bubble-drag-scale':String(config.dragScale)}))document.documentElement.style.setProperty(name,value);
 // This sibling measures stable height/safe areas without creating an ancestor
 // containing block for the fixed bubble itself.
 const measure=newElement('div','bubble-viewport-measure');measure.id='bubbleViewportMeasure';measure.setAttribute('aria-hidden','true');document.body.append(measure);
 bubble.setAttribute('aria-description',Copy.bubble.help);
 bubblePoint=BubblePosition.restore(readBubblePosition(),bubbleBounds());paintBubblePosition();
 attachBubbleDrag(bubble);buildBubbleSettings();
 window.addEventListener('resize',clampBubbleViewport);
 window.visualViewport?.addEventListener('resize',clampBubbleViewport);
 window.addEventListener('storage',event=>{if(event.key!==Rules.uxStorageKey||bubbleDrag)return;const pref=readBubblePosition();if(JSON.stringify(pref)===bubbleSavedPreference)return;bubbleSavedPreference=JSON.stringify(pref);bubblePoint=BubblePosition.restore(pref,bubbleBounds());paintBubblePosition()});
}
function bubbleBounds(){const measure=$('bubbleViewportMeasure'),style=getComputedStyle(measure),nav=document.querySelector('.mobile-dock');return BubblePosition.bounds({width:document.documentElement.clientWidth,height:Math.min(measure.getBoundingClientRect().height,window.visualViewport?.height||document.documentElement.clientHeight),safeLeft:parseFloat(style.paddingLeft)||0,safeRight:parseFloat(style.paddingRight)||0,safeTop:parseFloat(style.paddingTop)||0,safeBottom:parseFloat(style.paddingBottom)||0,navHeight:nav&&getComputedStyle(nav).display!=='none'?Rules.arenaUI.bubble.mobileNavPx:0},Rules.arenaUI.bubble)}
function paintBubblePosition(){const bubble=$('openTradesBubble');if(!bubble||!bubblePoint)return;bubble.style.left=bubblePoint.x+'px';bubble.style.top=bubblePoint.y+'px';bubble.style.right='auto';bubble.style.bottom='auto';document.body.classList.toggle('bubble-left',bubblePoint.edge==='left');window.BantayHeaderUI?.bubbleMoved(bubblePoint)}
function stopBubbleSnap(){clearTimeout(bubbleSnapTimer);$('openTradesBubble').classList.remove('is-snapping')}
function clampBubbleViewport(){if(!bubblePoint)return;stopBubbleSnap();if(bubbleDrag){bubblePoint=bubbleDrag.origin;bubbleDrag=null;$('openTradesBubble').classList.remove('is-dragging');bubbleSuppressClick=true}const next=BubblePosition.resized(bubblePoint,bubbleBounds());if(next.x!==bubblePoint.x||next.y!==bubblePoint.y){bubblePoint=next;paintBubblePosition()}}
function saveBubblePosition(reset=false){const pref=reset?null:BubblePosition.encode(bubblePoint,bubbleBounds());let saved=false;try{saved=BubblePosition.write(localStorage,Rules.uxStorageKey,pref)}catch{}bubbleSavedPreference=JSON.stringify(pref);$('bubblePositionStatus').textContent=saved?Copy.bubble.saved:Copy.bubble.unsaved}
function finishBubbleDrag(event,cancel=false){if(!bubbleDrag||event.pointerId!==bubbleDrag.id)return;const drag=bubbleDrag;bubbleDrag=null;const bubble=$('openTradesBubble');bubble.classList.remove('is-dragging');bubbleSuppressClick=drag.moved;if(cancel){bubblePoint=drag.origin;paintBubblePosition();return}if(!drag.moved)return;
 bubblePoint=BubblePosition.snap(bubblePoint,bubbleBounds());bubble.classList.add('is-snapping');paintBubblePosition();saveBubblePosition();bubbleSnapTimer=setTimeout(()=>bubble.classList.remove('is-snapping'),Rules.arenaUI.bubble.snapDurationMs);
}
function attachBubbleDrag(bubble){
 bubble.addEventListener('dragstart',e=>e.preventDefault());
 bubble.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;stopBubbleSnap();bubbleSuppressClick=false;bubbleDrag={id:e.pointerId,start:{x:e.clientX,y:e.clientY},origin:{...bubblePoint},moved:false};bubble.setPointerCapture(e.pointerId)});
 bubble.addEventListener('pointermove',e=>{if(!bubbleDrag||e.pointerId!==bubbleDrag.id)return;const drag=bubbleDrag;if(!drag.moved&&!BubblePosition.moved(drag.start,{x:e.clientX,y:e.clientY},Rules.arenaUI.bubble.dragThresholdPx))return;drag.moved=true;e.preventDefault();bubble.classList.add('is-dragging');bubblePoint={...bubblePoint,...BubblePosition.clampPoint({x:drag.origin.x+e.clientX-drag.start.x,y:drag.origin.y+e.clientY-drag.start.y},bubbleBounds())};paintBubblePosition()});
 bubble.addEventListener('pointerup',e=>finishBubbleDrag(e));
 bubble.addEventListener('pointercancel',e=>finishBubbleDrag(e,true));
 bubble.addEventListener('lostpointercapture',e=>finishBubbleDrag(e,true));
 bubble.addEventListener('click',e=>{if(bubbleSuppressClick){e.preventDefault();bubbleSuppressClick=false}});
 bubble.addEventListener('keydown',e=>{if(e.key==='Enter'){bubbleSuppressClick=false;return}if(e.key===' '){e.preventDefault();bubbleSuppressClick=false;bubble.click();return}if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();stopBubbleSnap();const b=bubbleBounds();if(e.key==='ArrowLeft')bubblePoint={...bubblePoint,edge:'left',x:b.left};if(e.key==='ArrowRight')bubblePoint={...bubblePoint,edge:'right',x:b.right};if(e.key==='ArrowUp'||e.key==='ArrowDown')bubblePoint={...bubblePoint,...BubblePosition.clampPoint({x:bubblePoint.x,y:bubblePoint.y+(e.key==='ArrowUp'?-1:1)*Rules.arenaUI.bubble.keyboardStepPx},b)};bubbleKeyboardMoved=true;paintBubblePosition()});
 const finishKeys=()=>{if(bubbleKeyboardMoved){bubbleKeyboardMoved=false;saveBubblePosition()}};
 bubble.addEventListener('keyup',finishKeys);bubble.addEventListener('blur',finishKeys);
}
function buildBubbleSettings(){const panel=newElement('article','panel bubble-position-settings');panel.append(newElement('h3','',Copy.bubble.settings),newElement('p','',Copy.bubble.help),newElement('p','caption',Copy.bubble.local));const reset=newElement('button','secondary',Copy.bubble.reset);reset.type='button';reset.id='resetBubblePosition';reset.onclick=()=>{stopBubbleSnap();bubblePoint=BubblePosition.restore(null,bubbleBounds());paintBubblePosition();saveBubblePosition(true)};const status=newElement('p','caption');status.id='bubblePositionStatus';status.setAttribute('role','status');panel.append(reset,status);document.querySelector('.risk-settings').before(panel)}
