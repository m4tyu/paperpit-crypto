const Academy=BantayAcademy;
let studyQueue=[],studyPosition=0,studyAnswered=false,studySaving=false;
function studyStatus(){return Academy.progress(state.studyEvents||[])}
function renderAcademy(){
 const p=studyStatus();$('studyStats').innerHTML=[[globalThis.BantayCopy.raw('t_93bcb7ea8040'),`${p.completed.length} / 18`],[globalThis.BantayCopy.raw('t_b586d375d8ce'),p.due.length],[globalThis.BantayCopy.raw('t_7f21ffcb3630'),p.studyDays],[globalThis.BantayCopy.raw('t_36c5aa5f4dd7'),p.xp]].map(([label,value])=>globalThis.BantayCopy.format('t_620ff78476bc',label,value)).join('');
 $('studyProgressText').textContent=globalThis.BantayCopy.format('t_82046889d2b2',p.completed.length);$('studyProgress').value=p.completed.length;
 $('studyReviewText').textContent=p.due.length?globalThis.BantayCopy.format('t_520ceba62841',p.due.length,p.due.length===1?'':'s'):globalThis.BantayCopy.raw('t_64fb79795803');
 $('continueStudy').textContent=p.next?globalThis.BantayCopy.raw('t_351ed0d94250'):globalThis.BantayCopy.raw('t_a1d922b7416b');
 $('studyPath').innerHTML=Academy.units.map((u,i)=>{const cards=Academy.cards.filter(c=>c.unit===u.id),done=cards.filter(c=>p.completed.includes(c.id)).length;return globalThis.BantayCopy.format('t_90571a4bd2ca',u.icon,i+1,done,cards.length,u.title,u.goal,cards.map((c,j)=>{const progress=p.byCard[c.id],due=p.due.includes(c.id),next=p.next===c.id;return globalThis.BantayCopy.format('t_707212898059',progress.complete?'learned':'',next?'next-lesson':'',c.id,progress.complete?'✓':j+1,c.title,due?globalThis.BantayCopy.raw('t_fd2b1d238f5f'):progress.complete?globalThis.BantayCopy.raw('t_3558053f2f93'):next?globalThis.BantayCopy.raw('t_14bf0b167e32'):globalThis.BantayCopy.raw('t_196327f445f9'))}).join(''),u.check)}).join('');
 $('studyPath').querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>startStudy([b.dataset.study]));
}
function startStudy(ids){if(!ids.length)return;studyQueue=[...ids];studyPosition=0;showStudyRound();if(!$('studyDialog').open)$('studyDialog').showModal()}
function showStudyRound(){
 studyAnswered=false;const c=Academy.cards.find(c=>c.id===studyQueue[studyPosition]);$('studyNext').hidden=true;$('studyFeedback').textContent='';
 if(!c){$('studyTitle').textContent=globalThis.BantayCopy.raw('t_569c1792902d');$('studyRoundLabel').textContent=globalThis.BantayCopy.raw('t_f7345a6404be');$('studyRound').innerHTML=globalThis.BantayCopy.raw('t_bdf5d59d2e9d');$('studyToDiscipline').onclick=()=>$('studyDialog').close();return}
 $('studyRoundLabel').textContent=`${Academy.units.find(u=>u.id===c.unit).title} · ${studyPosition+1} / ${studyQueue.length}`;$('studyTitle').textContent=c.title;
 const order=c.options.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 $('studyRound').innerHTML=globalThis.BantayCopy.format('t_59f293ddd998',c.recall,c.text,c.question,order.map(i=>globalThis.BantayCopy.format('t_3b63a32e33fa',i,c.options[i])).join(''));
 $('revealStudy').onclick=()=>{$('studyMaterial').hidden=false;$('revealStudy').disabled=true};
 $('studyRound').querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>answerStudy(c,Number(b.dataset.choice)));
}
async function answerStudy(card,choice){
 if(studyAnswered||studySaving)return;studySaving=true;const event={id:crypto.randomUUID(),card:card.id,choice,at:Date.now()},before=studyStatus().completed.includes(card.id),correct=choice===card.answer;
 $('studyRound').querySelectorAll('[data-choice]').forEach(b=>b.disabled=true);
 try{await mutate(s=>{s.studyEvents=Academy.mergeEvents(s.studyEvents||[],[event])});studyAnswered=true;
 $('studyRound').querySelectorAll('[data-choice]').forEach(b=>{b.classList.toggle('correct',Number(b.dataset.choice)===card.answer);b.classList.toggle('incorrect',!correct&&Number(b.dataset.choice)===choice)});
 $('studyFeedback').className=correct?globalThis.BantayCopy.raw('t_16c62e6f1595'):globalThis.BantayCopy.raw('t_edc7d0430b1e');
 $('studyFeedback').textContent=(correct?(before?globalThis.BantayCopy.raw('t_c1a6f191c336'):globalThis.BantayCopy.raw('t_33dd884fb39e')):globalThis.BantayCopy.raw('t_23f05150cb90')+card.options[card.answer]+'. ')+card.explanation;
 if(!correct&&studyQueue.filter(id=>id===card.id).length<2)studyQueue.push(card.id);
 $('studyNext').textContent=studyPosition+1<studyQueue.length?globalThis.BantayCopy.raw('t_144774fc2197'):globalThis.BantayCopy.raw('t_95ac6ebff3a2');$('studyNext').hidden=false;$('studyFeedback').scrollIntoView({behavior:'smooth',block:'center'});
 }catch(e){$('studyFeedback').textContent=globalThis.BantayCopy.raw('t_99dcb5dedecf')+e.message;$('studyRound').querySelectorAll('[data-choice]').forEach(b=>b.disabled=false)}finally{studySaving=false}
}
$('studyNext').onclick=()=>{if(studySaving)return;studyPosition++;showStudyRound()};
$('closeStudy').onclick=()=>{if(!studySaving)$('studyDialog').close()};$('studyDialog').addEventListener('cancel',e=>{if(studySaving)e.preventDefault()});
$('continueStudy').onclick=()=>{const p=studyStatus(),newCards=Academy.cards.filter(c=>!p.completed.includes(c.id)).map(c=>c.id);startStudy((newCards.length?newCards:Academy.cards.map(c=>c.id)).slice(0,3))};
$('reviewStudy').onclick=()=>{const p=studyStatus(),learned=Academy.cards.filter(c=>p.completed.includes(c.id)).map(c=>c.id),pool=p.due.length?p.due:learned.length?learned:Academy.cards.map(c=>c.id);startStudy(pool.slice(0,5))};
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
 const d=Academy.discipline(state);$('disciplineOverview').innerHTML=globalThis.BantayCopy.format('t_1cf8072779a2',d.score||0,d.score==null?'—':d.score,d.score==null?globalThis.BantayCopy.raw('t_4ffbeb8107df'):d.score>=90?globalThis.BantayCopy.raw('t_1b53c5c39a9a'):d.score>=70?globalThis.BantayCopy.raw('t_ba14e816f6ca'):globalThis.BantayCopy.raw('t_732a29825bb4'),d.count?globalThis.BantayCopy.format('t_93eb5ba6cf6b',d.count,d.total,d.reviewed,d.withinRisk):globalThis.BantayCopy.raw('t_3acfb3007cc9'),d.currentDrawdown.toFixed(1),d.maxDrawdown.toFixed(1),d.currentDrawdown>=20?globalThis.BantayCopy.raw('t_296a6447ba4c'):globalThis.BantayCopy.raw('t_70694894b7fa'));
 const components=[[globalThis.BantayCopy.raw('t_77c77f0d1d34'),20,globalThis.BantayCopy.raw('t_bc9c72d8ce8f')],[globalThis.BantayCopy.raw('t_9382c111a1ee'),25,globalThis.BantayCopy.raw('t_29a511c0e6a0')],[globalThis.BantayCopy.raw('t_0248182cfd5e'),10,globalThis.BantayCopy.raw('t_337cc5abe0a1')],[globalThis.BantayCopy.raw('t_cdfc4753ecf7'),25,globalThis.BantayCopy.raw('t_d7198e30e81d')],[globalThis.BantayCopy.raw('t_e8dbbb8b29a2'),20,globalThis.BantayCopy.raw('t_c325b0e594e7')]];
 $('disciplineBreakdown').innerHTML=components.map(([title,points,text])=>globalThis.BantayCopy.format('t_71a3a9aeda3e',title,points,text)).join('');
 $('disciplineRules').innerHTML=habitRules.map(([yes,no],i)=>globalThis.BantayCopy.format('t_6f1b33942ca3',String(i+1).padStart(2,'0'),yes,no)).join('');
 $('disciplineRecords').innerHTML=d.rows.length?d.rows.slice().reverse().map(r=>{const t=state.trades.find(t=>t.id===r.id);return globalThis.BantayCopy.format('t_19bf186d2629',esc(t.asset),esc(t.direction),pht(t.closedAt),r.riskPercent.toFixed(2),t.uncertain?globalThis.BantayCopy.raw('t_7c7bf57fbfb6'):globalThis.BantayCopy.raw('t_36d7cee94ffe'),r.score,r.parts.review?globalThis.BantayCopy.raw('t_16a857500441'):globalThis.BantayCopy.raw('t_cf7b25ed9090'),r.parts.risk?'':globalThis.BantayCopy.raw('t_06bae9bf1abf'),r.parts.steady?'':globalThis.BantayCopy.raw('t_3bef5ae7a5ae'),r.parts.costs?'':globalThis.BantayCopy.raw('t_964d9a400a45'))}).join(''):globalThis.BantayCopy.raw('t_5f8644b7d26c');
}
// Keep learning and habit dashboards current after local edits or cloud restores.
const oldProfileRender=renderProfile;renderProfile=function(){oldProfileRender();renderAcademy();renderDiscipline()};
const tourSteps=[
 {page:'lobby',target:'.player-strip',title:globalThis.BantayCopy.raw('t_0b27aa4cb56a'),text:globalThis.BantayCopy.raw('t_3926125b7933')},
 {page:'beginner',target:'.study-hero',title:globalThis.BantayCopy.raw('t_7f27533efbb5'),text:globalThis.BantayCopy.raw('t_a4bb171555a0')},
 {page:'arena',target:'#coinCards',title:globalThis.BantayCopy.raw('t_41f170834b6a'),text:globalThis.BantayCopy.raw('t_db7a6b255b03')},
 {page:'arena',target:'.chart-coach',title:globalThis.BantayCopy.raw('t_cb208da55b29'),text:globalThis.BantayCopy.raw('t_364b6b5a2dae')},
 {page:'arena',target:'#planner',title:globalThis.BantayCopy.raw('t_3300a9c4e330'),text:globalThis.BantayCopy.raw('t_230912b1325f')},
 {page:'journal',target:'#journalRows',title:globalThis.BantayCopy.raw('t_4bf74b6f5bdb'),text:globalThis.BantayCopy.raw('t_23e806c1c1a0')},
 {page:'discipline',target:'#disciplineOverview',title:globalThis.BantayCopy.raw('t_8056f6f1cfc0'),text:globalThis.BantayCopy.raw('t_0066c063108d')},
 {page:'settings',target:'#cloudState',title:globalThis.BantayCopy.raw('t_0d975d9fdc83'),text:globalThis.BantayCopy.raw('t_1d1a5ee82a7c')}
];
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
function syncNavigation(){const current=location.hash.slice(1)||'lobby';document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});$('mobileMoreButton').classList.toggle('active',['discipline','replay','research','learn','settings'].includes(current))}
window.addEventListener('hashchange',()=>{syncNavigation();if(tourActive){const target=document.querySelector(tourSteps[tourIndex].target);if(target)target.scrollIntoView({behavior:'instant',block:'start'})}});renderAcademy();renderDiscipline();syncNavigation();
