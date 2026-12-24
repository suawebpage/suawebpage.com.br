import * as THREE from 'three';
import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const CX=3.35,BEND=.02;
const lensPt=(a,g=0)=>{const c=Math.cos(a),s=Math.sin(a),n=2.7,w=2.5,h=s>0?1.95:2.15;
  const r=Math.pow(Math.pow(Math.abs(c)/w,n)+Math.pow(Math.abs(s)/h,n),-1/n);
  const taper=1-.07*(1-s)/2;return[CX+(r*c*taper+g*c),r*s+g*s]};
const loop=(g,n=120)=>Array.from({length:n},(_,i)=>new THREE.Vector2(...lensPt(i/n*Math.PI*2,g)));
function bend(g0){const geo=toCreasedNormals(g0,.6),p=geo.attributes.position,n=geo.attributes.normal,v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){const x=p.getX(i);v.set(n.getX(i)+2*BEND*x*n.getZ(i),n.getY(i),n.getZ(i)).normalize();n.setXYZ(i,v.x,v.y,v.z);p.setZ(i,p.getZ(i)-BEND*x*x)}return geo}
function plate(w,h,d,holes){const s=new THREE.Shape(),r=Math.min(w,h)*.32,a=w/2-.02,b=h/2-.02;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
  holes.forEach(x=>{const q=new THREE.Path();q.absarc(x,0,.085,0,7,true);s.holes.push(q)});return toCreasedNormals(ext(s,d-.04,.02,2).translate(0,0,-d/2+.02),.25)}
const ext=(shape,depth,bevel,seg=4)=>new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:seg,steps:1,curveSegments:10});

function tortoise(){ // acetato tartaruga pintado em canvas
  const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
  x.fillStyle='#8a3c0c';x.fillRect(0,0,1024,1024);
  const blob=(col,r,n)=>{x.fillStyle=col;for(let i=0;i<n;i++){const cx=R()*1024,cy=R()*1024,rr=r*(.4+R());
    for(const ox of[-1024,0,1024])for(const oy of[-1024,0,1024]){x.beginPath();for(let k=0;k<=14;k++){const a=k/14*6.283,q=rr*(.65+.35*Math.sin(a*3+i)+.12*Math.sin(a*5+i*2));x.lineTo(cx+ox+Math.cos(a)*q*1.5,cy+oy+Math.sin(a)*q)}x.fill()}}};
  x.filter='blur(16px)';blob('#d07a1c',90,26);x.filter='blur(12px)';blob('#1a0703',110,34);x.filter='blur(6px)';blob('#0c0302',52,40);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.13,.13);t.anisotropy=8;return t}

