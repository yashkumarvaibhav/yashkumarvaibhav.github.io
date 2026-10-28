import * as THREE from './vendor/three.module.min.js';

const canvas=document.querySelector('#signal-canvas');
if(canvas){
 let renderer;
 try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});}
 catch{await import('./hero-flow-fallback.js');}
 if(renderer)buildScene(renderer);
}

function buildScene(renderer){
 const mobile=matchMedia('(max-width:650px)').matches;
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const scene=new THREE.Scene();scene.fog=new THREE.FogExp2('#15110f',.027);
 const camera=new THREE.PerspectiveCamera(36,1,.1,100);camera.position.set(9,6,24);camera.lookAt(0,0,0);
 renderer.setClearColor('#15110f',0);renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1:1.4));
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 const root=new THREE.Group();root.rotation.set(.12,-.35,-.10);scene.add(root);
 scene.add(new THREE.AmbientLight('#d8d2cc',1.1));
 const key=new THREE.DirectionalLight('#fff3e5',4.0);key.position.set(-4,8,7);scene.add(key);
 const rim=new THREE.PointLight('#f3ae7b',22,20,2);rim.position.set(2,1,4);scene.add(rim);
 const back=new THREE.PointLight('#e4ded5',24,18,2);back.position.set(-4,-2,-3);scene.add(back);
 const shellMat=new THREE.MeshStandardMaterial({color:'#55504a',metalness:.32,roughness:.48});
 const coreMat=new THREE.MeshPhysicalMaterial({color:'#d1c6b6',metalness:.27,roughness:.32,clearcoat:.3,clearcoatRoughness:.35,flatShading:true});
 const edgeMat=new THREE.LineBasicMaterial({color:'#bda58e',transparent:true,opacity:.25});
 const hotMat=new THREE.MeshBasicMaterial({color:'#e99c67'});
 let seed=194;const random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
 const glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=128;
 const glowCtx=glowCanvas.getContext('2d'),rad=glowCtx.createRadialGradient(64,64,0,64,64,64);
 rad.addColorStop(0,'#fff9df');rad.addColorStop(.08,'#ffb16cbb');rad.addColorStop(.3,'#ff792e38');rad.addColorStop(1,'#ff792e00');glowCtx.fillStyle=rad;glowCtx.fillRect(0,0,128,128);
 const glowTexture=new THREE.CanvasTexture(glowCanvas);
 function glow(parent,size,opacity=.5){const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture,color:'#ff9956',transparent:true,opacity,blending:THREE.AdditiveBlending,depthWrite:false}));sprite.scale.setScalar(size);parent.add(sprite);return sprite;}
 function edges(mesh,opacity=.55){const e=new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry),edgeMat.clone());e.material.opacity=opacity;mesh.add(e);return e;}
 function label(parent,text,y=-1){
  const c=document.createElement('canvas');c.width=512;c.height=72;const ctx=c.getContext('2d');ctx.textAlign='center';ctx.fillStyle='#d6b297';ctx.font='24px monospace';ctx.fillText(text,256,43);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:.7,depthWrite:false}));s.scale.set(3.3,.46,1);s.position.y=y;s.visible=!mobile;parent.add(s);
 }
 const core=new THREE.Group();root.add(core);
 const heart=new THREE.Mesh(new THREE.IcosahedronGeometry(.9,0),coreMat);core.add(heart);edges(heart,.85);
 const cortex=new THREE.Mesh(new THREE.IcosahedronGeometry(1.65,0),new THREE.MeshBasicMaterial({color:'#d7c6b3',wireframe:true,transparent:true,opacity:.13}));core.add(cortex);
 const inner=new THREE.Mesh(new THREE.OctahedronGeometry(.58),hotMat);core.add(inner);glow(core,7.5,.055);
 const nodeSpecs=[
  {p:[-3.9,3.7,-.8],type:'server',name:'API / COMPUTE'},
  {p:[2.9,4.0,-2.0],type:'server',name:'DISTRIBUTED SERVICES'},
  {p:[4.5,.4,-.9],type:'data',name:'EVENTS / STORAGE'},
  {p:[-4.0,-1.9,1.4],type:'agent',name:'RESEARCH AGENT'},
  {p:[-.8,-4.3,1.3],type:'agent',name:'BUILD AGENT'},
  {p:[3.4,-3.2,.5],type:'agent',name:'VERIFY AGENT'}
 ];
 const nodes=nodeSpecs.map((spec,index)=>{
  const g=new THREE.Group();g.position.fromArray(spec.p);g.rotation.y=index*.7;root.add(g);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.83,.98,.10,6),shellMat);base.position.y=-.62;g.add(base);edges(base,.45);
  if(spec.type==='server'){
   for(let i=0;i<4;i++){
    const blade=new THREE.Mesh(new THREE.BoxGeometry(1.08,.20,.78),shellMat);blade.position.y=i*.28-.35;g.add(blade);edges(blade,.38);
    for(let j=0;j<4;j++){const led=new THREE.Mesh(new THREE.BoxGeometry(.055,.028,.02),hotMat);led.position.set(-.34+j*.17,blade.position.y,.403);g.add(led);}
   }
  }else if(spec.type==='data'){
   for(let i=0;i<3;i++){const disc=new THREE.Mesh(new THREE.CylinderGeometry(.56,.56,.24,32),shellMat);disc.position.y=i*.3-.25;g.add(disc);edges(disc,.38);}
  }else{
   const shard=new THREE.Mesh(new THREE.OctahedronGeometry(.61),coreMat);shard.position.y=.1;g.add(shard);edges(shard,.7);
   const cage=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(.87,0)),new THREE.LineBasicMaterial({color:'#ed995b',transparent:true,opacity:.26}));g.add(cage);g.userData.cage=cage;
  }
  glow(g,3.8,.035);label(g,spec.name,-1.12);g.userData.baseY=g.position.y;return g;
 });
 const curves=[],flowMats=[];
 function cable(a,b,offset,index){
  const middle=a.clone().add(b).multiplyScalar(.5);middle.z+=1.0+offset;middle.y+=.6;
  const curve=new THREE.CatmullRomCurve3([a,middle,b]);curves.push(curve);
  for(let strand=0;strand<2;strand++){
   const pts=curve.getPoints(70).map((p,j)=>p.add(new THREE.Vector3(Math.sin(j*.13+strand)*.045*strand,0,strand*.045)));
   const path=new THREE.CatmullRomCurve3(pts),tube=new THREE.TubeGeometry(path,70,.022,6,false);
   const mat=new THREE.ShaderMaterial({uniforms:{uTime:{value:0},uOffset:{value:index*.117+strand*.07}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vUv;uniform float uTime;uniform float uOffset;void main(){float p=fract(vUv.x-uTime*.12+uOffset);float trail=smoothstep(.60,.92,p)*(1.-smoothstep(.96,1.,p));vec3 color=mix(vec3(.35,.25,.18),vec3(.95,.52,.27),trail);gl_FragColor=vec4(color,.12+trail*.55);}`
   });flowMats.push(mat);root.add(new THREE.Mesh(tube,mat));
  }
 }
 nodes.forEach((node,i)=>cable(node.position,new THREE.Vector3(0,0,0),.3,i));
 [[0,1],[1,2],[3,4],[4,5],[2,5],[0,3]].forEach(([a,b],i)=>cable(nodes[a].position,nodes[b].position,1.2,i+6));
 // Small solid packets add crisp, legible motion against the luminous fibre trails.
 const packetGeo=new THREE.BoxGeometry(.055,.055,.16),packets=[];
 curves.slice(0,6).forEach((curve,i)=>{const mesh=new THREE.Mesh(packetGeo,hotMat);root.add(mesh);packets.push({mesh,curve,offset:i*.17});});
 let visible=true,frame=0,last=0,time=0,lastDraw=0,dirty=true,px=0,py=0;
 const paused=()=>reduced.matches||document.body.classList.contains('motion-paused')||document.body.classList.contains('intro-running');
 function resize(){const r=canvas.getBoundingClientRect();renderer.setSize(r.width,r.height,false);camera.aspect=r.width/Math.max(1,r.height);camera.updateProjectionMatrix();dirty=true;start();}
 function draw(now){
  frame=0;if(!visible||document.hidden)return;
  const delta=Math.max(0,Math.min((now-last)/1000,.06));last=now;if(!paused())time+=delta;
  if(dirty||(!paused()&&now-lastDraw>32)){
   lastDraw=now;dirty=false;
   root.rotation.y=-.35+Math.sin(time*.10)*.12+px*.12;root.rotation.x=.12+py*.08;root.position.y=Math.sin(time*.25)*.08;
   heart.rotation.set(time*.10,time*.13,.35);inner.rotation.set(-time*.14,time*.2,.4);cortex.rotation.y=-time*.06;
   flowMats.forEach(m=>m.uniforms.uTime.value=time);
   nodes.forEach((node,i)=>{node.position.y=node.userData.baseY+Math.sin(time*.5+i)*.07;if(node.userData.cage)node.userData.cage.rotation.set(time*.12+i,time*.08,0);});
   packets.forEach(({mesh,curve,offset})=>{const t=((time*.16+offset)%1+1)%1;mesh.position.copy(curve.getPointAt(t));mesh.lookAt(curve.getPointAt(Math.min(.999,t+.02)));});
   renderer.setRenderTarget(null);renderer.clear();renderer.render(scene,camera);
  }
  if(!paused())frame=requestAnimationFrame(draw);
 }
 function start(){if(!frame){last=performance.now();frame=requestAnimationFrame(draw);}}
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else{cancelAnimationFrame(frame);frame=0;}},{rootMargin:'100px'}).observe(canvas);
 canvas.parentElement.addEventListener('pointermove',event=>{const r=canvas.getBoundingClientRect();px=(event.clientX-r.left)/r.width-.5;py=(event.clientY-r.top)/r.height-.5;dirty=true;start();},{passive:true});
 new MutationObserver(()=>{dirty=true;start();}).observe(document.body,{attributes:true,attributeFilter:['class']});
 reduced.addEventListener('change',()=>{dirty=true;start();});document.addEventListener('visibilitychange',()=>{if(!document.hidden)start();});
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();cancelAnimationFrame(frame);frame=0;});canvas.addEventListener('webglcontextrestored',()=>{dirty=true;start();});
 canvas.dataset.renderer='webgl';resize();
}
