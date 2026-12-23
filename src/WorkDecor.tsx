import {useEffect,useRef,CSSProperties} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './workdecor.css';
gsap.registerPlugin(ScrollTrigger);
const Faces=()=><>{[0,1,2,3,4,5].map(i=><i key={i}/>)}</>;
// outer: scroll, middle: mouse and card hover, inner: float
const Obj=({at,d,k,children}:{at:string;d:number;k:number;children:React.ReactNode})=><div className={`wo ${at}`} data-d={d}><div className="wm" style={{'--k':k} as CSSProperties}><div className="wf">{children}</div></div></div>;
export default function WorkDecor(){const r=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=r.current!,sec=el.closest('section')!;
  const o=new IntersectionObserver(([e])=>el.classList.toggle('live',e.isIntersecting));o.observe(sec);
  const mm=gsap.matchMedia(el),stop=new AbortController(),opt={signal:stop.signal};
  mm.add('(prefers-reduced-motion:no-preference)',()=>{gsap.utils.toArray<HTMLElement>('.wo').forEach(n=>gsap.fromTo(n,{y:-Number(n.dataset.d)/2},{y:Number(n.dataset.d)/2,ease:'none',scrollTrigger:{trigger:sec,start:'top bottom',end:'bottom top',scrub:1}}))});
  if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
   addEventListener('pointermove',e=>{if(!el.classList.contains('live'))return;el.style.setProperty('--x',String(e.clientX/innerWidth-.5));el.style.setProperty('--y',String(e.clientY/innerHeight-.5))},opt);
   sec.addEventListener('pointerover',e=>el.classList.toggle('lit',!!(e.target as Element).closest('article')),opt);
   sec.addEventListener('pointerleave',()=>el.classList.remove('lit'),opt)}
  return()=>{o.disconnect();stop.abort();mm.revert()}},[]);
 return <div ref={r} aria-hidden="true" className="wd">
  <div className="rail left">
   <Obj at="a" d={90} k={18}><div className="torus"/></Obj>
   <Obj at="b" d={-60} k={-12}><div className="orb"/></Obj>
   <Obj at="c" d={50} k={10}><svg viewBox="0 0 80 80"><path d="M12 58 40 12 68 46 36 70ZM40 12 36 70M12 58 68 46"/>{[[12,58],[40,12],[68,46],[36,70]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4"/>)}</svg></Obj>
  </div>
  <div className="rail right">
   <Obj at="a" d={-80} k={-18}><div className="box glass"><Faces/></div></Obj>
   <Obj at="b" d={70} k={12}><div className="gyro"><i/><i/><i/></div></Obj>
   <Obj at="c" d={-40} k={-10}><div className="box wire"><Faces/></div></Obj>
   {[0,1,2,3,4].map(i=><b key={i} style={{left:`${15+(i*29)%70}%`,top:`${22+i*14}%`,animationDelay:`${-i}s`}}/>)}
  </div>
 </div>}
