import * as THREE from 'three';
export {THREE};
export const PH=innerWidth<=820;
export const POS={Gacrux:[.4784,.3433],Imai:[.5788,.4079],Mimosa:[.4213,.5121],Acrux:[.5594,.6571]};
export function boot(el,fov=50){const R=new THREE.WebGLRenderer({canvas:el,antialias:!PH,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio,PH?1.5:1.75));
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(fov,1,.1,2000);let w=0;const size=()=>{const W=el.clientWidth,H=el.clientHeight;if(W===w&&PH)return;w=W;R.setSize(W,H,false);C.aspect=W/H;C.updateProjectionMatrix()};size();addEventListener('resize',size);return{R,S,C}}
export const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
export const seg=(p,a,b)=>ease((p-a)/(b-a));
export function path(keys){const v=(k,i)=>new THREE.Vector3(...keys[i][k]);return(p,pos,look)=>{let i=0;while(i<keys.length-2&&p>keys[i+1][0])i++;const t=ease((p-keys[i][0])/(keys[i+1][0]-keys[i][0]));pos.copy(v(1,i)).lerp(v(1,i+1),t);look.copy(v(2,i)).lerp(v(2,i+1),t)}}
export function glow(inner='rgba(255,255,255,1)',mid='rgba(255,255,255,.35)'){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,inner);g.addColorStop(.16,mid);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
export function photo(fade){const t=new THREE.TextureLoader().load(PH?'sky-960.webp':'/images/crux-night-1600.webp');t.colorSpace=THREE.SRGBColorSpace;return new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:t},o:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D t;uniform float o;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb;float a=${fade};gl_FragColor=vec4(c,a*o);\n#include <colorspace_fragment>\n}`})}
export function run(el,draw){let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(el);gsap.ticker.add((t,d)=>{if(on&&!document.hidden)draw(t,Math.min(d,60)/1000)})}
