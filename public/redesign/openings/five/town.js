/* the lit windows: one scene, recoloured by each page through window.LOOK. A block per department, a window per unit, brighter with more files */
import{THREE,PH,POS,boot,ease,seg,glow,photo,bake,tuner}from'./sky.js';
const $=s=>document.querySelector(s),K=window.LOOK,gl=$('#gl'),{R,S,C}=boot(gl,PH?56:46),V=(x,y,z)=>new THREE.Vector3(x,y,z),cw=()=>gl.clientWidth,ch=()=>gl.clientHeight;
R.setClearColor(K.bg);S.fog=new THREE.Fog(K.bg,80,210);S.add(new THREE.HemisphereLight(K.hemi[0],K.hemi[1],1.6));const moon=new THREE.DirectionalLight(K.moon,1.5);moon.position.set(-30,50,40);S.add(moon);
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
if(K.photo){const m=photo('smoothstep(0.,.34,u.y)*smoothstep(0.,.2,u.x)*smoothstep(1.,.8,u.x)*smoothstep(1.,.85,u.y)*'+K.photo.toFixed(2)),sky=new THREE.Mesh(new THREE.PlaneGeometry(240,180),m);sky.position.set(0,92,-150);sky.rotation.x=.32;S.add(sky);sky.updateMatrixWorld();
 const gt=glow();Object.keys(POS).forEach((k,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:k==='Gacrux'?'#FFB07A':'#A9C8FF',fog:false,blending:THREE.AdditiveBlending,depthWrite:false}));s.position.copy(sky.localToWorld(V((POS[k][0]-.5)*240,(.5-POS[k][1])*180,1)));s.scale.setScalar([11,8,13,16][i]);S.add(s)})}
{const g=new THREE.BufferGeometry(),a=[];for(let i=0;i<(PH?400:1100);i++)a.push((rnd()-.5)*420,rnd()*170+8,-160-rnd()*40);g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));S.add(new THREE.Points(g,new THREE.PointsMaterial({size:.8,color:K.star||'#cfd4ff',fog:false,transparent:true,opacity:.7})))}
const PX=1.75,PY=2.7,mats={},M=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:c})),boxG=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(1,1,1,14),box=(g,w,h,d,x,y,z,c)=>{const m=new THREE.Mesh(boxG,M(c));m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m)};
const win=[],blocks=[],labels=[];let X=0;
HUB.order.forEach((d,bi)=>{const by={};UN.filter(u=>u.dept===d).forEach(u=>(by[u.year]??=[]).push(u));const cap=d.startsWith('Mech')?12:d==='Biomedical'?3:d==='Common Units'?5:6,rows=[];Object.keys(by).sort().forEach(y=>{const a=by[y].sort((a,b)=>b.n-a.n);for(let i=0;i<a.length;i+=cap)rows.push(a.slice(i,i+cap))});
 const cols=Math.max(...rows.map(r=>r.length)),W=cols*PX+1.6,H=rows.length*PY+1.2,D=7,g=new THREE.Group(),cx=X+W/2;X+=W+4.2+(bi%2)*2;
 box(g,W,H,D,0,H/2,-D/2,K.walls[bi%K.walls.length]);box(g,W+.8,.5,D+.8,0,H+.2,-D/2,K.roof);box(g,2.4,H+3.2,3,W/2+.4,(H+3.2)/2,-1.7,K.roof);
 box(g,.12,1.1,.12,-W/2+1,H+1.2,-3,K.roof);const t=new THREE.Mesh(cyl,M(K.roof));t.scale.set(1.15,2,1.15);t.position.set(-W/2+3,H+1.5,-4);g.add(t);
 rows.forEach((r,f)=>{const y=f*PY+1.9;box(g,W+.3,.16,1.1,0,y-1.05,.45,K.roof);box(g,W+.3,.09,.07,0,y-.32,.95,K.rail);for(let i=0;i<=cols;i++)box(g,.05,.72,.05,-W/2+.3+i*(W-.6)/cols,y-.68,.95,K.rail);
  r.forEach((u,c)=>win.push({u,g,x:-((r.length-1)/2-c)*PX+(rnd()-.5)*.16+((cols-r.length)*PX/2)*(f%2?-.7:.7),y:y+.12,w:u.n?.86+.4*u.f:.9}));
  if((f*3+bi)%4===0){const lx=(rnd()-.5)*(W-5);K.cloth.slice(0,2+f%3).forEach((c,i)=>box(g,.5,.62+.2*(i%2),.03,lx+i*.62,y-.72,1.02,c))}});
 const cv=document.createElement('canvas');cv.width=1024;cv.height=110;const q=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv),dr=()=>{q.clearRect(0,0,1024,110);q.font='700 66px '+K.font+',system-ui,sans-serif';q.fillStyle=K.label||'#fff';q.textAlign='center';q.textBaseline='middle';q.fillText(d,512,58);tx.needsUpdate=true};tx.colorSpace=THREE.SRGBColorSpace;dr();document.fonts.load('700 66px '+K.font).then(dr);
 const lb=new THREE.Mesh(new THREE.PlaneGeometry(17,1.83),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));lb.position.set(0,H+1.7,.4);g.add(lb);labels.push(lb);g.position.x=cx;g.userData={W,H,d};blocks.push(g);S.add(g)});
