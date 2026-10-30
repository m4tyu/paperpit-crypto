const Academy=BantayAcademy;
let studyQueue=[],studyPosition=0,studyAnswered=false,studySaving=false,studyRetry=false;
function studyStatus(){return Academy.progress(state.studyEvents||[])}
function renderAcademy(){
 const p=studyStatus();$('studyStats').innerHTML=[[globalThis.BantayCopy.raw('t_93bcb7ea8040'),`${p.completed.length} / ${Academy.cards.length}`],[globalThis.BantayCopy.raw('t_b586d375d8ce'),p.due.length],[globalThis.BantayCopy.raw('t_7f21ffcb3630'),p.studyDays],[globalThis.BantayCopy.raw('t_36c5aa5f4dd7'),p.xp]].map(([label,value])=>globalThis.BantayCopy.format('t_620ff78476bc',label,value)).join('');
 $('studyProgressText').textContent=BantayCopy.safety.progressText(p.completed.length,Academy.cards.length);$('studyProgress').value=p.completed.length;
 $('studyReviewText').textContent=p.due.length?globalThis.BantayCopy.format('t_520ceba62841',p.due.length,p.due.length===1?'':'s'):BantayCopy.safety.reviewSchedule(BantayRules.study.reviewDays,BantayRules.study.retryMinutes);
 $('continueStudy').textContent=p.next?globalThis.BantayCopy.raw('t_351ed0d94250'):globalThis.BantayCopy.raw('t_a1d922b7416b');
 $('studyPath').innerHTML=Academy.units.map((u,i)=>{const cards=Academy.cards.filter(c=>c.unit===u.id),done=cards.filter(c=>p.completed.includes(c.id)).length;return globalThis.BantayCopy.format('t_90571a4bd2ca',u.icon,i+1,done,cards.length,u.title,u.goal,cards.map((c,j)=>{const progress=p.byCard[c.id],due=p.due.includes(c.id),next=p.next===c.id;return globalThis.BantayCopy.format('t_707212898059',progress.complete?'learned':'',next?'next-lesson':'',c.id,progress.complete?'✓':j+1,c.title,due?globalThis.BantayCopy.raw('t_fd2b1d238f5f'):progress.complete?globalThis.BantayCopy.raw('t_3558053f2f93'):next?globalThis.BantayCopy.raw('t_14bf0b167e32'):globalThis.BantayCopy.raw('t_196327f445f9'))}).join(''),u.check)}).join('');
 $('studyPath').querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>startStudy([b.dataset.study]));
}
function startStudy(ids){if(!ids.length)return;studyQueue=[...ids];studyPosition=0;showStudyRound();if(!$('studyDialog').open)$('studyDialog').showModal()}
function showStudyRound(){
 studyAnswered=false;studyRetry=false;const c=Academy.cards.find(c=>c.id===studyQueue[studyPosition]);$('studyNext').hidden=true;$('studyFeedback').textContent='';
 if(!c){$('studyTitle').textContent=globalThis.BantayCopy.raw('t_569c1792902d');$('studyRoundLabel').textContent=globalThis.BantayCopy.raw('t_f7345a6404be');$('studyRound').innerHTML=globalThis.BantayCopy.raw('t_bdf5d59d2e9d');$('studyToDiscipline').onclick=()=>$('studyDialog').close();return}
 $('studyRoundLabel').textContent=`${BantayCopy.v3.lesson} ${Academy.cards.findIndex(x=>x.id===c.id)+1} ${BantayCopy.v3.of} ${Academy.cards.length}`;$('studyTitle').textContent=c.title;
 const order=c.options.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 $('studyRound').innerHTML=globalThis.BantayCopy.format('t_59f293ddd998',c.recall,c.text,c.question,order.map(i=>globalThis.BantayCopy.format('t_3b63a32e33fa',i,c.options[i])).join(''));
 $('revealStudy').onclick=()=>{$('studyMaterial').hidden=false;$('revealStudy').disabled=true};
 $('studyRound').querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>answerStudy(c,Number(b.dataset.choice)));
}
async function answerStudy(card,choice){
 if(studyAnswered||studySaving)return;studySaving=true;const event={id:crypto.randomUUID(),card:card.id,choice,at:Date.now()},before=studyStatus().completed.includes(card.id),correct=choice===card.answer;
 const buttons=[...$('studyRound').querySelectorAll('[data-choice]')];buttons.forEach(b=>{b.disabled=true;b.setAttribute('aria-pressed',String(Number(b.dataset.choice)===choice));b.classList.toggle('correct',Number(b.dataset.choice)===card.answer);b.classList.toggle('incorrect',!correct&&Number(b.dataset.choice)===choice)});
 $('studyFeedback').className=correct?BantayCopy.raw('t_16c62e6f1595'):BantayCopy.raw('t_edc7d0430b1e');
 $('studyFeedback').textContent=(correct?(before?BantayCopy.raw('t_c1a6f191c336'):BantayCopy.raw('t_33dd884fb39e')):BantayCopy.raw('t_23f05150cb90')+card.options[card.answer]+'. ')+card.explanation;
 try{await mutate(s=>{s.studyEvents=Academy.mergeEvents(s.studyEvents||[],[event])});studyAnswered=true;studyRetry=!correct;if(!correct&&studyQueue.filter(id=>id===card.id).length<2)studyQueue.push(card.id);const index=Academy.cards.findIndex(x=>x.id===card.id),last=index===Academy.cards.length-1;$('studyNext').textContent=correct?(last?BantayCopy.v3.lastLesson:BantayCopy.v3.nextLesson):BantayCopy.v3.retryLesson;$('studyNext').hidden=false;
 }catch(error){$('studyFeedback').textContent+=' '+BantayCopy.v3.saveFailure;buttons.forEach(b=>b.disabled=false)}finally{studySaving=false}
}
$('studyNext').onclick=()=>{if(studySaving)return;const id=studyQueue[studyPosition],index=Academy.cards.findIndex(c=>c.id===id);if(studyRetry||!studyStatus().completed.includes(id)){showStudyRound();$('studyMaterial').hidden=false;$('revealStudy').disabled=true;$('studyRound').querySelector('[data-choice]')?.focus();return}if(index===Academy.cards.length-1){$('studyDialog').close();location.hash='lobby';return}studyQueue=[Academy.cards[index+1].id];studyPosition=0;showStudyRound()};
$('closeStudy').onclick=()=>{if(!studySaving)$('studyDialog').close()};$('studyDialog').addEventListener('cancel',e=>{if(studySaving)e.preventDefault()});
$('continueStudy').onclick=()=>{const p=studyStatus(),newCards=Academy.cards.filter(c=>!p.completed.includes(c.id)).map(c=>c.id);startStudy((newCards.length?newCards:Academy.cards.map(c=>c.id)).slice(0,BantayRules.study.sessionCards))};
$('reviewStudy').onclick=()=>{const p=studyStatus(),learned=Academy.cards.filter(c=>p.completed.includes(c.id)).map(c=>c.id),pool=p.due.length?p.due:learned.length?learned:Academy.cards.map(c=>c.id);startStudy(pool.slice(0,BantayRules.study.practiceCards))};
const habitRules=[
 [globalThis.BantayCopy.raw('t_1e008c0a59a6'),globalThis.BantayCopy.raw('t_19f98f726efe')],
 [globalThis.BantayCopy.raw('t_0860495c4fee'),globalThis.BantayCopy.raw('t_3090fb6b8bdf')],
 [globalThis.BantayCopy.raw('t_a01a0ff7f91a'),globalThis.BantayCopy.raw('t_deec14c75f8b')],
 [globalThis.BantayCopy.raw('t_3abd24df52be'),globalThis.BantayCopy.raw('t_d14c1c8e20e3')],
 [globalThis.BantayCopy.raw('t_1edfe05aaf09'),globalThis.BantayCopy.raw('t_3d9bbb73507d')],
 [globalThis.BantayCopy.raw('t_2bdff0ff135d'),globalThis.BantayCopy.raw('t_7a87c1f6a241')],
 [globalThis.BantayCopy.raw('t_5f5a604e4458'),globalThis.BantayCopy.raw('t_f93199076bd4')],
 [globalThis.BantayCopy.raw('t_890bfceb6f52'),globalThis.BantayCopy.raw('t_86d91380dc1f')],
 [globalThis.BantayCopy.raw('t_e071da109180'),globalThis.BantayCopy.raw('t_0ae31ec45af4')],
 [globalThis.BantayCopy.raw('t_f4cf09ffef92'),globalThis.BantayCopy.raw('t_1a1cb56a65da')]
];
function renderDiscipline(){
 const d=Academy.discipline(state);$('disciplineOverview').innerHTML=globalThis.BantayCopy.format('t_1cf8072779a2',d.score||0,d.score==null?'—':d.score,d.score==null?globalThis.BantayCopy.raw('t_4ffbeb8107df'):d.score>=BantayRules.discipline.strongScore?globalThis.BantayCopy.raw('t_1b53c5c39a9a'):d.score>=BantayRules.discipline.developingScore?globalThis.BantayCopy.raw('t_ba14e816f6ca'):globalThis.BantayCopy.raw('t_732a29825bb4'),d.count?globalThis.BantayCopy.format('t_93eb5ba6cf6b',d.count,d.total,d.reviewed,d.withinRisk):globalThis.BantayCopy.raw('t_3acfb3007cc9'),d.currentDrawdown.toFixed(1),d.maxDrawdown.toFixed(1),d.currentDrawdown>=BantayRules.discipline.drawdownReviewPercent?globalThis.BantayCopy.raw('t_296a6447ba4c'):globalThis.BantayCopy.raw('t_70694894b7fa'));
 const components=[[globalThis.BantayCopy.raw('t_77c77f0d1d34'),BantayRules.discipline.planPoints,globalThis.BantayCopy.raw('t_bc9c72d8ce8f')],[globalThis.BantayCopy.raw('t_9382c111a1ee'),BantayRules.discipline.riskPoints,globalThis.BantayCopy.raw('t_29a511c0e6a0')],[globalThis.BantayCopy.raw('t_0248182cfd5e'),BantayRules.discipline.costPoints,globalThis.BantayCopy.raw('t_337cc5abe0a1')],[globalThis.BantayCopy.raw('t_cdfc4753ecf7'),BantayRules.discipline.reviewPoints,globalThis.BantayCopy.raw('t_d7198e30e81d')],[globalThis.BantayCopy.raw('t_e8dbbb8b29a2'),BantayRules.discipline.steadyPoints,globalThis.BantayCopy.raw('t_c325b0e594e7')]];
 $('disciplineBreakdown').innerHTML=components.map(([title,points,text])=>globalThis.BantayCopy.format('t_71a3a9aeda3e',title,points,text)).join('');
 $('disciplineRules').innerHTML=habitRules.map(([yes,no],i)=>globalThis.BantayCopy.format('t_6f1b33942ca3',String(i+1).padStart(2,'0'),yes,no)).join('');
 $('disciplineRecords').innerHTML=d.rows.length?d.rows.slice().reverse().map(r=>{const t=state.trades.find(t=>t.id===r.id);return globalThis.BantayCopy.format('t_19bf186d2629',esc(t.asset),esc(t.direction),pht(t.closedAt),r.riskPercent.toFixed(2),t.uncertain?globalThis.BantayCopy.raw('t_7c7bf57fbfb6'):globalThis.BantayCopy.raw('t_36d7cee94ffe'),r.score,r.parts.review?globalThis.BantayCopy.raw('t_16a857500441'):globalThis.BantayCopy.raw('t_cf7b25ed9090'),r.parts.risk?'':globalThis.BantayCopy.raw('t_06bae9bf1abf'),r.parts.steady?'':globalThis.BantayCopy.raw('t_3bef5ae7a5ae'),r.parts.costs?'':globalThis.BantayCopy.raw('t_964d9a400a45'))}).join(''):globalThis.BantayCopy.raw('t_5f8644b7d26c');
}
// Keep learning and habit dashboards current after local edits or cloud restores.
const oldProfileRender=renderProfile;renderProfile=function(){oldProfileRender();renderAcademy();renderDiscipline()};
const tourSteps=BantayCopy.walkthrough.map(([page,target,title,text])=>({page,target,title,text}));
let tourIndex=0,tourActive=false;
function clearTourFocus(){document.querySelectorAll('.tour-focus').forEach(el=>el.classList.remove('tour-focus'))}
function displayTour(){const step=tourSteps[tourIndex];clearTourFocus();location.hash=step.page;route();$('tourCoach').hidden=false;document.body.classList.add('touring');$('tourCounter').textContent=globalThis.BantayCopy.format('t_17b009b2e8da',tourIndex+1,tourSteps.length);$('tourHeading').textContent=step.title;$('tourDescription').textContent=step.text;$('tourPrevious').disabled=tourIndex===0;$('tourNext').textContent=tourIndex===tourSteps.length-1?globalThis.BantayCopy.raw('t_6955b02152eb'):globalThis.BantayCopy.raw('t_aa6df5704a88');const target=document.querySelector(step.target);if(target){target.classList.add('tour-focus');target.scrollIntoView({behavior:'instant',block:'start'})}}
function endTour(){tourActive=false;clearTourFocus();document.body.classList.remove('touring');$('tourCoach').hidden=true;document.querySelector('.tutorial-launch').focus()}
document.querySelectorAll('[data-start-tour]').forEach(b=>b.onclick=()=>{if($('mobileMoreDialog').open)$('mobileMoreDialog').close();tourActive=true;tourIndex=0;displayTour()});
$('startGuide').onclick=()=>{tourActive=true;tourIndex=0;displayTour()};$('endTour').onclick=endTour;
$('tourPrevious').onclick=()=>{if(tourIndex>0){tourIndex--;displayTour()}};
$('tourNext').onclick=async()=>{if(tourIndex<tourSteps.length-1){tourIndex++;displayTour();return}endTour();try{await mutate(s=>{s.guideStep=5});toast(globalThis.BantayCopy.raw('t_a11ccf81826b'))}catch(e){toast(globalThis.BantayCopy.raw('t_f825ae849ba4')+e.message)}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&tourActive)endTour()});
$('mobileMoreButton').onclick=()=>$('mobileMoreDialog').showModal();$('closeMobileMore').onclick=()=>$('mobileMoreDialog').close();
$('mobileMoreDialog').querySelectorAll('a').forEach(a=>a.onclick=()=>$('mobileMoreDialog').close());
function syncNavigation(){const current=location.hash.slice(1)||'lobby';document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});}
window.addEventListener('hashchange',()=>{syncNavigation();if(tourActive){const target=document.querySelector(tourSteps[tourIndex].target);if(target)target.scrollIntoView({behavior:'instant',block:'start'})}});renderAcademy();renderDiscipline();syncNavigation();
