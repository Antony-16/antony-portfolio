// Site-wide 3D side decorations: one fixed, click-through canvas shared by every section.
import {useEffect,useMemo,useRef,useState,ReactNode} from 'react';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {Environment,Lightformer} from '@react-three/drei';
import {motion} from 'framer-motion';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {MathUtils,Group,PointLight,Color} from 'three';
import {letterA} from './Identity';
gsap.registerPlugin(ScrollTrigger);

const M=({c='#dde1ec'}:{c?:string})=><meshPhysicalMaterial color={c} metalness={1} roughness={.16} clearcoat={1}/>;
const G=({c='#93c5fd'}:{c?:string})=><meshPhysicalMaterial color={c} metalness={.35} roughness={.02} clearcoat={1} transparent opacity={.24} depthWrite={false} flatShading/>;
const W=({c='#8b9cf6'}:{c?:string})=><meshBasicMaterial color={c} wireframe transparent opacity={.45}/>;
const V='#a78bfa',B='#60a5fa',PI=Math.PI;
type P=[number,number,number];
const Ring=({r=1,t=.07,rot=[0,0,0] as P,c}:{r?:number;t?:number;rot?:P;c?:string})=><mesh rotation={rot}><torusGeometry args={[r,t,12,64]}/><M c={c}/></mesh>;
const Ball=({p=[0,0,0] as P,r=.5,c}:{p?:P;r?:number;c?:string})=><mesh position={p}><sphereGeometry args={[r,24,24]}/><M c={c}/></mesh>;
const Cube=({s=1.3})=><><mesh><boxGeometry args={[s,s,s]}/><G/></mesh><mesh><boxGeometry args={[s*.5,s*.5,s*.5]}/><M c={V}/></mesh><mesh><boxGeometry args={[s*1.08,s*1.08,s*1.08]}/><W/></mesh></>;
const Rings=()=><><Ring rot={[1.1,0,0]}/><Ring r={.72} rot={[0,.9,0]} c={V}/><Ball r={.22} c={B}/></>;
const Crystal=()=><><mesh><icosahedronGeometry args={[1,0]}/><G c={V}/></mesh><mesh><octahedronGeometry args={[.5]}/><M/></mesh></>;
const Knot=()=><mesh><torusKnotGeometry args={[.62,.19,100,16]}/><M c="#c4b5fd"/></mesh>;
const Lattice=()=><><mesh><icosahedronGeometry args={[1,1]}/><W/></mesh>{([[0,1,0],[.9,-.4,0],[-.6,-.3,.7],[-.3,-.4,-.9]] as P[]).map((p,i)=><Ball key={i} p={p} r={.14} c={i%2?B:V}/>)}</>;
const Hex=()=><>{[-.55,0,.55].map((y,i)=><mesh key={y} position={[(i-1)*.25,y,0]} rotation={[0,i*.5,0]}><cylinderGeometry args={[.75,.75,.22,6]}/>{i===1?<M c={B}/>:<G/>}</mesh>)}</>;
const Timeline=()=><><mesh><cylinderGeometry args={[.025,.025,2.6,8]}/><M/></mesh>{[-1,-.33,.33,1].map((y,i)=><group key={y} position={[0,y,0]}><Ball r={.15} c={i%2?V:B}/><Ring r={.32} t={.025} rot={[PI/2,0,0]}/></group>)}</>;
// camera-inspired: lens barrel and aperture
const Lens=()=><group rotation={[PI/2.4,0,0]}>{[[.9,0],[.72,.3],[.55,.55]].map(([r,y])=><mesh key={r} position={[0,y,0]}><cylinderGeometry args={[r,r,.28,40,1,true]}/><M c={r>.8?'#94a3b8':'#dde1ec'}/></mesh>)}<mesh position={[0,.55,0]}><sphereGeometry args={[.5,24,12,0,PI*2,0,PI/2]}/><G c={B}/></mesh></group>;
const Aperture=()=><><Ring t={.1}/>{[0,1,2,3,4,5].map(i=><group key={i} rotation={[0,0,i*PI/3]}><mesh position={[.34,.45,0]} rotation={[0,0,-.5]}><boxGeometry args={[.85,.22,.04]}/><M c={i%2?V:'#94a3b8'}/></mesh></group>)}</>;
function Letter(){const g=useMemo(letterA,[]);useEffect(()=>()=>g.dispose(),[g]);return <mesh geometry={g} scale={.82}><M/></mesh>}

