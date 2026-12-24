import * as THREE from 'three';
import {createStage,scrollTrack,spring,blueprint,beats,seg,hold,lerp,clamp,calm} from './kit.js';
import {buildGlasses} from './oculos.js';
const $=s=>document.querySelector(s),root=document.documentElement;
const film=$('#filme'),drop=[...document.querySelectorAll('#titulo i')];
try{start()}catch(e){root.classList.add('sem3d');console.warn(e)}
const inTour=t=>seg(t,6.7,7.1);
function start(){
const stage=createStage($('#palco')),{scene,camera}=stage;
const rig=new THREE.Group(),inner=new THREE.Group();rig.add(inner);scene.add(rig);
const parts=buildGlasses();parts.forEach(p=>inner.add(p));
let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647-.5;
parts.forEach(p=>{const u=p.userData;u.far=new THREE.Vector3(R()*30,R()*19,R()*30+5);u.spin=new THREE.Euler(R()*9,R()*9,R()*9);u.lag=(R()+.5)*.35;
  u.out=u.home.clone().add(u.boom).setLength(1).multiplyScalar(46).add(new THREE.Vector3(R()*14,R()*30,10))});
const key=new THREE.DirectionalLight('#fff3dd',2.4);key.position.set(5,8,9);scene.add(key);
const rimL=new THREE.PointLight('#ff3b14',0,0,1.2),rimR=new THREE.PointLight('#ffb300',0,0,1.4);rimL.position.set(-14,5,-9);rimR.position.set(13,-4,-7);scene.add(rimL,rimR);
// capítulos: quais peças ficam, para onde olhar, quanto aproximar
const chapters=[
  {in:7,out:8.6,tag:'lente-d',at:[3.35,-.1,-.1],w:11,open:15,yaw:-.62,boom:spring()},
  {in:8.6,out:10.2,tag:'dobradica-d',at:[5.95,.98,-1.3],w:3.4,open:5.4,lado:-.13,yaw:2.35,boom:spring()},
  {in:10.2,out:11.8,tag:'haste-d',at:[6.42,-.3,-8.2],w:21,yaw:-1.15,boom:spring()}];
chapters.forEach((c,i)=>{c.set=parts.filter(p=>p.userData.tags.includes(c.tag));
  c.draw=blueprint(c.set,'#1a0f02',26);const h=new THREE.Group();h.add(c.draw);c.draw.position.set(-c.at[0],-c.at[1],-c.at[2]);c.holder=h;scene.add(h);
  document.querySelectorAll('.desmontar')[i].onclick=e=>{c.boom.to=c.boom.to?0:1;e.currentTarget.textContent=c.boom.to?'Montar de novo':'Desmontar'}});
const whole=spring();const bt=$('#abrir');bt.onclick=()=>{whole.to=whole.to?0:1;bt.textContent=whole.to?'Montar de novo':'Desmontar'};
// arrastar gira
let drag=0,yawUser=spring(0,6);addEventListener('pointerdown',e=>{if(!e.target.closest('button,a'))drag=e.clientX},{passive:true});
addEventListener('pointermove',e=>{if(drag){yawUser.to+=(e.clientX-drag)*.006;drag=e.clientX}},{passive:true});['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>drag=0));
const track=scrollTrack(film),text=beats();
const tmp=new THREE.Vector3(),foc=new THREE.Vector3();
stage.update=dt=>{
  let moved=track.step(dt);[whole,yawUser,...chapters.map(c=>c.boom)].forEach(v=>moved=v.step(dt)||moved);
  const t=track.t;if(!moved&&!stage.dirty)return false;
  const narrow=stage.aspect<.8;
  text(t);drop.forEach((el,i)=>el.style.opacity=1-seg(t,.25+(i*7%drop.length)/drop.length*.6,.45+(i*7%drop.length)/drop.length*.6));
  root.style.setProperty('--flood',t>4?1:0);root.classList.toggle('claro',t>4);
  $('#regua i').style.transform=`translateY(${clamp(t/13)*100}%)`;
  // luz: escuro com contraluz -> apagado -> silhueta -> estúdio
  const reveal=seg(t,4.7,5.15),night=1-seg(t,2.9,3.3);
  scene.environmentIntensity=t<4?.3*night:reveal*.95;key.intensity=t<4?0:2.4*reveal;rimL.intensity=t<4?34*night:0;rimR.intensity=t<4?26*night:0;
  // câmera
  const joined=seg(t,.7,2.7);let w=lerp(26,17,joined),yaw=lerp(-1.1,0,joined),pitch=.05,sx=0,sy=0;foc.set(0,0,-1.5*joined);
  if(t>4){const turn=seg(t,5.1,6.9);const side=Math.abs(Math.sin(lerp(-.5,-.5+Math.PI*2,turn)));w=lerp(10.5,17,seg(t,4.6,5.2))+side*2*seg(t,5,5.4);foc.z=-1.5-4.5*side;yaw=lerp(-.5,-.5+Math.PI*2,turn);pitch=.1+.12*turn}
  if(narrow)w*=t>4&&t<11.8?lerp(.92,1.36,seg(t,5,5.6)*(1-inTour(t))):.92;
  let inCh=0;
  chapters.forEach((c,i)=>{const f=i<2?1-seg(t,c.out-.35,c.out+.05):1-seg(t,c.out-.3,c.out+.3),k=seg(t,c.in-.35,c.in+.15)*f;c.k=k;const cw=lerp(c.w,c.open||c.w,c.boom.v);if(k>0){inCh=Math.max(inCh,k);
    foc.lerp(tmp.set(...c.at),k);w=lerp(w,cw,k);yaw=lerp(yaw>4&&c.yaw<2?yaw-Math.PI*2:yaw,c.yaw+(t-c.in-.7)*.45,k);pitch=lerp(pitch,.16,k);if(!narrow)sx=lerp(sx,(c.lado||0)*w,k)}
    c.holder.visible=k>.3;if(k>.3){c.draw.draw(seg(t,c.in+.05,c.in+.7)*f);c.holder.rotation.set(0,c.tag==='haste-d'?-1.57:c.tag==='lente-d'?0:.6,0);
      const u=cw*(narrow?.5:1);c.holder.scale.setScalar(cw/c.w*(narrow?.5:i%2?.5:.66));c.holder.position.set(narrow?-u*.24:-u*(i%2?-.61:.62),narrow?-u*.72:-u*.02,-2)}});
  if(t>11.8){yaw=lerp(yaw,0,seg(t,11.6,12.4));pitch=lerp(pitch,0,seg(t,11.6,12.4));w=lerp(w,narrow?16:19,seg(t,11.6,12.4))}
  parts.forEach(p=>{const u=p.userData,j=clamp((joined-u.lag)/(1-.35));const e=1-j*j*(3-2*j);
    let x=0;chapters.forEach(c=>{if(!u.tags.includes(c.tag))x=Math.max(x,c.k)});
    const b=whole.v*(1-inCh)+chapters.reduce((a,c)=>a+(u.tags.includes(c.tag)?c.boom.v*c.k:0),0);
    p.position.copy(u.home).addScaledVector(u.far,e).addScaledVector(u.boom,b).addScaledVector(u.out,x*x);
    p.rotation.set(u.rot.x+u.spin.x*e,u.rot.y+u.spin.y*e+x*.8,u.rot.z+u.spin.z*e);p.visible=x<.97});
  inner.position.copy(foc).negate();rig.rotation.set(pitch,yaw+yawUser.v,0);
  // desloca o enquadramento para abrir espaço ao painel
  const pane=t>4?Math.max(inCh,0):0;sy=narrow?-w*.42*pane:0;
  const last=seg(t,11.9,12.5);sy=lerp(sy,narrow?-w*.1:-w*.1,last)+(narrow&&t>4?-w*.12*(1-pane)*(1-last)*hold(t,5.5,7,.3):0);
  camera.position.set(sx,sy,stage.fit(w*(narrow?1:1.75),w*(narrow?.7:.62)));camera.lookAt(sx,sy,0);
  return true};
if(!calm)root.classList.add('foco');requestAnimationFrame(()=>root.classList.add('pronto'));
}