blocks.forEach((g,i)=>{g.position.x-=X/2;const k=g.position.x/(X/2);g.position.z=-Math.cos(k*1.3)*8+(i%2)*2+3;g.rotation.y=-k*.4;g.updateMatrixWorld(true)});
const co=new THREE.IcosahedronGeometry(1,1),gr=new THREE.Mesh(new THREE.PlaneGeometry(700,400),M(K.ground));gr.rotation.x=-Math.PI/2;S.add(gr);
for(let i=0;i<(PH?12:22);i++){const x=(rnd()-.5)*X*1.1,z=9+rnd()*3,h=1.5+rnd()*1.7,t=new THREE.Mesh(cyl,M(K.roof));t.scale.set(.14,h,.14);t.position.set(x,h/2,z);S.add(t);for(let j=0;j<3;j++){const m=new THREE.Mesh(co,M(K.trees[j]));m.scale.set(1.2+rnd()*.8,.6+rnd()*.4,1.2);m.position.set(x+(j-1),h+rnd()*.7,z);S.add(m)}}
bake(S,[boxG,cyl,co]);
const N=win.length,wg=new THREE.PlaneGeometry(1,1),IM=new THREE.InstancedMesh(wg,new THREE.MeshBasicMaterial({fog:false}),N),GL=new THREE.InstancedMesh(wg,new THREE.MeshBasicMaterial({map:glow('rgba(255,255,255,.8)','rgba(255,255,255,.26)'),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),N);IM.frustumCulled=GL.frustumCulled=false;S.add(GL,IM);
const o=new THREE.Object3D(),col=new THREE.Color(),lit=K.lit.map(c=>new THREE.Color(c)),dark=new THREE.Color(K.dark),white=new THREE.Color('#fff'),zero=new THREE.Color(0),pickC=new THREE.Color(K.pick||'#ffffff');
win.forEach((w,i)=>{w.to=w.g.localToWorld(V(w.x,w.y,.06));w.q=new THREE.Quaternion().setFromEuler(w.g.rotation);w.from=V(w.to.x*1.3+(rnd()-.5)*46,40+rnd()*62,-95-rnd()*40);w.dl=rnd()*.45;w.c=w.u.n?lit[i%lit.length].clone().multiplyScalar(.5+.5*w.u.f):dark;w.dim=w.pop=w.on=0});
let P=0,sel=-1,hov=-1,cur=-1,since=0,held=-1,now=0,marks=new Set();const fly={v:0},fo={v:0},shown=[],q3=V(),tune=tuner(R);
function windows(m,t){win.forEach((w,i)=>{const e=ease((m-w.dl)/.55);o.position.lerpVectors(w.from,w.to,e);o.position.y-=Math.sin(e*Math.PI)*6;o.quaternion.copy(w.q);const k=.42+(w.w-.42)*e;w.pop+=((hov===i||cur===i?1:0)-w.pop)*.2;w.on+=((marks.has(w.u)?1:0)-w.on)*.14;w.dim+=((sel>=0&&sel!==i?1:0)-w.dim)*.12;const s=1+w.pop*.5+w.on*.2;o.scale.set(k*s,(.42+(1.24-.42)*e)*s,1);o.updateMatrix();IM.setMatrixAt(i,o.matrix);
  col.copy(white).lerp(w.c,e).lerp(pickC,w.on);col.multiplyScalar((e>.98?1:.75+.25*Math.sin(t*2+i))*(1-.72*w.dim));IM.setColorAt(i,col);
  o.scale.multiplyScalar(2.9);o.translateZ(.03);o.updateMatrix();GL.setMatrixAt(i,o.matrix);GL.setColorAt(i,col.copy(w.u.n||e<.5||w.on>.05?lit[0]:zero).multiplyScalar((.16+.5*(w.u.f||0)+w.on*.4)*(1-w.dim)*K.glow))});
 IM.instanceMatrix.needsUpdate=GL.instanceMatrix.needsUpdate=IM.instanceColor.needsUpdate=GL.instanceColor.needsUpdate=true}
/* the camera fits whatever frame a page gives it */
const tn=()=>Math.tan(C.fov*Math.PI/360),view=(g,p,l)=>{const{W,H}=g.userData,n=V(0,0,1).applyQuaternion(g.quaternion),d=Math.max(24,Math.min(44,Math.max(W*.54/(tn()*C.aspect),H*.36/tn())));l.copy(g.position);l.y=Math.min(H*.52,11);p.copy(l).addScaledVector(n,d);p.y=Math.max(6,l.y*.9)};
const wide=(p,l)=>{const w=blocks[0].userData.W+blocks[1].userData.W+(C.aspect>1?blocks[2].userData.W+10:0),cx=(blocks[0].position.x+blocks[C.aspect>1?2:1].position.x)/2;l.set(cx,C.aspect>1?15:20,0);p.set(cx*.8,12,Math.min(88,Math.max(52,w*.52/(tn()*C.aspect))))};
const up=(p,l)=>{p.set(-14,6,46);l.set(-8,66,-150)},pos=V(),look=V(),a1=V(),a2=V(),b1=V(),b2=V(),STOPS=[[0,up],[.06,up],[.34,wide],[.5,(p,l)=>view(blocks[0],p,l)],[.75,(p,l)=>view(blocks[1],p,l)],[.98,(p,l)=>view(blocks[2],p,l)],[1.01,(p,l)=>view(blocks[2],p,l)]];
let fBlock=blocks[0],mx=0,tx=0;
function place(){let i=0;while(i<STOPS.length-2&&P>STOPS[i+1][0])i++;const k=ease((P-STOPS[i][0])/(STOPS[i+1][0]-STOPS[i][0]));STOPS[i][1](a1,a2);STOPS[i+1][1](b1,b2);pos.copy(a1).lerp(b1,k);look.copy(a2).lerp(b2,k);
 if(fo.v>.001){view(fBlock,b1,b2);fp.lerp(b1,fo.k);fl.lerp(b2,fo.k);pos.lerp(fp,fo.v);look.lerp(fl,fo.v)}
 if(sel>=0||fly.v>.001){const w=win[to],n=V(0,0,1).applyQuaternion(w.q);b1.copy(w.to).addScaledVector(n,8);b2.copy(w.to);if(cw()<820)b2.y-=2.1;else b2.add(V(1.7,0,0).applyQuaternion(w.q));const e=ease(fly.v);pos.lerp(b1,e);look.lerp(b2,e)}pos.x+=mx*1.4;C.position.copy(pos);C.lookAt(look);C.updateMatrixWorld()}
const fp=V(),fl=V();fo.k=.09;let to=0;
const go=(i,cb)=>{to=sel=i;hov=-1;gsap.to(fly,{v:1,duration:1.15,ease:'power2.inOut',overwrite:true});gsap.delayedCall(.85,()=>{if(sel===i)cb(win[i].u)})},back=()=>{sel=-1;gsap.to(fly,{v:0,duration:.9,ease:'power2.inOut',overwrite:true})};
const at2=w=>{q3.copy(w.to).project(C);return q3.z>1?null:[(q3.x+1)/2*cw(),(1-q3.y)/2*ch()]};
const hit=(e,reach)=>{if(P<.33)return-1;const b=gl.getBoundingClientRect();let n=-1,m=reach;win.forEach((w,i)=>{const a=at2(w);if(!a)return;const k=Math.hypot(a[0]-e.clientX+b.left,a[1]-e.clientY+b.top);if(k<m){m=k;n=i}});return n};
gl.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX/innerWidth-.5;if(sel>=0)return;const i=hit(e,20);if(i!==hov){hov=i;gl.style.cursor=i<0?'':'pointer'}});gl.addEventListener('pointerleave',()=>{hov=-1});
gl.addEventListener('click',e=>{const i=hit(e,e.pointerType==='mouse'?20:34);if(i>=0)go(i,HUB.over)});
/* a window opens by itself: full ones first, then the one shown longest ago */
const peek=$('#peek'),PWH=()=>[peek.offsetWidth||226,peek.offsetHeight||104],room=a=>{if(!a)return false;const[w,h]=PWH(),m=Math.min(70,cw()*.12);return a[0]>m&&a[0]<cw()-m&&a[1]>HUB.top()+14&&a[1]<ch()-h-34};
function showcase(t){now=t;const on=P>.345&&sel<0&&fly.v<.01;let c=hov>=0?hov:cur;if(on&&hov<0){const a=cur<0?null:at2(win[cur]);if(!room(a)||t-since>3.4){let n=-1,best=-1e9;win.forEach((w,i)=>{if(!w.u.n||i===cur)return;const b=at2(w);if(!room(b))return;const g=shown.indexOf(i)+1,k=-g*10+w.u.f*3-Math.hypot(b[0]/cw()-.5,b[1]/ch()-.42);if(k>best){best=k;n=i}});
   if(n>=0){cur=n;since=t;const k=shown.indexOf(n);if(k>=0)shown.splice(k,1);shown.push(n);if(shown.length>10)shown.shift()}else if(!room(a))cur=-1}c=cur}else if(!on)c=cur=-1;
 if(c!==showcase.c){showcase.c=c;if(c>=0){HUB.peek(peek,win[c].u);peek.classList.remove('on');void peek.offsetWidth}}
 const a=c<0?null:at2(win[c]);peek.classList.toggle('on',!!a);if(a){const W=peek.offsetWidth,x=Math.max(10,Math.min(cw()-W-10,a[0]-W/2));peek.style.translate=`${x}px ${a[1]+22}px`;peek.style.setProperty('--o',a[0]-x+'px')}}