// section id -> [left main, left small, right main, right small]
const SETS:Record<string,ReactNode[]>={
 home:[<Letter/>,<Ball c={V}/>,<Cube/>,<Lattice/>],
 about:[<Crystal/>,<Ring r={.8}/>,<Cube s={1.1}/>,<Ball/>],
 skills:[<Hex/>,<Ball c={B}/>,<Lattice/>,<Cube s={.9}/>],
 work:[<Rings/>,<Ball/>,<Crystal/>,<Ring c={B}/>],
 experience:[<Timeline/>,<Crystal/>,<Rings/>,<Timeline/>],
 education:[<Ring c={V}/>,<Crystal/>,<Hex/>,<Ball/>],
 certifications:[<Rings/>,<Ball c={V}/>,<Knot/>,<Ring/>],
 playground:[<Aperture/>,<Ball c={B}/>,<Lens/>,<Cube s={.9}/>],
 lens:[<Lens/>,<Ball/>,<Aperture/>,<Crystal/>],
 tools:[<Ball c={V}/>,<Cube s={.9}/>,<Ring/>,<Ball/>],
 journal:[<Crystal/>,<Ball/>,<Lattice/>,<Ring c={V}/>],
 contact:[<Letter/>,<Rings/>,<Knot/>,<Cube/>]};
const IDS=Object.keys(SETS);
type State={id:string;p:number;x:number;y:number};

function Particles(){const a=useMemo(()=>new Float32Array(Array.from({length:54},(_,i)=>(Math.random()-.5)*(i%3===1?7:2.6))),[]);
 return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[a,3]}/></bufferGeometry><pointsMaterial color="#93c5fd" size={.035} transparent opacity={.6} depthWrite={false}/></points>}

function Slot({id,i,s,still,children}:{id:string;i:number;s:State;still:boolean;children:ReactNode}){
 const g=useRef<Group>(null),o=useRef<Group>(null),v=useRef(0);
 useFrame(({size,viewport,clock},d)=>{const n=g.current!,on=s.id===id,dt=Math.min(d,.05);
  v.current=still?+on:MathUtils.damp(v.current,+on,3.5,dt);
  n.visible=v.current>.01;if(!n.visible)return;
  const t=still?0:clock.elapsedTime,u=viewport.width/size.width,W=size.width,H=size.height;
  const side=i<2?-1:1,small=i%2,gut=Math.max(0,(W-1152)/2)+20;
  // wide screens: centred in the margin. Narrow screens: tucked half off the edge.
  let r=MathUtils.clamp(gut*.36,W<768?16:26,86),x=gut>=70?gut/2:0;
  if(small)r*=.55;
  // WorkDecor already fills the wide margins of the work section
  if(id==='work'&&W>=1280)r=0;
  const amp=W<768?.3:W<1280?.6:1;
  const top=side<0?(small?.76:.34):(small?.24:.64);
  const y=H*top+(still?0:(s.p-.5)*(small?-150:-80)*amp+Math.sin(t*.7+i*1.7)*9*amp+s.y*(small?26:14)*amp);
  const px=x+(still?0:s.x*(small?18:10)*amp)-(1-v.current)*90;
  n.position.set(side*(W/2-px)*u,(H/2-y)*u,0);
  n.scale.setScalar(r*u*v.current*(1+Math.sin(t*.45+i*2)*.05*amp));
  o.current!.rotation.set(.25+Math.sin(t*.25+i)*.25*amp+s.y*.3*amp,side*(t*.22*amp+.4)+s.x*.5*amp,Math.sin(t*.18+i)*.12);
 });
 return <group ref={g} visible={false}><group ref={o}>{children}</group>{i===2&&<Particles/>}</group>}

