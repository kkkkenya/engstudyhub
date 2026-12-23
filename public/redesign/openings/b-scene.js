import{THREE,PH,POS,boot,ease,seg,path,glow,photo,bake,tuner}from'./sky.js';
const $=s=>document.querySelector(s),{R,S,C}=boot($('#gl'),PH?62:50),V=(x,y,z)=>new THREE.Vector3(x,y,z);
R.setClearColor('#0A0B22');S.fog=new THREE.Fog('#0A0B22',70,190);
S.add(new THREE.HemisphereLight('#8a86d8','#1b1836',1.5));const moon=new THREE.DirectionalLight('#b9b4ff',1.5);moon.position.set(-30,50,40);S.add(moon);
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
/* sky */
const sky=new THREE.Mesh(new THREE.PlaneGeometry(240,180),photo('smoothstep(0.,.34,u.y)*smoothstep(0.,.2,u.x)*smoothstep(1.,.8,u.x)*smoothstep(1.,.85,u.y)'));sky.position.set(PH?0:26,92,-150);sky.rotation.x=.32;sky.material.fog=false;S.add(sky);
{const g=new THREE.BufferGeometry(),a=[];for(let i=0;i<(PH?500:1400);i++)a.push((rnd()-.5)*420,rnd()*170+8,-160-rnd()*40);g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));S.add(new THREE.Points(g,new THREE.PointsMaterial({size:.8,color:'#cfd4ff',fog:false,transparent:true,opacity:.75})))}
const sp=k=>{const v=V((POS[k][0]-.5)*240,(.5-POS[k][1])*180,1);sky.updateMatrixWorld();return sky.localToWorld(v)},gt=glow();
Object.keys(POS).forEach((k,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:k==='Gacrux'?'#FFB07A':'#A9C8FF',fog:false,blending:THREE.AdditiveBlending,depthWrite:false}));s.position.copy(sp(k));s.scale.setScalar([11,8,13,16][i]);S.add(s)});
const cl=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([sp('Gacrux'),sp('Acrux'),sp('Mimosa'),sp('Imai')]),new THREE.LineBasicMaterial({color:'#fff',transparent:true,opacity:.45,fog:false}));S.add(cl);
/* campus: a block per department, a floor per year, a window per unit */
const depts=[...new Set(UN.map(u=>u.dept))],order=['Biomedical','Civil','Mechanical & Aerospace','Common Units','Electrical & Electronic','Agricultural & Biosystems'].filter(d=>depts.includes(d));
const PX=1.75,PY=2.7,WALL=['#5A5290','#40396F','#4C4682','#63559A','#3F4080','#554A86'];
const mats={},M=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:c})),box=(g,w,h,d,x,y,z,c)=>{const m=new THREE.Mesh(boxG,M(c));m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m);return m},boxG=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(1,1,1,14);
const win=[],blocks=[],labels=[];let X=0;
order.forEach((d,bi)=>{const by={};UN.filter(u=>u.dept===d).forEach(u=>(by[u.year]??=[]).push(u));let ys=Object.keys(by).sort();
 let rows=[];ys.forEach(y=>{const a=by[y],cap=d.startsWith('Mech')?12:d==='Biomedical'?3:d==='Common Units'?5:5;for(let i=0;i<a.length;i+=cap)rows.push(a.slice(i,i+cap))});
 const cols=Math.max(...rows.map(r=>r.length)),W=cols*PX+1.6,H=rows.length*PY+1.2,D=7,g=new THREE.Group(),cx=X+W/2;X+=W+4.2+(bi%2)*2;
 box(g,W,H,D,0,H/2,-D/2,WALL[bi]);box(g,W+.8,.5,D+.8,0,H+.2,-D/2,'#2C2756');box(g,2.4,H+3.2,3,W/2+.4,(H+3.2)/2,-1.7,'#322C60');
 box(g,.12,1.1,.12,-W/2+1,H+1.2,-3,'#1a1738');const t=new THREE.Mesh(cyl,M('#15132E'));t.scale.set(1.15,2,1.15);t.position.set(-W/2+3,H+1.5,-4);g.add(t);
 rows.forEach((r,f)=>{const y=f*PY+1.9;box(g,W+.3,.16,1.1,0,y-1.05,.45,'#2C2756');box(g,W+.3,.09,.07,0,y-.32,.95,'#8078BC');for(let i=0;i<=cols*1.0;i+=1)box(g,.05,.72,.05,-W/2+.3+i*(W-.6)/cols,y-.68,.95,'#6A62A6');
  r.forEach((u,c)=>win.push({u,g,x:-((r.length-1)/2-c)*PX+(rnd()-.5)*.2+((cols-r.length)*PX/2)*(f%2?-.7:.7),y:y+.12,w:.92+rnd()*.24}));
  if((f*3+bi)%4===0){const lx=(rnd()-.5)*(W-5);['#F2C200','#1F8A84','#F3F0FA','#C95C7E'].slice(0,2+f%3).forEach((c,i)=>box(g,.5,.62+.2*(i%2),.03,lx+i*.62,y-.72,1.02,c))}});
 const cv=document.createElement('canvas');cv.width=1024;cv.height=96;const q=cv.getContext('2d');q.font='800 74px "Big Shoulders",Impact';q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';const label={cv,q,d};
 const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const lb=new THREE.Mesh(new THREE.PlaneGeometry(16,1.5),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));lb.position.set(0,H+1.55,.4);g.add(lb);labels.push(lb);document.fonts.load('800 74px "Big Shoulders"').then(()=>{q.clearRect(0,0,1024,96);q.font='800 74px "Big Shoulders",Impact';q.fillText(d,512,50);tx.needsUpdate=true});
 g.position.x=cx;blocks.push(g);S.add(g)});
