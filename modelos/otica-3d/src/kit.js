import * as THREE from 'three';
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const seg=(t,a,b)=>{const x=clamp((t-a)/(b-a));return x*x*x*(x*(x*6-15)+10)};
export const hold=(t,a,b,f=.25)=>seg(t,a,a+f)*(1-seg(t,b-f,b));   // entra, fica, sai
export const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

// Palco: canvas transparente (a cor de fundo vive no CSS), luz de estúdio, render só quando algo muda
export function createStage(canvas,{fov=28,env}={}){
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(fov,1,.1,400);
  const pm=new THREE.PMREMGenerator(renderer);
  scene.environment=pm.fromScene(env||studio(),.02).texture;
  const stage={renderer,scene,camera,aspect:1,dirty:true,update:()=>false,invalidate(){stage.dirty=true},
    fit:(w,h)=>Math.max(h/2,w/2/camera.aspect)/Math.tan(THREE.MathUtils.degToRad(camera.fov/2))};
  const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio,w<760?1.5:1.75));renderer.setSize(w,h,false);
    camera.aspect=stage.aspect=w/h;camera.updateProjectionMatrix();stage.dirty=true};
  new ResizeObserver(size).observe(canvas);size();
  let last=performance.now();
  renderer.setAnimationLoop(now=>{const dt=Math.min(.05,(now-last)/1000);last=now;
    if(document.hidden)return;
    if(stage.update(dt)||stage.dirty){stage.dirty=false;renderer.render(scene,camera)}});
  return stage;
}
// Softboxes: são eles que desenham os brilhos longos em metal, vidro e verniz
export function studio(){
  const s=new THREE.Scene();s.background=new THREE.Color(.035,.035,.04);
  const box=(w,h,x,y,z,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i,i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  box(14,3,0,9,3,9);box(2.2,12,-9,1,4,7);box(2.2,12,9,2,2,5);box(10,1.2,0,-7,6,1.6);box(5,5,3,4,-10,5);
  return s;
}
// Rolagem -> tempo em "telas" (1 = 100vh), com inércia
export function scrollTrack(el,k=7){
  let t=0;const goal=()=>clamp(-el.getBoundingClientRect().top/innerHeight,0,el.offsetHeight/innerHeight-1);
  return{get t(){return t},step(dt){const g=goal(),o=t;t=calm||Math.abs(g-t)<.0004?g:lerp(t,g,1-Math.exp(-k*dt));return t!==o}};
}
// Valor com mola curta, para cliques (desmontar, abrir)
export const spring=(v=0,k=5)=>({v,to:v,step(dt){const o=this.v;this.v=calm||Math.abs(this.to-o)<.0004?this.to:lerp(o,this.to,1-Math.exp(-k*dt));return this.v!==o}});
// Desenho técnico a partir da própria peça
export function blueprint(meshes,color,angle=32){
  const g=new THREE.Group(),mat=new THREE.LineBasicMaterial({color,transparent:true});
  meshes.forEach(m=>{const l=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,angle),mat);
    l.position.copy(m.userData.home||m.position);l.quaternion.copy(m.quaternion);l.scale.copy(m.scale);g.add(l)});
  g.draw=p=>{mat.opacity=clamp(p*2)*.8;g.visible=p>.001;g.children.forEach(l=>l.geometry.setDrawRange(0,Math.floor(l.geometry.attributes.position.count*p/2)*2))};
  return g;
}
// Textos presos ao tempo da rolagem: <div data-beat="5.4,6.6">
export function beats(root=document){
  const els=[...root.querySelectorAll('[data-beat]')].map(el=>{const[a,b]=el.dataset.beat.split(',').map(Number);return{el,a,b}});
  return t=>els.forEach(({el,a,b})=>{const o=hold(t,a,b);el.style.setProperty('--o',o.toFixed(3));el.classList.toggle('on',o>.02);el.inert=o<.5});
}
// Câmera que voa entre estações: {pos:[x,y,z], at:[x,y,z], fov, look:[yaw,pitch]} (look = limites do arrasto)
export function flyer(stage,stations,start){
  const cam=stage.camera,A=new THREE.Vector3(),B=new THREE.Vector3(),pos=new THREE.Vector3(),at=new THREE.Vector3();
  let from,to=stations[start],name=start,k=1,dur=1,yaw=0,pitch=0,ty=0,tp=0,done;
  pos.set(...to.pos);at.set(...to.at);let fov=to.fov||40;
  const f={get name(){return name},get k(){return k},
    go(n,s=2){if(n===name)return Promise.resolve();done&&done();from={pos:pos.clone(),at:at.clone().sub(pos).applyAxisAngle(new THREE.Vector3(0,1,0),yaw).add(pos),fov};
      to=stations[n];name=n;k=0;dur=calm?.001:s;yaw=pitch=ty=tp=0;stage.invalidate();return new Promise(r=>done=r)},
    step(dt){let moved=false;
      if(k<1){k=Math.min(1,k+dt/dur);const e=seg(k,0,1);A.copy(from.pos);B.set(...to.pos);pos.lerpVectors(A,B,e);
        pos.y+=Math.sin(Math.PI*e)*A.distanceTo(B)*(to.arc??.12);at.lerpVectors(from.at,B.set(...to.at),seg(k,0,.85));
        fov=lerp(from.fov,to.fov||40,e)+Math.sin(Math.PI*e)*8;moved=true;if(k===1&&done){done();done=null}}
      const g=1-Math.exp(-9*dt),oy=yaw,op=pitch;yaw=lerp(yaw,ty,g);pitch=lerp(pitch,tp,g);
      if(Math.abs(yaw-oy)+Math.abs(pitch-op)>1e-5)moved=true;
      cam.position.copy(pos);cam.up.set(0,1,0);cam.lookAt(at);cam.rotateOnWorldAxis(cam.up,yaw);cam.rotateX(pitch);
      const nf=stage.aspect<.8?Math.min(75,fov*1.45):fov;if(cam.fov!==nf){cam.fov=nf;cam.updateProjectionMatrix()}
      return moved}};
  const el=stage.renderer.domElement;let last=null;el.style.touchAction='pan-y';
  el.addEventListener('pointerdown',e=>{last=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!last||k<1)return;const q=cam.fov/el.clientHeight*Math.PI/180,[ly,lp]=to.look||[.35,.15];
    ty=clamp(ty+(e.clientX-last[0])*q,-ly,ly);tp=clamp(tp+(e.clientY-last[1])*q,-lp,lp);last=[e.clientX,e.clientY];stage.invalidate()});
  ['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,()=>last=null));
  return f;
}
// Botões HTML presos a pontos 3D: [{el, p:[x,y,z], show:()=>bool}]
export function hotspots(stage,list){const v=new THREE.Vector3();return()=>list.forEach(({el,p,show})=>{
  v.set(...p).project(stage.camera);const ok=show()&&v.z<1&&Math.abs(v.x)<.96&&Math.abs(v.y)<.92;el.hidden=!ok;
  if(ok)el.style.transform=`translate(${((v.x+1)/2*stage.renderer.domElement.clientWidth).toFixed(1)}px,${((1-v.y)/2*stage.renderer.domElement.clientHeight).toFixed(1)}px) translate(-50%,-50%)`})}
