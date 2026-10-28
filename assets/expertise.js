const skillScenes=[...document.querySelectorAll('.skill-scene')];
if(skillScenes.length){
 const clampSkill=x=>Math.min(1,Math.max(0,x));let skillFrame=false,needsSkillLayout=true;
 const reducedSkillMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const staticSkills=()=>innerWidth<=1050||innerHeight<740||document.body.classList.contains('motion-paused')||reducedSkillMotion.matches;
 function renderSkills(){
  skillFrame=false;const isStatic=staticSkills();
  if(needsSkillLayout){
   skillScenes.forEach(scene=>{
    scene.classList.toggle('is-static',isStatic);
    if(isStatic){scene.style.removeProperty('--scene-height');return;}
    const copy=scene.querySelector('.skill-copy'),cards=[...scene.querySelectorAll('.skill-focus-card')];
    const contentHeight=Math.max(330,copy.scrollHeight,...cards.map(card=>card.offsetHeight));
    scene.style.setProperty('--scene-height',Math.ceil(contentHeight+96)+'px');
   });
   needsSkillLayout=false;
  }
  skillScenes.forEach(scene=>{
   const stage=scene.querySelector('.skill-stage'),cards=[...scene.querySelectorAll('.skill-focus-card')],rect=scene.getBoundingClientRect();
   const p=isStatic?0:clampSkill((88-rect.top)/Math.max(1,scene.offsetHeight-stage.offsetHeight));
   stage.style.setProperty('--scene-progress',p.toFixed(4));
   const mix=clampSkill((p-.12)/.72);
   cards.forEach((card,i)=>{
    const opacity=isStatic||i===0?1:mix;
    card.style.opacity=String(opacity);card.style.transform=isStatic?'none':`translateY(-50%) translateX(${i?(1-mix)*180:0}px)`;
    card.style.pointerEvents=opacity>.5?'auto':'none';card.toggleAttribute('inert',!isStatic&&opacity<=.5);
   });
   scene.querySelectorAll('[data-skill-phase]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===(mix>.5?1:0))));
  });
 }
 function scheduleSkills(layout=false){if(layout)needsSkillLayout=true;if(!skillFrame){skillFrame=true;requestAnimationFrame(renderSkills);}}
 skillScenes.forEach(scene=>scene.querySelectorAll('[data-skill-phase]').forEach(btn=>btn.addEventListener('click',()=>{
  if(staticSkills())return;
  const phase=Number(btn.dataset.skillPhase),top=scene.getBoundingClientRect().top+scrollY;
  const distance=scene.offsetHeight-scene.querySelector('.skill-stage').offsetHeight;
  scrollTo({top:top-88+distance*(phase?.92:.06),behavior:'smooth'});
 })));
 addEventListener('scroll',()=>scheduleSkills(),{passive:true});
 addEventListener('resize',()=>scheduleSkills(true),{passive:true});
 reducedSkillMotion.addEventListener('change',()=>scheduleSkills(true));
 new MutationObserver(()=>scheduleSkills(true)).observe(document.body,{attributes:true,attributeFilter:['class']});
 document.fonts.ready.then(()=>scheduleSkills(true));
 renderSkills();
}