blocks.forEach((g,i)=>{g.position.x-=X/2-2;const k=g.position.x/(X/2);g.position.z=-Math.cos(k*1.3)*9+(i%2)*2+3;g.rotation.y=-k*.42;g.updateMatrixWorld(true)});
const co=new THREE.IcosahedronGeometry(1,1);{const gr=new THREE.Mesh(new THREE.PlaneGeometry(700,400),M('#1A1838'));gr.rotation.x=-Math.PI/2;S.add(gr);
 for(let i=0;i<(PH?14:26);i++){const x=(rnd()-.5)*130,z=8+rnd()*4;const h=2+rnd()*2.4;const t=new THREE.Mesh(cyl,M('#120F28'));t.scale.set(.14,h,.14);t.position.set(x,h/2,z);S.add(t);for(let j=0;j<3;j++){const m=new THREE.Mesh(co,M(['#1F4F5C','#245E63','#1B4354'][j]));m.scale.set(1.5+rnd(),.7+rnd()*.4,1.4);m.position.set(x+(j-1)*1.1,h+rnd()*.9,z);S.add(m)}}}
bake(S,[boxG,cyl,co]);
/* windows start as stars */
const N=win.length,wg=new THREE.PlaneGeometry(1,1),IM=new THREE.InstancedMesh(wg,new THREE.MeshBasicMaterial({fog:false}),N),GL=new THREE.InstancedMesh(wg,new THREE.MeshBasicMaterial({map:glow('rgba(255,215,80,.8)','rgba(242,194,0,.28)'),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),N);IM.frustumCulled=GL.frustumCulled=false;S.add(GL,IM);
const o=new THREE.Object3D(),col=new THREE.Color(),lit=['#F2C200','#FFD84D','#FFE9A0','#F5B52A'].map(c=>new THREE.Color(c)),dark=new THREE.Color('#0D0B26'),white=new THREE.Color('#fff'),zero=new THREE.Color(0);
win.forEach((w,i)=>{w.to=w.g.localToWorld(V(w.x,w.y,.06));w.q=new THREE.Quaternion().setFromEuler(w.g.rotation);w.from=V(w.to.x*1.7+(rnd()-.5)*46,40+rnd()*62,-95-rnd()*40);w.dl=rnd()*.45;w.c=w.u.n?lit[i%4]:dark;w.dim=0;w.pop=0});
let P=0,sel=-1,hov=-1,fly={v:0};const wake={v:0};
function windows(m,t){win.forEach((w,i)=>{const e=ease((m-w.dl)/.55);o.position.lerpVectors(w.from,w.to,e);o.position.y-=Math.sin(e*Math.PI)*6;o.quaternion.copy(w.q);const k=.42+(w.w-.42)*e;w.pop+=((hov===i||cur===i?1:0)-w.pop)*.2;w.dim+=((sel>=0&&sel!==i?1:0)-w.dim)*.12;const s=1+w.pop*.5;o.scale.set(k*s,(.42+(1.24-.42)*e)*s,1);o.updateMatrix();IM.setMatrixAt(i,o.matrix);
  const on=w.u.n?1:w===last?wake.v:0;col.copy(white).lerp(w===last&&on?col.copy(dark).lerp(lit[0],on):w.c,e*.999);if(e<.02)col.copy(white);const tw=e>.98?1:.75+.25*Math.sin(t*2+i);col.multiplyScalar(tw*(1-.72*w.dim));IM.setColorAt(i,col);
  o.scale.multiplyScalar(2.9);o.translateZ(.03);o.updateMatrix();GL.setMatrixAt(i,o.matrix);GL.setColorAt(i,col.copy(on||e<.5?lit[0]:zero).multiplyScalar((on||e<.5?.5:0)*(1-w.dim)))});
 IM.instanceMatrix.needsUpdate=GL.instanceMatrix.needsUpdate=IM.instanceColor.needsUpdate=GL.instanceColor.needsUpdate=true}
const last=win.filter(w=>!w.u.n&&w.u.dept.startsWith('Elec')).sort((a,b)=>b.to.y-a.to.y||a.to.x-b.to.x)[0],L=last.to,LN=V(0,0,1).applyQuaternion(last.q),LR=V(1,0,0).applyQuaternion(last.q),at3=(n,r,u)=>L.clone().addScaledVector(LN,n).addScaledVector(LR,r).add(V(0,u,0)).toArray();
const cam=path(PH?[[0,[0,5,40],[4,74,-150]],[.12,[0,5,40],[4,74,-150]],[.36,[0,12,62],[0,24,0]],[.44,[-14,9,34],[-16,9,0]],[.74,[24,9,32],[25,8,0]],[.86,at3(15,0,0),at3(0,0,2.6)],[1,at3(13,0,0),at3(0,0,2.4)]]:
 [[0,[0,4,44],[2,62,-150]],[.1,[0,4,44],[2,62,-150]],[.36,[0,11,60],[0,25,0]],[.44,[-32,8,27],[-24,9,0]],[.74,[32,9,27],[24,8,0]],[.86,at3(15,-1,.4),at3(0,-5,.9)],[1,at3(12.500,-1,.4),at3(0,-4.4,.8)]]);
const pos=V(),look=V(),fp=V(),fl=V(),mx={x:0,y:0,tx:0,ty:0};
function place(){cam(P,pos,look);pos.x+=mx.x*1.6;pos.y+=mx.y*1.1;if(sel>=0||fly.v>.001){const w=win[flyTo];const n=V(0,0,1).applyQuaternion(w.q);fp.copy(w.to).addScaledVector(n,PH?7:6);fl.copy(w.to);if(PH)fl.y-=2.1;else fl.add(V(1.7,0,0).applyQuaternion(w.q));const e=ease(fly.v);pos.lerp(fp,e);look.lerp(fl,e)}C.position.copy(pos);C.lookAt(look)}
let flyTo=0,lit2=false;const rush={v:0},tune=tuner(R);
const go=(i,cb)=>{flyTo=sel=i;hov=-1;gsap.to(rush,{v:1,duration:.9,ease:'power2.out',overwrite:true});gsap.to(fly,{v:1,duration:1.35,ease:'power2.inOut',overwrite:true});gsap.delayedCall(1,()=>{if(sel===i)cb(win[i].u)})};
const back=()=>{sel=-1;gsap.to(rush,{v:0,duration:1.1,overwrite:true});gsap.to(fly,{v:0,duration:1.1,ease:'power2.inOut',overwrite:true})};
/* a finger is wider than a window: take the nearest one within reach */
const q3=V(),hit=(e,reach)=>{if(P<.33||P>.8)return-1;const b=$('#gl').getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let n=-1,m=reach;win.forEach((w,i)=>{q3.copy(w.to).project(C);if(q3.z>1)return;const k=Math.hypot((q3.x+1)/2*b.width-x,(1-q3.y)/2*b.height-y);if(k<m){m=k;n=i}});return n};
/* windows open by themselves as you pass, so nobody has to guess what they are */
const peek=$('#peek'),shown=[];let cur=-1,since=0,held=-1,now=0;
const at2=w=>{q3.copy(w.to).project(C);return q3.z>1?null:[(q3.x+1)/2*innerWidth,(1-q3.y)/2*$('#gl').clientHeight]};
const room=a=>a&&a[0]>(PH?70:150)&&a[0]<innerWidth-(PH?70:150)&&a[1]>innerHeight*(PH?.44:.2)&&a[1]<innerHeight-(PH?292:250);
function showcase(t){now=t;const on=P>.365&&P<.755&&sel<0&&fly.v<.01&&hov<0&&!document.querySelector('.typing');
 if(on){const a=cur<0?null:at2(win[cur]);if(!room(a)||t-since>3.4){let n=-1,old=1e9,m=1e9;win.forEach((w,i)=>{if(w.u.stats.length<2||i===cur)return;const b=at2(w);if(!room(b))return;const g=shown.indexOf(i)+1,k=Math.hypot(b[0]-innerWidth*.5,b[1]-innerHeight*(PH?.5:.4));if(g<old||(g===old&&k<m)){old=g;m=k;n=i}}); /* new ones first, then the one shown longest ago, so there is always a card */
   if(n>=0){cur=n;since=t;{const k=shown.indexOf(n);if(k>=0)shown.splice(k,1)}shown.push(n);if(shown.length>8)shown.shift();HUB.peek(peek,win[n].u);peek.classList.remove('on');void peek.offsetWidth}else if(!room(a))cur=-1}}else cur=-1;
 const a=cur<0?null:at2(win[cur]);peek.classList.toggle('on',!!a);if(a){const W=peek.offsetWidth,x=Math.max(12,Math.min(innerWidth-W-12,a[0]-W/2));peek.style.translate=`${x}px ${a[1]+(PH?20:30)}px`;peek.style.setProperty('--o',a[0]-x+'px')}}
peek.addEventListener('pointerdown',()=>{held=cur;since=now+1});
peek.addEventListener('click',()=>{const i=held>=0?held:cur;held=-1;if(i>=0)go(i,HUB.open)});
$('#gl').addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx.tx=e.clientX/innerWidth-.5;mx.ty=.5-e.clientY/innerHeight;if(sel>=0)return;const i=hit(e,20);if(i!==hov){hov=i;$('#gl').style.cursor=i<0?'':'pointer';const t=$('#tip');t.style.opacity=i<0?0:1;if(i>=0){const u=win[i].u;t.textContent=u.code;const s=document.createElement('span');s.textContent=u.name+', '+HUB.nf(u.n);t.append(s)}}
 if(i>=0)$('#tip').style.transform=`translate(${Math.min(e.clientX+16,innerWidth-260)}px,${e.clientY+16}px)`});