function Lights({s,still}:{s:State;still:boolean}){const a=useRef<PointLight>(null),b=useRef<PointLight>(null),c=useMemo(()=>new Color(),[]);
 useFrame(({clock},d)=>{const t=still?0:clock.elapsedTime*.3,odd=IDS.indexOf(s.id)%2;
  a.current!.position.set(Math.cos(t)*6,Math.sin(t)*3,3);b.current!.position.set(-Math.cos(t)*6,-Math.sin(t*.8)*3,3);
  a.current!.color.lerp(c.set(odd?'#38bdf8':'#8b5cf6'),still?1:Math.min(1,d*2));
  b.current!.color.lerp(c.set(odd?'#8b5cf6':'#38bdf8'),still?1:Math.min(1,d*2))});
 return <><ambientLight intensity={.3}/><pointLight ref={a} intensity={45}/><pointLight ref={b} intensity={35}/></>}

// render on a timer we control: 30fps on small screens, nothing when the tab is hidden or motion is reduced
function Ticker({still,id}:{still:boolean;id:string}){const invalidate=useThree(s=>s.invalidate);
 useEffect(()=>{invalidate();if(still){const f=()=>invalidate();addEventListener('resize',f);return()=>removeEventListener('resize',f)}
  let raf=0,last=0;const gap=innerWidth<1024?32:0;
  const loop=(t:number)=>{raf=requestAnimationFrame(loop);if(t-last>=gap){last=t;invalidate()}};
  raf=requestAnimationFrame(loop);return()=>cancelAnimationFrame(raf)},[still,id,invalidate]);
 return null}

export default function SideDecor(){
 const s=useRef<State>({id:'home',p:.5,x:0,y:0}).current,[id,setId]=useState('home'),[on,setOn]=useState(false);
 const still=useMemo(()=>matchMedia('(prefers-reduced-motion:reduce)').matches,[]),fine=useMemo(()=>matchMedia('(pointer:fine)').matches,[]);
 useEffect(()=>{
  const set=(n:string,p:number)=>{s.p=p;if(s.id!==n){s.id=n;setId(n)}};
  const triggers=IDS.flatMap(n=>{const el=document.getElementById(n);return el?[ScrollTrigger.create({trigger:el,start:'top 55%',end:'bottom 55%',
   onToggle:t=>{if(t.isActive)set(n,t.progress)},onUpdate:t=>{if(t.isActive)set(n,t.progress)}})]:[]});
  let timer=0;const ro=new ResizeObserver(()=>{clearTimeout(timer);timer=window.setTimeout(()=>ScrollTrigger.refresh(),200)});
  ro.observe(document.querySelector('main')!);
  const move=(e:PointerEvent)=>{s.x=e.clientX/innerWidth-.5;s.y=e.clientY/innerHeight-.5};
  if(fine&&!still)addEventListener('pointermove',move);
  return()=>{triggers.forEach(t=>t.kill());ro.disconnect();clearTimeout(timer);removeEventListener('pointermove',move)}},[s,fine,still]);
 const small=innerWidth<768;
 return <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" initial={{opacity:0}} animate={{opacity:on?(small?.45:innerWidth<1280?.65:1):0}} transition={{duration:1.2}}>
  {[-1,1].map(d=><motion.div key={d} className="absolute inset-y-0 w-[18vw]" style={{[d<0?'left':'right']:0,background:`radial-gradient(ellipse at ${d<0?'left':'right'},#8b5cf622,transparent 70%)`}}
   animate={{opacity:still?.6:IDS.indexOf(id)%2===(d<0?0:1)?1:.35}} transition={{duration:1.4}}/>)}
  <Canvas style={{pointerEvents:'none'}} frameloop="demand" dpr={small?1:[1,1.5]} gl={{antialias:!small,alpha:true}} camera={{position:[0,0,20],fov:30}} onCreated={()=>setOn(true)}>
   <Environment resolution={64} frames={1}>
    <Lightformer intensity={3} position={[0,4,3]} scale={[8,2,1]}/><Lightformer intensity={2.5} color="#60a5fa" position={[-5,0,2]} scale={[2,6,1]}/>
    <Lightformer intensity={2.5} color="#8b5cf6" position={[5,-1,2]} scale={[2,6,1]}/><Lightformer intensity={1.2} position={[0,0,6]} scale={[1.5,8,1]}/>
   </Environment>
   <Lights s={s} still={still}/><Ticker still={still} id={id}/>
   {IDS.map(n=>SETS[n].map((shape,i)=><Slot key={n+i} id={n} i={i} s={s} still={still}>{shape}</Slot>))}
  </Canvas>
 </motion.div>}