// Foto 360 (equiretangular 2:1) como ambiente em volta de um ponto
export async function pano(url,center,turn=0){const t=await new THREE.TextureLoader().loadAsync(url);t.colorSpace=THREE.SRGBColorSpace;
  t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;const m=new THREE.Mesh(new THREE.SphereGeometry(60,64,40),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,toneMapped:false,transparent:true}));
  m.position.set(...center);m.rotation.y=turn;m.visible=false;return m}
// Sequência de quadros (vídeo gerado ou gravado) controlada pela rolagem: draw(0..1)
export function frames(canvas,url,n){const x=canvas.getContext('2d'),im=[];let cur=-1,want=0;
  const paint=()=>{let i=want;while(i>=0&&!(im[i]&&im[i].complete&&im[i].naturalWidth))i--;if(i<0||i===cur)return;cur=i;const m=im[i],w=canvas.width=canvas.clientWidth*Math.min(2,devicePixelRatio),h=canvas.height=canvas.clientHeight*Math.min(2,devicePixelRatio),s=Math.max(w/m.naturalWidth,h/m.naturalHeight);
    x.drawImage(m,(w-m.naturalWidth*s)/2,(h-m.naturalHeight*s)/2,m.naturalWidth*s,m.naturalHeight*s)};
  const load=i=>{if(im[i]||i>=n)return;const m=im[i]=new Image();m.onload=paint;m.src=url(i)};
  for(let i=0;i<n;i+=8)load(i);addEventListener('load',()=>{for(let i=0;i<n;i++)load(i)});new ResizeObserver(()=>{cur=-1;paint()}).observe(canvas);
  return p=>{want=Math.round(clamp(p)*(n-1));paint()}}
