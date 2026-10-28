(() => {
 const list=document.querySelector('.project-detail-list');if(!list)return;
 const cards=[...list.querySelectorAll('.signal-project')];if(!cards.length)return;
 const scene=document.createElement('div');scene.className='project-deck';
 const stage=document.createElement('div');stage.className='project-deck-stage';
 const status=document.createElement('span');status.className='deck-status mono';status.setAttribute('aria-hidden','true');
 list.before(scene);scene.append(stage);stage.append(list,status);
 cards.forEach((card,i)=>{
  const label=document.createElement('div');label.className='stack-project-label';label.setAttribute('aria-hidden','true');
  label.innerHTML=`<span>${String(i+1).padStart(2,'0')} / ${card.querySelector('h3').textContent}</span><span>PROJECT ${String(i+1).padStart(2,'0')} OF ${String(cards.length).padStart(2,'0')}</span>`;
  card.prepend(label);
 });
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=false,frame=0,step=560,top=150,stageHeight=760,cardHeight=676,current=0,layoutPending=true,initial=true;
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 function layout(){
  layoutPending=false;const wasEnabled=enabled;
  top=document.querySelector('.site-header').offsetHeight+document.querySelector('.project-switcher').offsetHeight+10;
  stageHeight=innerHeight-top-18;cardHeight=Math.min(650,stageHeight-84);stageHeight=cardHeight+84;step=Math.max(420,cardHeight*.82);
  let next=innerWidth>1050&&innerHeight>=800&&!reduce.matches&&!document.body.classList.contains('motion-paused')&&cardHeight>=500;
  scene.style.setProperty('--deck-top',top+'px');scene.style.setProperty('--deck-height',stageHeight+'px');scene.style.setProperty('--deck-card-height',cardHeight+'px');
  scene.classList.toggle('is-active',next);
  if(next){
   const needsMoreSpace=cards.some(card=>Math.max(card.querySelector('.project-copy').scrollHeight,card.querySelector('.project-art').scrollHeight)>cardHeight-92);
   if(needsMoreSpace)next=false;
  }
  enabled=next;scene.classList.toggle('is-active',enabled);
  if(enabled){scene.style.height=(stageHeight+(cards.length-1+.55)*step)+'px';cards.forEach(c=>c.classList.add('seen'));}
  else{
   scene.style.removeProperty('height');cards.forEach(card=>{for(const key of ['transform','opacity','z-index','pointer-events'])card.style.removeProperty(key);card.inert=false;});
   if(wasEnabled){const y=cards[current].getBoundingClientRect().top+scrollY-top;scrollTo({top:y,behavior:'instant'});}
  }
 }
 function startY(){return scene.getBoundingClientRect().top+scrollY-top;}
 function go(index,behavior='smooth'){
  if(!enabled)return;scrollTo({top:startY()+step*index,behavior});
 }
 function render(){
  frame=0;if(layoutPending)layout();if(!enabled)return;
  const p=clamp((scrollY-startY())/step,0,cards.length-1+.55);
  current=clamp(Math.floor(p+.48),0,cards.length-1);
  const stackTop=16+Math.min(p,8)*8.5;
  cards.forEach((card,i)=>{
   const age=p-i,past=age>=0;
   const y=past?stackTop-Math.min(age,8)*10:stackTop+(-age)*(cardHeight+45);
   const scale=past?1-Math.min(age,8)*.016:1;
   card.style.transform=`translateY(${y.toFixed(2)}px) scale(${scale.toFixed(4)})`;
   card.style.zIndex=String(i+1);card.style.opacity=y<stageHeight+20?'1':'0';
   card.inert=i!==current;card.style.pointerEvents=i===current?'auto':'none';
   card.dataset.stackState=i<current?'stacked':i===current?'current':'upcoming';
  });
  status.textContent=`${String(current+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')} · SCROLL TO STACK`;
  document.querySelectorAll('.project-switcher a').forEach(link=>{if(link.hash==='#'+cards[current].id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
  if(initial){initial=false;const index=cards.findIndex(card=>'#'+card.id===location.hash);if(index>=0)go(index,'instant');}
 }
 function schedule(reflow=false){if(reflow)layoutPending=true;if(!frame)frame=requestAnimationFrame(render);}
 document.querySelectorAll('a[href^="#project-"]').forEach(link=>link.addEventListener('click',event=>{
  if(!enabled)return;const index=cards.findIndex(card=>'#'+card.id===link.hash);if(index<0)return;
  event.preventDefault();history.pushState(null,'',link.hash);go(index);
 }));
 addEventListener('popstate',()=>{const i=cards.findIndex(c=>'#'+c.id===location.hash);if(i>=0)go(i);});
 addEventListener('scroll',()=>schedule(),{passive:true});addEventListener('resize',()=>schedule(true),{passive:true});
 new MutationObserver(()=>schedule(true)).observe(document.body,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',()=>schedule(true));document.fonts.ready.then(()=>schedule(true));
 schedule(true);
})();
