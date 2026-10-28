// This flag is read before the legacy boot writes its first browser record.
window.BantayWasReturning=(()=>{try{return localStorage.getItem(BantayRules.storageKey)!==null}catch{return false}})();
window.BantayWelcome={open:null};
window.addEventListener('DOMContentLoaded',()=>{
 const c=BantayCopy.welcome,r=BantayRules;let index=0,startX=null;
 const dialog=document.createElement('dialog');dialog.id='welcomeDialog';dialog.setAttribute('aria-labelledby','welcomeTitle');
 dialog.innerHTML='<div class="welcome-onboarding"><span class="eyebrow" id="welcomeLabel"></span><h2 id="welcomeTitle"></h2><p id="welcomeText"></p><div id="welcomeDots" aria-label="Intro progress"></div><div class="actions"><button type="button" class="ghost" id="welcomeBack"></button><button type="button" class="primary" id="welcomeNext"></button></div><button type="button" class="welcome-skip" id="welcomeSkip"></button></div>';
 document.body.append(dialog);const el=id=>document.getElementById(id);
 function prefs(){try{return JSON.parse(localStorage.getItem(r.uxStorageKey)||'{}')}catch{return {}}}
 function seen(){try{localStorage.setItem(r.uxStorageKey,JSON.stringify({...prefs(),welcomeSeen:true}))}catch{}}
 function close(){seen();dialog.close()}
 function render(){el('welcomeLabel').textContent=c.label;el('welcomeTitle').textContent=c.slides[index].title;el('welcomeText').textContent=c.slides[index].text;el('welcomeBack').textContent=c.back;el('welcomeBack').disabled=index===0;el('welcomeNext').textContent=index===c.slides.length-1?c.finish:c.next;el('welcomeSkip').textContent=c.skip;el('welcomeDots').innerHTML=c.slides.map((_,i)=>`<span class="${i===index?'selected':''}" aria-label="${i+1} / ${c.slides.length}"></span>`).join('')}
 function next(){if(index<c.slides.length-1){index++;render()}else{close();location.hash='beginner';if(window.BantaySafetyUI)window.BantaySafetyUI.openConcepts()}}
 el('welcomeNext').onclick=next;el('welcomeBack').onclick=()=>{if(index){index--;render()}};el('welcomeSkip').onclick=close;dialog.addEventListener('cancel',seen);
 dialog.addEventListener('pointerdown',e=>{startX=e.clientX});dialog.addEventListener('pointerup',e=>{if(startX==null)return;const delta=e.clientX-startX;startX=null;if(Math.abs(delta)<60)return;if(delta<0&&index<c.slides.length-1)index++;else if(delta>0&&index>0)index--;render()});
 document.querySelectorAll('[data-welcome]').forEach(b=>{b.textContent=c.reopen;b.onclick=()=>window.BantayWelcome.open()});
 window.BantayWelcome.open=()=>{index=0;render();if(!dialog.open)dialog.showModal()};
 if(!prefs().welcomeSeen){if(window.BantayWasReturning)seen();else window.BantayWelcome.open()}
});
