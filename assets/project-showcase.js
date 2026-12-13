// Presentation-only illustrations. Project facts come from the existing portfolio.
const showcaseMeta={
 naukri247:{label:'naukri247',caption:'Career sites, crawled into one search',icon:'<circle cx="78" cy="74" r="40"/><path d="m107 103 36 36"/><path d="M58 64h40M58 78h28M58 92h34"/><circle cx="128" cy="40" r="8" class="lit-soft"/><circle cx="150" cy="66" r="5" class="lit"/>'},
 sentinel:{label:'Sentinel',caption:'Observability & remediation',icon:'<rect x="20" y="27" width="140" height="90" rx="15"/><path d="M24 76h35l11-27 15 49 15-38 12 16h43"/><circle cx="143" cy="43" r="3" class="lit"/><path d="M49 131h82M90 117v14"/>'},
 gwiz:{label:'GWiz',caption:'A Workspace assistant, with approval',icon:'<rect x="22" y="30" width="136" height="91" rx="14"/><path d="M22 51h136M42 69h41M42 82h30M42 95h51"/><rect x="99" y="64" width="45" height="42" rx="10" class="lit-soft"/><path d="m110 84 8 8 15-18"/><circle cx="37" cy="41" r="2"/><circle cx="47" cy="41" r="2"/>'},
 jobpilot:{label:'Job Pilot',caption:'Job search & approved outreach',icon:'<rect x="31" y="35" width="99" height="89" rx="13"/><path d="M49 56h61M49 71h45M49 86h32"/><path d="m100 115 52-49-16 64-14-24z" class="lit-soft"/><path d="m122 106 30-40"/>'},
 setu:{label:'Setu',caption:'Five sources. One federated view.',icon:'<path d="M90 77 35 36M90 77l58-41M90 77v55M90 77 28 99M90 77l65 25"/><circle cx="90" cy="77" r="23" class="lit-soft"/><circle cx="35" cy="36" r="13"/><circle cx="148" cy="36" r="13"/><circle cx="90" cy="132" r="13"/><circle cx="28" cy="99" r="13"/><circle cx="155" cy="102" r="13"/><path d="m79 78 8 8 16-18"/>'},
 microbiome:{label:'Gut Microbiome',caption:'ELECTRA, trained from scratch',icon:'<path d="M52 24c0 31 76 34 76 65s-76 34-76 65M128 24c0 31-76 34-76 65s76 34 76 65M57 38h66M67 54h46M68 121h44M57 138h66M55 87h70"/><circle cx="90" cy="88" r="7" class="lit"/>'},
 vajrakavach:{label:'VajraKavach',caption:'Security designed into the platform',icon:'<path d="M90 22 145 43v38c0 32-27 52-55 64-28-12-55-32-55-64V43z"/><rect x="65" y="70" width="50" height="37" rx="8" class="lit-soft"/><path d="M75 70V59a15 15 0 0 1 30 0v11M90 83v11"/>'},
 coexist:{label:'CoExist Alert',caption:'An early warning, a human response',icon:'<circle cx="90" cy="82" r="12" class="lit"/><path d="M90 95v39M67 106h46M60 49a43 43 0 0 0 0 65M120 49a43 43 0 0 1 0 65M45 34a63 63 0 0 0 0 96M135 34a63 63 0 0 1 0 96M71 134h38"/>'},
 tradevault:{label:'TradeVault',caption:'Trading history, reproducible risk',icon:'<rect x="23" y="29" width="134" height="97" rx="13"/><path d="M42 47v60M68 60v48M94 45v62M121 52v55M37 110h104"/><rect x="36" y="63" width="12" height="25" rx="2" class="lit-soft"/><rect x="62" y="76" width="12" height="17" rx="2"/><rect x="88" y="54" width="12" height="30" rx="2" class="lit-soft"/><rect x="115" y="66" width="12" height="22" rx="2"/><path d="M60 137h60"/>'},
 entityresolution:{label:'Entity Resolution',caption:'Multilingual matching, candidate to decision',icon:'<rect x="22" y="28" width="48" height="65" rx="7"/><rect x="108" y="70" width="48" height="65" rx="7"/><path d="M35 44h22M35 55h17M35 66h22M120 87h22M120 98h18M120 109h22M70 60h24l-9-9M94 60l-9 9M108 107H84l9-9M84 107l9 9"/><circle cx="92" cy="84" r="10" class="lit-soft"/>'},
 deletionaudit:{label:'Deletion Audit',caption:'Is the data really gone? Checked.',icon:'<rect x="36" y="26" width="86" height="110" rx="10"/><path d="M52 50h54M52 64h40M52 78h48"/><circle cx="122" cy="112" r="26" class="lit-soft"/><path d="m110 112 8 8 16-18"/>'},
 adbudget:{label:'Ad Budget Agent',caption:'Budgets planned, arithmetic checked',icon:'<rect x="24" y="32" width="132" height="94" rx="13"/><path d="M44 106V82M70 106V66M96 106V74M122 106V54"/><circle cx="122" cy="46" r="6" class="lit"/><path d="M40 52h40" class="lit-soft"/>'}
};
const projectObject=(key,large=false)=>`<div class="project-object object-${key}${large?' object-large':''}" aria-hidden="true"><div class="object-shadow"></div><svg viewBox="0 0 180 170">${showcaseMeta[key].icon}</svg><span class="object-orbit"></span></div>`;
document.querySelectorAll('[data-project-choice]').forEach(link=>{
 const key=link.dataset.projectChoice,meta=showcaseMeta[key];
 link.innerHTML=`${projectObject(key)}<span class="choice-name">${meta.label}<i aria-hidden="true">↗</i></span><span class="choice-caption">${meta.caption}</span>`;
});
document.querySelectorAll('.signal-project[data-project]').forEach(article=>{
 const key=article.dataset.project,p=projects[key],art=article.querySelector('.project-art');
 art.innerHTML=`<div class="project-view" aria-live="polite"></div><p class="project-visual-note mono">CONCEPTUAL VISUAL / ${p.number}</p>`;
 const view=art.querySelector('.project-view');
 const renderView=(phase)=>{
  if(phase==='overview')view.innerHTML=`<div class="project-overview-art">${projectObject(key,true)}<span class="overview-art-label mono">${p.kind}</span></div>`;
  if(phase==='system')view.innerHTML=graph(p);
  if(phase==='evidence')view.innerHTML=`<div class="project-evidence"><span class="mono">RECORDED PROJECT EVIDENCE</span>${p.stats.map((s,i)=>`<p><span class="mono">0${i+1}</span><strong>${s}</strong></p>`).join('')}<small>${key==='sentinel'?'Lab testbed; real telemetry, injected faults and held-out replays.':key==='microbiome'?'Within-study and held-out-study results are different evaluations.':key==='setu'?'Figures are the recorded Part A snapshot; Part B scope is described in the details.':key==='entityresolution'?'Labelled US/India holdout; 0.991 precedes the final combiner refit.':key==='naukri247'?'Listing count read from the live catalog on 13 December 2026; classifier figures are on a labelled benchmark.':key==='deletionaudit'?'Accuracy is on the 32 labelled public samples, not on all 518 requests.':key==='adbudget'?'The 37 worked samples are the only labelled data and also guided development.':'Recorded evaluation figures; the project details preserve their scope.'}</small></div>`;
 };
 renderView('overview');
 const steps=document.createElement('div');steps.className='project-steps';steps.setAttribute('role','group');steps.setAttribute('aria-label',`${p.name} visual views`);
 steps.innerHTML='<button aria-pressed="true" data-phase="overview"><span>01</span> Overview</button><button aria-pressed="false" data-phase="system"><span>02</span> System view</button><button aria-pressed="false" data-phase="evidence"><span>03</span> Evidence</button>';
 article.querySelector('.project-copy>p:not(.project-subtitle)').after(steps);
 steps.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
  steps.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));renderView(btn.dataset.phase);
 }));
});
const projectArticles=[...document.querySelectorAll('.signal-project[id]')],projectNav=[...document.querySelectorAll('.project-switcher a')];
let currentProject;
function trackProject(){
 if(document.querySelector('.project-deck.is-active'))return;
 const threshold=innerWidth<=650?170:230;
 const active=projectArticles.filter(a=>a.getBoundingClientRect().top<=threshold).at(-1);
 if(active?.id===currentProject)return;currentProject=active?.id;
 projectNav.forEach(a=>{if(a.hash==='#'+currentProject)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
}
addEventListener('scroll',trackProject,{passive:true});trackProject();