peek.addEventListener('pointerdown',()=>{held=showcase.c;since=now+1});peek.addEventListener('click',()=>{const i=held>=0?held:showcase.c;held=-1;if(i>=0)go(i,HUB.over)});
let nd='';
export const scene={back,mark:s=>{marks=s},focus(d){const g=blocks.find(b=>b.userData.d===d);if(g){if(fo.v<.01){fp.copy(C.position);fl.copy(look)}fBlock=g;cur=-1;gsap.to(fo,{v:1,duration:.5,overwrite:true})}else gsap.to(fo,{v:0,duration:1,ease:'power2.inOut',overwrite:true})},busy:()=>fly.v>0||(fo.v>0&&fp.distanceToSquared(b1)>.001)||Math.abs(tx-mx)>.004,
 frame(p,t,d,ms){P=p;if(ms)tune(ms);mx+=(tx-mx)*.05;const la=seg(P,.3,.38);labels.forEach(l=>{l.material.opacity=la;l.visible=la>0});windows(Math.min(1,Math.max(0,(P-.03)/.31)),t);place();showcase(t);const x=fo.v>.5?fBlock.userData.d:P<.42?'':blocks[P<.63?0:P<.87?1:2].userData.d;if(x!==nd||!t){nd=x;HUB.now(x)}R.render(S,C)}};
