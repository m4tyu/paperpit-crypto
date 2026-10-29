// Reload localized content without losing a practice draft or changing a trade.
const LocaleCopy=BantayCopy,LOCALE_RESUME='bantay-language-resume-v1';
let languageSaving=false;
const localeFields=['asset','direction','trigger','entry','stop','target','risk','leverage','cost','expiry','thesis','chartWindow','layerLevels','layerEma','layerPlan','replayCoin','personalLeverage','manualPhpRate'];
function readLanguagePrefs(){try{return JSON.parse(localStorage.getItem(BantayRules.uxStorageKey)||'{}')||{}}catch{return {}}}
function saveBrowserLanguage(pref,pending=false){const prefs=readLanguagePrefs();localStorage.setItem(BantayRules.uxStorageKey,JSON.stringify({...prefs,locale:pref,localePending:pending}))}
function rememberLanguageView(){const values={};for(const id of localeFields){const input=$(id);if(input)values[id]=input.type==='checkbox'?input.checked:input.value}const welcome=$('welcomeDialog');const resume={language:LocaleCopy.language,page:location.hash,scrollY:window.scrollY,expanded:[...document.querySelectorAll("details[id][open]")].map(d=>d.id),advanced:!!document.querySelector("#planner .advanced")?.open,values,selected,chartTopic,riskSettingsDirty,tour:{active:tourActive,index:tourIndex},suggestion:loadedSuggestion,replay,welcomeOpen:!!welcome?.open,welcomeSlide:Number(welcome?.dataset.slide)||0,reviews:[...document.querySelectorAll('textarea[data-review-id]')].map(input=>({id:input.dataset.reviewId,value:input.value}))};sessionStorage.setItem(LOCALE_RESUME,JSON.stringify(resume))}
function languageStatus(){const prefs=readLanguagePrefs();$('languageStatus').textContent=prefs.localePending?LocaleCopy.localeUI.fallback:window.BantayCloud?.connected?LocaleCopy.localeUI.cloud:LocaleCopy.localeUI.browser}
async function changeLanguage(language){
 if(languageSaving)return;if(!LocaleCopy.languages.includes(language)){toast(LocaleCopy.localeUI.invalid);return}
 languageSaving=true;document.querySelectorAll('[data-language-choice],#saveLanguage').forEach(el=>el.disabled=true);$('languageStatus').textContent=LocaleCopy.localeUI.saving;
 const pref={language,updatedAt:Date.now()};
 try{
  rememberLanguageView();saveBrowserLanguage(pref,true);
  try{await mutate(s=>{s.locale=pref});saveBrowserLanguage(pref,false)}catch{saveBrowserLanguage(pref,true)}
  if(language!==LocaleCopy.language){location.reload();return}
  sessionStorage.removeItem(LOCALE_RESUME);languageStatus();
 }catch(err){sessionStorage.removeItem(LOCALE_RESUME);$('languageStatus').textContent=LocaleCopy.localeUI.cannotSave;toast(LocaleCopy.localeUI.cannotSave)}
 finally{languageSaving=false;document.querySelectorAll('[data-language-choice],#saveLanguage').forEach(el=>{el.disabled=false;if(el.matches('select'))el.value=LocaleCopy.language})}
}
function languageSelect(id){const label=document.createElement('label');label.className='locale-control';const caption=document.createElement('span');caption.textContent=LocaleCopy.localeUI.label;const select=document.createElement('select');select.id=id;select.dataset.languageChoice='';select.setAttribute('aria-label',LocaleCopy.localeUI.label);for(const language of LocaleCopy.languages){const option=document.createElement('option');option.value=language;option.textContent=LocaleCopy.languageNames[language];select.append(option)}select.value=LocaleCopy.language;label.append(caption,select);return {label,select}}
function restoreLanguageView(){let resume;try{resume=JSON.parse(sessionStorage.getItem(LOCALE_RESUME)||'null');sessionStorage.removeItem(LOCALE_RESUME)}catch{return}if(!resume)return;
 for(const[id,value]of Object.entries(resume.values||{})){if(!localeFields.includes(id))continue;const input=$(id);if(input){if(input.type==='checkbox')input.checked=!!value;else input.value=value}}
 riskSettingsDirty=!!resume.riskSettingsDirty;if(Object.hasOwn(coins,resume.selected))selected=resume.selected;
 if(['trend','levels','risk'].includes(resume.chartTopic))chartTopic=resume.chartTopic;document.querySelectorAll('[data-topic]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.topic===chartTopic)));for(const id of resume.expanded||[]){const details=$(id);if(details?.tagName==='DETAILS')details.open=true}const advanced=document.querySelector('#planner .advanced');if(advanced)advanced.open=!!resume.advanced;
 loadedSuggestion=resume.suggestion||null;
 if(resume.replay){replay=resume.replay;if(replay.result)replay.result=LocaleCopy.translateDisplay(replay.result,resume.language);renderReplay()}
 for(const draft of resume.reviews||[]){const input=[...document.querySelectorAll('textarea[data-review-id]')].find(input=>input.dataset.reviewId===draft.id);if(input)input.value=draft.value}
 // Consent never carries across a reload; confirmation always gets a fresh quote/review.
 for(const id of ['checkRisk','checkStop','checkTrigger'])$(id).checked=false;
 renderCoins();renderAnalysis();preview();
 if(resume.welcomeOpen)window.BantayWelcome.open(resume.welcomeSlide);
 if(resume.tour?.active){tourActive=true;tourIndex=Math.max(0,Math.min(tourSteps.length-1,Number(resume.tour.index)||0));displayTour()}
 if(!resume.welcomeOpen&&!resume.tour?.active)requestAnimationFrame(()=>window.scrollTo({top:Number(resume.scrollY)||0,behavior:'instant'}));
}
function applyRemoteLanguage(){if(languageSaving)return;const browser=readLanguagePrefs().locale,choice=LocaleCopy.chooseLocale(browser,state.locale);if(choice.language!==LocaleCopy.language){try{rememberLanguageView();saveBrowserLanguage(choice);location.reload()}catch{}}}
function initializeLanguages(){
 document.documentElement.lang=LocaleCopy.language;document.title=LocaleCopy.localeUI.titleText;
 const header=languageSelect('headerLanguage');document.querySelector('.sidebar .logo').after(header.label);header.select.onchange=()=>changeLanguage(header.select.value);
 const panel=document.createElement('article');panel.className='panel language-settings';const title=document.createElement('h3');title.textContent=LocaleCopy.localeUI.title;const help=document.createElement('p');help.textContent=LocaleCopy.localeUI.help;const settings=languageSelect('settingsLanguage');const save=document.createElement('button');save.type='button';save.id='saveLanguage';save.className='secondary';save.textContent=LocaleCopy.localeUI.apply;save.onclick=()=>changeLanguage(settings.select.value);const status=document.createElement('p');status.id='languageStatus';status.className='caption';status.setAttribute('role','status');panel.append(title,help,settings.label,save,status);const riskPanel=document.querySelector('.risk-settings');riskPanel.before(panel);languageStatus();
 const originalApply=BantayBridge.apply;BantayBridge.apply=function(next){originalApply(next);applyRemoteLanguage();languageStatus()};
 const originalProfile=renderProfile;renderProfile=function(){originalProfile();applyRemoteLanguage()};
 window.addEventListener('DOMContentLoaded',()=>{const welcome=languageSelect('welcomeLanguage');welcome.label.classList.add('welcome-language');$('welcomeDialog').querySelector('.welcome-onboarding').prepend(welcome.label);welcome.select.onchange=()=>changeLanguage(welcome.select.value)});
 window.addEventListener('load',restoreLanguageView,{once:true});
}
initializeLanguages();