export function buildGlasses(){
  const map=tortoise();
  const acetate=new THREE.MeshPhysicalMaterial({map,roughness:.22,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:.9});
  const inner=new THREE.MeshPhysicalMaterial({color:'#c8741c',roughness:.3,clearcoat:.8,clearcoatRoughness:.1});
  const gold=new THREE.MeshStandardMaterial({color:'#e2b25a',metalness:1,roughness:.2});
  const steel=new THREE.MeshStandardMaterial({color:'#c9ccd2',metalness:1,roughness:.24});
  const pad=new THREE.MeshPhysicalMaterial({color:'#f0c48a',roughness:.15,transparent:true,opacity:.75,clearcoat:1});
  const glass=(color,opacity,extra={})=>new THREE.MeshPhysicalMaterial({color,transparent:true,opacity,roughness:.03,clearcoat:1,depthWrite:false,side:THREE.DoubleSide,...extra});
  const parts=[];
  const add=(name,geo,mat,home,boom,tags,rot)=>{const m=new THREE.Mesh(geo,mat);m.name=name;m.position.copy(home);if(rot)m.rotation.set(...rot);
    Object.assign(m.userData,{home,boom,tags,rot:m.rotation.clone()});parts.push(m);return m};
  // armação
  const half=[];for(let i=0;i<=74;i++){const a=THREE.MathUtils.degToRad(138-i*(138+158)/74);const d=THREE.MathUtils.radToDeg(a);
    const bump=.5*Math.exp(-(((d-27)/13)**2));half.push(lensPt(a,.44+bump))}
  const outline=[[0,1.12],[.45,1.16],...half,[.62,.1],[.36,.42],[0,.52]];
  const right=new THREE.SplineCurve(outline.map(p=>new THREE.Vector2(...p))).getPoints(260);
  const pts=[...right,...right.slice(1,-1).reverse().map(p=>new THREE.Vector2(-p.x,p.y))];
  const f=new THREE.Shape(pts);
  const hole=loop(-.02);f.holes.push(new THREE.Path(hole),new THREE.Path(hole.map(p=>new THREE.Vector2(-p.x,p.y)).reverse()));
  add('frente',bend(ext(f,.34,.09)),acetate,V(0,0,0),V(0,0,2.2),['frente']);
  for(const s of[1,-1]){
    const S=new THREE.Shape(loop(-.0).map(p=>new THREE.Vector2(p.x*s,p.y)));const T=s>0?'d':'e';
    // lente em camadas
    [['antirreflexo','#8f86ff',.1,.02,.34,{iridescence:1,iridescenceIOR:1.6}],['lente','#2b1408',.74,.09,.17,{}],['filtro','#ffb31a',.34,.02,.06,{}]].forEach(([n,c,o,d,z,x],i)=>
      add(n+T,bend(ext(S,d,0)),glass(c,o,x),V(0,0,z),V(s*(1-i)*1.5,0,3.6-i*2.9),['lente','lente-'+T]));
    const px=V(s*.98,-.42,-.28);
    add('plaqueta'+T,new THREE.SphereGeometry(.5,32,20).scale(.24,.85,.45),pad,px,V(-s*.4,-2.6,-.6),['frente'],[0,s*.5,s*.28]);
    // haste: duas lâminas de acetato e alma de metal
    const hx=6.42*s,hy=.92,hz=-1.15,side=(w,pad)=>{const up=[],dn=[];const N=70;const cl=u=>{const z=u*14.2;return[z,-Math.pow(Math.max(0,u-.66)/.34,1.7)*3.3]};
      for(let i=0;i<=N;i++){const u=lerp(pad,1-pad*.4,i/N),[z,y]=cl(u),[z2,y2]=cl(u+.004);const a=Math.atan2(y2-y,z2-z);const e=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(i/N-.955)/.045),2)));const W=w(u)*Math.max(e,.02);up.push(new THREE.Vector2(z-Math.sin(a)*W,y+Math.cos(a)*W));dn.push(new THREE.Vector2(z+Math.sin(a)*W,y-Math.cos(a)*W))}
      return new THREE.Shape([...up,...dn.reverse()])};
    const lerp=(a,b,t)=>a+(b-a)*t,wide=u=>.62-.3*Math.min(1,u/.5)+.16*Math.max(0,(u-.6)/.4);
    const turn=g=>toCreasedNormals(g.rotateY(Math.PI/2),.6);
    add('lamina-fora'+T,turn(ext(side(wide,0),.1,.05,3)),acetate,V(hx+(s>0?.06:-.16),hy,hz),V(s*2.4,.5,0),['haste','haste-'+T]);
    add('alma'+T,turn(ext(side(u=>.12,.015),.03,.012,2)),gold,V(hx-.015,hy,hz),V(0,0,-.1),['haste','haste-'+T]);
    add('lamina-dentro'+T,turn(ext(side(wide,0),.1,.05,3)),inner,V(hx+(s>0?-.16:.06),hy,hz),V(-s*2.4,-.5,0),['haste','haste-'+T]);
    // dobradiça
    const X=hx-s*.34,knuckle=(n,y,by)=>add(n+T,new THREE.CylinderGeometry(.17,.17,.2,40),steel,V(X,hy+y,-1.02),V(0,by,0),['dobradica','dobradica-'+T]);
    knuckle('cilindro1',.22,.5);knuckle('cilindro2',0,0);knuckle('cilindro3',-.22,-.5);
    const r=new THREE.Shape();r.absarc(0,0,.05,0,7);
    add('chapa-frente'+T,plate(.95,.5,.09,[-.1*s-.18,-.1*s+.18]),steel,V(X-s*.55,hy,-.86),V(-s*.3,0,.7),['dobradica','dobradica-'+T]);
    add('chapa-haste'+T,plate(1.3,.46,.09,[-.3,.1,.42]).rotateY(Math.PI/2),steel,V(X+s*.13,hy,-1.75),V(s*.3,0,-.55),['dobradica','dobradica-'+T]);
    const screw=new THREE.LatheGeometry([[0,.52],[.15,.52],[.2,.46],[.2,.4],[.075,.37],...Array.from({length:22},(_,i)=>[i%2?.055:.085,.34-i*.038]),[0,-.5]].map(p=>new THREE.Vector2(...p)),36);
    add('parafuso'+T,toCreasedNormals(screw,.5),gold,V(X,hy,-1.02),V(0,1.35,0),['dobradica','dobradica-'+T]);
    add('fenda'+T,new THREE.BoxGeometry(.3,.02,.05),new THREE.MeshStandardMaterial({color:'#2a1a08',roughness:.6}),V(X,hy+.515,-1.02),V(0,1.35,0),['dobradica','dobradica-'+T]);
    add('pino'+T,new THREE.SphereGeometry(.16,28,16).scale(1.5,.7,.4),gold,V(s*5.98,1.12,-.2),V(s*.7,.3,2.6),['frente'],[0,s*.24,0]);
  }
  return parts;
}
