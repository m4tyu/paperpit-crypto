(function(root){
 'use strict';
 const R=typeof module!=='undefined'&&module.exports?require('./tradingRules.config.js'):root.BantayRules;
 function target(href){const url=new URL(href);if(!R.site.legacyHosts.includes(url.hostname)||url.searchParams.get(R.site.recoveryQuery)==='1')return null;const canonical=new URL(R.site.canonicalOrigin);url.protocol=canonical.protocol;url.host=canonical.host;return url.href}
 function pending(storage){try{for(let i=0;i<storage.length;i++){const key=storage.key(i);if(!key?.startsWith(R.account.cachePrefix))continue;const raw=storage.getItem(key);if(!raw)continue;let value;try{value=JSON.parse(raw)}catch{return true}if(value?.pending===true)return true}return false}catch{return true}}
 function hasPending(){try{return pending(root.localStorage)}catch{return true}}
 const api={target,pending,redirectIfSafe(){if(typeof window==='undefined')return false;const next=target(location.href);if(!next||hasPending())return false;location.replace(next);return true},notice(){if(typeof document==='undefined')return;const existing=document.getElementById('siteMoveNotice');if(!target(location.href)||!hasPending()){existing?.remove();return}const host=document.body.dataset.auth==='ready'?document.querySelector('main:not(#authGate)'):document.getElementById('authGate');if(!host)return;const note=existing||document.createElement('p');note.id='siteMoveNotice';note.className='site-move-notice';note.setAttribute('role','status');note.textContent=root.BantayCopy.site.pending;if(host.firstChild!==note)host.prepend(note)}};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else{root.PaperPitSite=api;api.redirectIfSafe()}
})(typeof globalThis!=='undefined'?globalThis:this);
