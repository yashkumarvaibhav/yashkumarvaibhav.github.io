const labScenarios={
 naukri247:{description:'Follow a job opening from an employer’s career site into one searchable record. Duplicate postings merge by requisition ID or apply URL.',nodes:['Career site','Crawl & merge','Search'],context:'LIVE SITE · THREE CRAWLS A DAY',steps:['Illustration: crawl an employer’s hiring-system board on schedule.','Illustration: normalize the posting and merge duplicates by requisition ID or apply URL.','Illustration: classify the role and publish it to search.']},
 sentinel:{description:'Follow telemetry through the verifier and into a gated decision in the dry-run testbed.',nodes:['Telemetry','Verify','Gate action'],context:'REAL TELEMETRY · INJECTED FAULTS · DRY-RUN GATE',steps:['Illustration: receive and normalize a telemetry record.','Illustration: check a causal proposal against telemetry and topology.','Illustration: gate the proposed action; dry-run is not autonomous recovery.']},
 gwiz:{description:'Follow a Workspace request through the assistant’s approval boundary. The user decides before a proposed write proceeds.',nodes:['Request','Approval','Workspace'],context:'INVITE-ONLY LIVE APP · USER-APPROVED WRITES',steps:['Illustration: interpret a Workspace request using available tools.','Illustration: pause a proposed write for approval, edit or cancellation.','Illustration: resume an approved operation and return its result.']},
 jobpilot:{description:'Follow a draft outreach message through the CRM’s per-message approval and thread-proof checks. The product’s automation is deterministic.',nodes:['Draft','Safety checks','Approved send'],context:'DETERMINISTIC AUTOMATION · GMAIL APPROVAL BOUNDARY',steps:['Illustration: prepare an outreach message from the CRM.','Illustration: require per-message approval and separate thread proof.','Illustration: only an approved, checked message reaches the send boundary.']},
 setu:{description:'Follow a query through five autonomous sources, then inspect how answered and unavailable evidence stay distinct.',nodes:['Query','Five sources','Evidence'],context:'SYNTHETIC DATA · THREE DATABASE ENGINES + FILESYSTEM JSON',steps:['Illustration: plan wrapper requests for one vehicle query.','Illustration: collect source responses without collapsing timeout into empty.','Illustration: combine provenance and completeness before the verdict.']},
 microbiome:{description:'Follow species sequences through ELECTRA training and held-out-study evaluation. The research result is a batch experiment.',nodes:['Species','ELECTRA','Evaluation'],context:'BATCH RESEARCH · WITHIN-STUDY ≠ HELD-OUT-STUDY',steps:['Illustration: represent abundance-ranked species as token sequences.','Illustration: pretrain and fine-tune the ELECTRA workflow.','Illustration: compare within-study performance with leave-one-study-out results.']},
 vajrakavach:{description:'Follow a message through browser-side encryption. The server receives ciphertext rather than the message’s plaintext.',nodes:['Plaintext','Browser E2EE','Ciphertext'],context:'TEAM COURSE PROJECT · BROWSER-SIDE MESSAGING ENCRYPTION',steps:['Illustration: prepare plaintext inside the sender’s browser.','Illustration: encrypt the content key and message for the recipient.','Illustration: store and deliver ciphertext; decryption belongs to the recipient.']},
 coexist:{description:'Follow a simulated field detection into a tiered warning and Webex dispatch. The sensor field is simulated; the Webex integration is real.',nodes:['Simulated field','Alert rules','Webex dispatch'],context:'SIMULATED SENSORS · REAL WEBEX INTEGRATION',steps:['Illustration: receive a simulated detection or heartbeat.','Illustration: apply corroboration, node-health and escalation rules.','Illustration: plan responder dispatch, including the Webex integration.']},
 tradevault:{description:'Follow realised trade returns through a seeded bootstrap simulation and into a historical risk scenario.',nodes:['Trade history','Seeded bootstrap','Scenario'],context:'HISTORICAL SCENARIO · NOT A FORECAST',steps:['Illustration: collect realised R-multiples and a simulation seed.','Illustration: resample the supplied distribution deterministically.','Illustration: present historical risk scenarios with the limits attached.']},
 entityresolution:{description:'Follow noisy business records through dense candidate retrieval and a classifier cascade. This is the team’s offline competition pipeline.',nodes:['Noisy records','Retrieve','Match'],context:'TEAM COMPETITION PIPELINE · OFFLINE BATCH EVALUATION',steps:['Illustration: normalize records without a shared identifier.','Illustration: retrieve candidates with the multilingual bi-encoder, IVF index and exact keys.','Illustration: score uncertain pairs with the classifier cascade and assemble matches.']},
 deletionaudit:{description:'Follow one deletion request through read-only investigation and code-side checks before a verdict.',nodes:['Evidence','Investigate','Verdict'],context:'SOLO HACKATHON BUILD · OFFLINE REPLAY',steps:['Illustration: gather logs, SQL snapshots, PDFs and screenshots for one request.','Illustration: let the investigator propose facts through function-calling tools.','Illustration: accept a fact only after source, identity and cutoff-time checks.']},
 adbudget:{description:'Follow one marketing request from brief and creative to a checked budget plan.',nodes:['Request','Plan','Budget'],context:'SOLO HACKATHON BUILD · OFFLINE REPLAY',steps:['Illustration: read the brief, campaign data and ad creative.','Illustration: return a schema-validated plan from the model.','Illustration: recompute every allocation in exact arithmetic within budgets and caps.']}
};
const labPicker=document.querySelector('#lab-project');
if(labPicker){
 const keys=Object.keys(projects);let selected=0,generation=0,active=0,open=false,typeahead='',typeaheadAt=0;let timers=[];
 const list=document.querySelector('#lab-project-options'),wrapper=labPicker.closest('.lab-project-picker');
 const play=document.querySelector('[data-run]'),output=document.querySelector('[data-simulation]'),demo=document.querySelector('.lab-demo');
 list.innerHTML=keys.map((key,i)=>`<div class="lab-picker-option" id="lab-option-${key}" role="option" aria-selected="false" data-lab-project="${key}"><span class="lab-option-number">${String(i+1).padStart(2,'0')}</span><span>${projects[key].name}</span><span class="lab-option-check" aria-hidden="true">✓</span></div>`).join('');
 const options=[...list.querySelectorAll('[role="option"]')];
 function highlight(index){
  active=(index+keys.length)%keys.length;
  options.forEach((option,i)=>option.classList.toggle('is-active',i===active));
  if(open){labPicker.setAttribute('aria-activedescendant',options[active].id);const option=options[active],top=option.offsetTop,bottom=top+option.offsetHeight;if(top<list.scrollTop)list.scrollTop=top;else if(bottom>list.scrollTop+list.clientHeight)list.scrollTop=bottom-list.clientHeight;}
 }
 function setOpen(value){
  open=value;list.hidden=!open;labPicker.setAttribute('aria-expanded',String(open));
  if(open){const rect=labPicker.getBoundingClientRect(),below=innerHeight-rect.bottom-18,above=rect.top-(innerWidth<=650?90:106),up=below<240&&above>below;list.classList.toggle('is-up',up);list.style.maxHeight=Math.max(120,Math.min(360,up?above:below))+'px';highlight(selected);}else labPicker.removeAttribute('aria-activedescendant');
 }
 function selectLab(index){
  selected=(index+keys.length)%keys.length;const key=keys[selected],p=projects[key],scenario=labScenarios[key];generation++;timers.forEach(clearTimeout);timers=[];
  labPicker.value=key;document.querySelector('[data-lab-selected]').textContent=p.name;
  options.forEach((option,i)=>option.setAttribute('aria-selected',String(i===selected)));highlight(selected);setOpen(false);
  document.querySelector('[data-lab-position]').textContent=`${String(selected+1).padStart(2,'0')} / ${String(keys.length).padStart(2,'0')}`;
  document.querySelector('[data-lab-title]').textContent=p.name;document.querySelector('[data-lab-kind]').textContent=p.kind;document.querySelector('[data-lab-description]').textContent=scenario.description;
  document.querySelector('[data-lab-diagram-title]').textContent=p.name.toUpperCase()+' / FLOW';document.querySelectorAll('[data-lab-node]').forEach((node,i)=>node.textContent=scenario.nodes[i]);
  document.querySelector('[data-lab-context]').textContent=scenario.context;document.querySelector('[data-lab-detail]').href='#project-'+key;
  output.textContent='Ready. Play a conceptual walkthrough.';play.disabled=false;play.textContent='Play the walkthrough ↗';demo.classList.remove('running');
 }
 list.addEventListener('mousedown',event=>event.preventDefault());
 labPicker.addEventListener('click',()=>setOpen(!open));
 labPicker.addEventListener('keydown',event=>{
  if(event.key==='ArrowDown'||event.key==='ArrowUp'){
   event.preventDefault();if(!open)setOpen(true);else highlight(active+(event.key==='ArrowDown'?1:-1));
  }else if(event.key==='Home'||event.key==='End'){
   event.preventDefault();if(!open)setOpen(true);highlight(event.key==='Home'?0:keys.length-1);
  }else if(event.key==='Enter'||event.key===' '){
   event.preventDefault();if(open)selectLab(active);else setOpen(true);
  }else if(event.key==='Escape'){
   if(open){event.preventDefault();setOpen(false);}
  }else if(event.key==='Tab'){
   if(open)selectLab(active);
  }else if(event.key.length===1&&!event.ctrlKey&&!event.altKey&&!event.metaKey){
   event.preventDefault();const now=performance.now();typeahead=now-typeaheadAt>700?event.key:typeahead+event.key;typeaheadAt=now;
   if(!open)setOpen(true);
   const match=keys.findIndex(key=>projects[key].name.toLowerCase().startsWith(typeahead.toLowerCase()));if(match>=0)highlight(match);
  }
 });
 options.forEach((option,i)=>{option.addEventListener('click',()=>{selectLab(i);labPicker.focus({preventScroll:true});});option.addEventListener('pointermove',()=>{if(open)highlight(i);});});
 document.addEventListener('pointerdown',event=>{if(open&&!wrapper.contains(event.target))setOpen(false);});
 document.addEventListener('focusin',event=>{if(open&&!wrapper.contains(event.target))setOpen(false);});
 document.querySelector('[data-lab-prev]').addEventListener('click',()=>selectLab(selected-1));document.querySelector('[data-lab-next]').addEventListener('click',()=>selectLab(selected+1));
 play.addEventListener('click',()=>{
  const token=++generation,scenario=labScenarios[keys[selected]];play.disabled=true;play.textContent='Following the flow…';demo.classList.add('running');
  output.textContent=scenario.steps[0];
  timers.push(setTimeout(()=>{if(token===generation)output.textContent=scenario.steps[1];},850));timers.push(setTimeout(()=>{if(token===generation)output.textContent=scenario.steps[2];},1700));
  timers.push(setTimeout(()=>{if(token===generation){play.disabled=false;play.textContent='Replay the walkthrough ↗';demo.classList.remove('running');}},2600));
 });
 const initialProject=new URLSearchParams(location.search).get('lab');
 selectLab(Math.max(0,keys.indexOf(initialProject)));
}