$('#gl').addEventListener('pointerleave',()=>{hov=-1;$('#tip').style.opacity=0});
$('#gl').addEventListener('click',e=>{const i=hit(e,e.pointerType==='mouse'?20:34);$('#tip').style.opacity=0;if(i>=0)go(i,HUB.open)});
export const scene={fly:(u,cb)=>go(win.findIndex(w=>w.u===u),cb),back,clear:()=>1-ease(fly.v*2),busy:()=>fly.v>0||rush.v>0||Math.abs(mx.tx-mx.x)+Math.abs(mx.ty-mx.y)>.004||(wake.v>0&&wake.v<1),
 frame(p,t,d,ms){P=p;if(ms)tune(ms);mx.x+=(mx.tx-mx.x)*.05;mx.y+=(mx.ty-mx.y)*.05;if(P>.9!==lit2){lit2=P>.9;gsap.to(wake,{v:lit2?1:0,duration:.5,ease:'steps(3)'})}
 const la=seg(P,.38,.45)*(1-seg(P,.76,.83));labels.forEach(l=>{l.material.opacity=la;l.visible=la>0});cl.material.opacity=.45*(1-seg(P,.1,.25));windows(Math.max(rush.v,Math.min(1,Math.max(0,(P-.08)/.27))),t);place();C.updateMatrixWorld();showcase(t);R.render(S,C)}};
