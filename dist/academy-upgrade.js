const Academy=BantayAcademy;
let studyQueue=[],studyPosition=0,studyAnswered=false,studySaving=false;
function studyStatus(){return Academy.progress(state.studyEvents||[])}
function renderAcademy(){
 const p=studyStatus();$('studyStats').innerHTML=[['LESSONS LEARNED',`${p.completed.length} / 18`],['REVIEWS DUE',p.due.length],['STUDY DAYS · PHT',p.studyDays],['LEARNING EXP',p.xp]].map(([label,value])=>`<div><small>${label}</small><b>${value}</b></div>`).join('');
 $('studyProgressText').textContent=`${p.completed.length} / 18 lessons learned`;$('studyProgress').value=p.completed.length;
 $('studyReviewText').textContent=p.due.length?`${p.due.length} short review${p.due.length===1?'':'s'} ready`:'Reviews: 1, 3 and 7 days · missed answers: 10 minutes';
 $('continueStudy').textContent=p.next?'Continue learning →':'Practice what you learned →';
 $('studyPath').innerHTML=Academy.units.map((u,i)=>{const cards=Academy.cards.filter(c=>c.unit===u.id),done=cards.filter(c=>p.completed.includes(c.id)).length;return `<article class="study-unit"><div class="unit-heading"><span class="unit-icon" aria-hidden="true">${u.icon}</span><div><span class="eyebrow">UNIT ${i+1} · ${done} / ${cards.length} LEARNED</span><h3>${u.title}</h3></div></div><p>${u.goal}</p><div class="unit-lessons">${cards.map((c,j)=>{const progress=p.byCard[c.id],due=p.due.includes(c.id),next=p.next===c.id;return `<button type="button" class="lesson-node ${progress.complete?'learned':''} ${next?'next-lesson':''}" data-study="${c.id}"><span class="lesson-orb" aria-hidden="true">${progress.complete?'✓':j+1}</span><span><b>${c.title}</b><small>${due?'Review ready':progress.complete?'Learned · practice anytime':next?'YOUR NEXT STEP · +10 EXP':'2-minute lesson · +10 EXP'}</small></span><span aria-hidden="true">→</span></button>`}).join('')}</div><p class="unit-check"><b>Checkpoint:</b> ${u.check}</p></article>`}).join('');
 $('studyPath').querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>startStudy([b.dataset.study]));
}
function startStudy(ids){if(!ids.length)return;studyQueue=[...ids];studyPosition=0;showStudyRound();if(!$('studyDialog').open)$('studyDialog').showModal()}
function showStudyRound(){
 studyAnswered=false;const c=Academy.cards.find(c=>c.id===studyQueue[studyPosition]);$('studyNext').hidden=true;$('studyFeedback').textContent='';
 if(!c){$('studyTitle').textContent='A little practice, well done.';$('studyRoundLabel').textContent='SESSION COMPLETE';$('studyRound').innerHTML='<p>Your saved learning progress stays with your training record. Reviews help you recall it later. No new trade is needed.</p><a class="button ghost" href="#discipline" id="studyToDiscipline">Explore disciplined habits →</a>';$('studyToDiscipline').onclick=()=>$('studyDialog').close();return}
 $('studyRoundLabel').textContent=`${Academy.units.find(u=>u.id===c.unit).title} · ${studyPosition+1} / ${studyQueue.length}`;$('studyTitle').textContent=c.title;
 const order=c.options.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 $('studyRound').innerHTML=`<div class="recall-card"><span class="eyebrow">RECALL FIRST</span><h3>${c.recall}</h3><p>Try to explain it in your own words, then reveal the lesson.</p><button class="ghost" type="button" id="revealStudy">Reveal lesson & question</button></div><div id="studyMaterial" hidden><p class="study-explanation">${c.text}</p><h3>${c.question}</h3><div class="quiz-choices">${order.map(i=>`<button type="button" class="quiz-choice" data-choice="${i}">${c.options[i]}</button>`).join('')}</div></div>`;
 $('revealStudy').onclick=()=>{$('studyMaterial').hidden=false;$('revealStudy').disabled=true};
 $('studyRound').querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>answerStudy(c,Number(b.dataset.choice)));
}
async function answerStudy(card,choice){
 if(studyAnswered||studySaving)return;studySaving=true;const event={id:crypto.randomUUID(),card:card.id,choice,at:Date.now()},before=studyStatus().completed.includes(card.id),correct=choice===card.answer;
 $('studyRound').querySelectorAll('[data-choice]').forEach(b=>b.disabled=true);
 try{await mutate(s=>{s.studyEvents=Academy.mergeEvents(s.studyEvents||[],[event])});studyAnswered=true;
 $('studyRound').querySelectorAll('[data-choice]').forEach(b=>{b.classList.toggle('correct',Number(b.dataset.choice)===card.answer);b.classList.toggle('incorrect',!correct&&Number(b.dataset.choice)===choice)});
 $('studyFeedback').className=correct?'quiz-feedback correct-text':'quiz-feedback retry-text';
 $('studyFeedback').textContent=(correct?(before?'Correct — recall practice saved. ':'Correct — lesson learned, +10 EXP. '):'Not yet — '+card.options[card.answer]+'. ')+card.explanation;
 if(!correct&&studyQueue.filter(id=>id===card.id).length<2)studyQueue.push(card.id);
 $('studyNext').textContent=studyPosition+1<studyQueue.length?'Next question →':'Finish session ✓';$('studyNext').hidden=false;$('studyFeedback').scrollIntoView({behavior:'smooth',block:'center'});
 }catch(e){$('studyFeedback').textContent='Could not save this answer: '+e.message;$('studyRound').querySelectorAll('[data-choice]').forEach(b=>b.disabled=false)}finally{studySaving=false}
}
$('studyNext').onclick=()=>{if(studySaving)return;studyPosition++;showStudyRound()};
$('closeStudy').onclick=()=>{if(!studySaving)$('studyDialog').close()};$('studyDialog').addEventListener('cancel',e=>{if(studySaving)e.preventDefault()});
$('continueStudy').onclick=()=>{const p=studyStatus(),newCards=Academy.cards.filter(c=>!p.completed.includes(c.id)).map(c=>c.id);startStudy((newCards.length?newCards:Academy.cards.map(c=>c.id)).slice(0,3))};
$('reviewStudy').onclick=()=>{const p=studyStatus(),learned=Academy.cards.filter(c=>p.completed.includes(c.id)).map(c=>c.id),pool=p.due.length?p.due:learned.length?learned:Academy.cards.map(c=>c.id);startStudy(pool.slice(0,5))};
const habitRules=[
 ['Write entry, SL, TP and a reason before entering.','Do not replace a plan with a social-media tip.'],
 ['Size from dollar risk and stop distance; consider a small practice budget.','Do not confuse margin or collateral with the loss at SL.'],
 ['Keep original exits and accept a planned loss.','Do not move an invalidation farther away just to avoid being wrong.'],
 ['Review a loss before considering a separate setup.','Do not double risk simply to recover what you lost.'],
 ['Allow for fees, spread, slippage and venue-specific funding.','Do not treat gross targets as guaranteed net profit.'],
 ['Record and review wins, losses and uncertain outcomes.','Do not erase bad results or assume the favorable candle order.'],
 ['Verify current platform rules and protect passwords, keys and 2FA.','Do not share seed phrases or trust unexpected support links.'],
 ['Choose liquid markets you understand and check source timestamps.','Do not chase unfamiliar tokens because of hype or stale news.'],
 ['Notice fatigue, distraction, FOMO and overconfidence.','Do not treat trading as an obligation; no trade is a valid choice.'],
 ['Use paper practice to evaluate a repeatable process.','Do not treat EXP, streaks or a high habit score as proof of live readiness.']
];
function renderDiscipline(){
 const d=Academy.discipline(state);$('disciplineOverview').innerHTML=`<article class="panel discipline-summary"><div class="discipline-ring" style="--score:${d.score||0}"><div><b>${d.score==null?'—':d.score}</b><span>/ 100</span></div></div><div><span class="eyebrow">DOCUMENTED HABITS SCORE</span><h3>${d.score==null?'Your record starts with your process.':d.score>=90?'Keep reviewing the details.':d.score>=70?'Build more consistent habits.':'Choose one habit to improve next.'}</h3><p>${d.count?`${d.count} of ${d.total} closed positions in this sample. ${d.reviewed} reviewed; ${d.withinRisk} within the 2% planned-risk guideline.`:'No closed paper positions yet. Study the rules and practice; there is no need to trade just to produce a score.'}</p><p class="caption">Current paper drawdown ${d.currentDrawdown.toFixed(1)}% · largest recorded ${d.maxDrawdown.toFixed(1)}%. ${d.currentDrawdown>=20?'A substantial drawdown is a reason to review the process and reduce exposure.':'A drawdown measures decline from the recorded closed-equity peak.'} Not a real-time mark-to-market measure.</p></div></article>`;
 const components=[['Written, locked plan',20,'App-enforced plan documentation, not an independent assessment of quality.'],['Planned risk ≤ 2% of entry balance',25,'A training guideline; gaps can exceed the planned loss.'],['Positive trading-cost allowance',10,'A nonzero estimate was included; it may differ from actual venue costs.'],['Post-trade review saved',25,'A review is recorded, not automatically graded for insight.'],['No observed risk increase after a loss',20,'Compare risk as a percentage of balance with the most recent closed loss before entry. If none applies, these points are retained.']];
 $('disciplineBreakdown').innerHTML=components.map(([title,points,text])=>`<div class="score-rule"><b>${title}<span>${points} pts</span></b><p>${text}</p></div>`).join('');
 $('disciplineRules').innerHTML=habitRules.map(([yes,no],i)=>`<article class="habit-pair"><span class="eyebrow">HABIT ${String(i+1).padStart(2,'0')}</span><p class="habit-do"><b>DO ✓</b> ${yes}</p><p class="habit-dont"><b>DON’T ×</b> ${no}</p></article>`).join('');
 $('disciplineRecords').innerHTML=d.rows.length?d.rows.slice().reverse().map(r=>{const t=state.trades.find(t=>t.id===r.id);return `<div class="habit-record"><div><b>${esc(t.asset)} · ${esc(t.direction)}</b><small>${pht(t.closedAt)} PHT · planned risk ${r.riskPercent.toFixed(2)}% · ${t.uncertain?'conservative outcome':'candle-based outcome'}</small></div><strong>${r.score} / 100</strong><p>${r.parts.review?'Review saved':'Review missing: add one in Battle journal'}.${r.parts.risk?'':' Planned risk exceeded the 2% guideline.'}${r.parts.steady?'':' Planned risk % increased after the previous closed loss.'}${r.parts.costs?'':' No positive cost allowance.'}</p></div>`}).join(''):'<p class="empty">No closed positions to score. You can learn and review the do’s and don’ts now.</p>';
}
// Keep learning and habit dashboards current after local edits or cloud restores.
const oldProfileRender=renderProfile;renderProfile=function(){oldProfileRender();renderAcademy();renderDiscipline()};
const tourSteps=[
 {page:'lobby',target:'.player-strip',title:'Your training dashboard',text:'Balance is simulated. HP measures training loss and EXP rewards learning. Account identity in the top bar tells you whether cloud sign-in is active.'},
 {page:'beginner',target:'.study-hero',title:'Learn in small steps',text:'Start the six-unit path, reveal a recall card, then answer a short quiz. Missed questions explain the answer and return for practice. No trade is needed.'},
 {page:'arena',target:'#coinCards',title:'Choose a market',text:'Select BTC, ETH or SOL. These are Kraken spot references for a paper simulator. Check freshness; futures execution prices can differ.'},
 {page:'arena',target:'.chart-coach',title:'Read the chart with a tutor',text:'Turn on EMA and support/resistance layers, inspect a candle, and use Trend, Levels and Risk map. The built-in tutor uses transparent rules; ChatGPT review is a separate manual step.'},
 {page:'arena',target:'#planner',title:'Prepare a paper entry',text:'Choose Limit, Breakout + retest, or Enter now. Review SL, TP, dollar risk, margin and HP. This tour never submits a trade. Immediate entries require a separate confirmation.'},
 {page:'journal',target:'#journalRows',title:'Keep an honest journal',text:'After a closed result, save a reflection: what happened, why, and what you learned. Ambiguous market history is labeled uncertain, never invented as a win.'},
 {page:'discipline',target:'#disciplineOverview',title:'Evaluate habits separately',text:'Your score tracks recorded plans, risk, costs, reviews and post-loss sizing consistency. Read the formula and do’s/don’ts. Profit and discipline are different measures.'},
 {page:'settings',target:'#cloudState',title:'Save, sign in and return',text:'Sign in with your Bantay account for cloud sync. Guest saves stay on this browser. You can export a backup here and restart this walkthrough from the header anytime.'}
];
let tourIndex=0,tourActive=false;
function clearTourFocus(){document.querySelectorAll('.tour-focus').forEach(el=>el.classList.remove('tour-focus'))}
function displayTour(){const step=tourSteps[tourIndex];clearTourFocus();location.hash=step.page;route();$('tourCoach').hidden=false;document.body.classList.add('touring');$('tourCounter').textContent=`APP WALKTHROUGH · ${tourIndex+1} / ${tourSteps.length}`;$('tourHeading').textContent=step.title;$('tourDescription').textContent=step.text;$('tourPrevious').disabled=tourIndex===0;$('tourNext').textContent=tourIndex===tourSteps.length-1?'Finish ✓':'Next →';const target=document.querySelector(step.target);if(target){target.classList.add('tour-focus');target.scrollIntoView({behavior:'instant',block:'start'})}}
function endTour(){tourActive=false;clearTourFocus();document.body.classList.remove('touring');$('tourCoach').hidden=true;document.querySelector('.tutorial-launch').focus()}
document.querySelectorAll('[data-start-tour]').forEach(b=>b.onclick=()=>{if($('mobileMoreDialog').open)$('mobileMoreDialog').close();tourActive=true;tourIndex=0;displayTour()});
$('startGuide').onclick=()=>{tourActive=true;tourIndex=0;displayTour()};$('endTour').onclick=endTour;
$('tourPrevious').onclick=()=>{if(tourIndex>0){tourIndex--;displayTour()}};
$('tourNext').onclick=async()=>{if(tourIndex<tourSteps.length-1){tourIndex++;displayTour();return}endTour();try{await mutate(s=>{s.guideStep=5});toast('Walkthrough complete. Replay it anytime from the header.')}catch(e){toast('Walkthrough finished; progress could not save: '+e.message)}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&tourActive)endTour()});
$('mobileMoreButton').onclick=()=>$('mobileMoreDialog').showModal();$('closeMobileMore').onclick=()=>$('mobileMoreDialog').close();
$('mobileMoreDialog').querySelectorAll('a').forEach(a=>a.onclick=()=>$('mobileMoreDialog').close());
function syncNavigation(){const current=location.hash.slice(1)||'lobby';document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});$('mobileMoreButton').classList.toggle('active',['discipline','replay','research','learn','settings'].includes(current))}
window.addEventListener('hashchange',()=>{syncNavigation();if(tourActive){const target=document.querySelector(tourSteps[tourIndex].target);if(target)target.scrollIntoView({behavior:'instant',block:'start'})}});renderAcademy();renderDiscipline();syncNavigation();
