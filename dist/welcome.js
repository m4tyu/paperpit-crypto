// This flag is read before the legacy boot writes its first browser record.
window.BantayWasReturning=(()=>{try{return localStorage.getItem(BantayRules.storageKey)!==null}catch{return false}})();
window.BantayWelcome={open:null};
window.addEventListener('DOMContentLoaded',()=>{
 const c=BantayCopy.welcome,r=BantayRules;let index=0,startX=null;
 const dialog=document.createElement('dialog');dialog.id='welcomeDialog';dialog.setAttribute('aria-labelledby','welcomeTitle');
 dialog.innerHTML=globalThis.BantayCopy.raw('t_29d0561d8220');
 document.body.append(dialog);const el=id=>document.getElementById(id);
 function prefs(){try{return JSON.parse(localStorage.getItem(r.uxStorageKey)||'{}')}catch{return {}}}
 function seen(){try{localStorage.setItem(r.uxStorageKey,JSON.stringify({...prefs(),welcomeSeen:true}))}catch{}}
 function close(){seen();dialog.close()}
 function render(){dialog.dataset.slide=String(index);el('welcomeLabel').textContent=c.label;el('welcomeTitle').textContent=c.slides[index].title;el('welcomeText').textContent=c.slides[index].text;el('welcomeBack').textContent=c.back;el('welcomeBack').disabled=index===0;el('welcomeNext').textContent=index===c.slides.length-1?c.finish:c.next;el('welcomeSkip').textContent=c.skip;el('welcomeDots').innerHTML=c.slides.map((_,i)=>globalThis.BantayCopy.format('t_4d3808271d9b',i===index?'selected':'',i+1,c.slides.length)).join('')}
 function next(){if(index<c.slides.length-1){index++;render()}else{close();location.hash='beginner';if(window.BantaySafetyUI)window.BantaySafetyUI.openConcepts()}}
 el('welcomeNext').onclick=next;el('welcomeBack').onclick=()=>{if(index){index--;render()}};el('welcomeSkip').onclick=close;dialog.addEventListener('cancel',seen);
 dialog.addEventListener('pointerdown',e=>{if(e.target.closest('button,select,label'))return;startX=e.clientX;dialog.setPointerCapture(e.pointerId)});dialog.addEventListener('pointercancel',()=>{startX=null});dialog.addEventListener('pointerup',e=>{if(startX==null)return;const delta=e.clientX-startX;startX=null;if(Math.abs(delta)<60)return;if(delta<0&&index<c.slides.length-1)index++;else if(delta>0&&index>0)index--;render()});
 document.querySelectorAll('[data-welcome]').forEach(b=>{b.textContent=c.reopen;b.onclick=()=>window.BantayWelcome.open()});
 window.BantayWelcome.open=(slide=0)=>{index=Math.max(0,Math.min(c.slides.length-1,Number(slide)||0));render();if(!dialog.open)dialog.showModal()};
 if(!prefs().welcomeSeen){if(window.BantayWasReturning)seen();else window.BantayWelcome.open()}
});
