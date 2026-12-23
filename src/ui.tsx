import {useState,useEffect,ReactNode,PointerEvent} from 'react';
import {motion,useMotionValue,useSpring} from 'framer-motion';
import {Menu,X,Download} from 'lucide-react';
import {profile} from './data';
export function Magnetic({children}:{children:ReactNode}){const x=useSpring(0,{stiffness:180,damping:14,mass:.4}),y=useSpring(0,{stiffness:180,damping:14,mass:.4});
 return <motion.span whileTap={{scale:.95}} className="inline-block" style={{x,y}} onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.x-r.width/2)*.2);y.set((e.clientY-r.y-r.height/2)*.2)}} onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.span>}
export function Tilt({children,className}:{children:ReactNode;className:string}){const x=useSpring(0),y=useSpring(0);
 const move=(e:PointerEvent<HTMLDivElement>)=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',e.clientX-r.x+'px');e.currentTarget.style.setProperty('--my',e.clientY-r.y+'px');y.set(((e.clientX-r.x)/r.width-.5)*8);x.set(-((e.clientY-r.y)/r.height-.5)*8)};
 return <motion.div whileTap={{scale:.985}} className={`glow ${className}`} style={{rotateX:x,rotateY:y,transformPerspective:1200}} onPointerMove={move} onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.div>}
export function Cursor(){const x=useMotionValue(-50),y=useMotionValue(-50);
 useEffect(()=>{const f=(e:globalThis.PointerEvent)=>{if(e.pointerType==='mouse'){x.set(e.clientX-12);y.set(e.clientY-12)}};addEventListener('pointermove',f);return()=>removeEventListener('pointermove',f)},[]);
 return <motion.div aria-hidden="true" style={{x,y}} className="pointer-events-none fixed left-0 top-0 z-50 hidden h-6 w-6 rounded-full border border-sky-300 md:block"/>}
export function Resume(){const [m,set]=useState(false);
 if(profile.resume)return <a className="btn" href={profile.resume} target="_blank" rel="noreferrer"><Download size={18}/>Download Resume</a>;
 return <span><button className="btn" onClick={()=>set(true)}><Download size={18}/>Download Resume</button>{m&&<span role="status" className="block pt-1 text-xs">Resume PDF not added yet.</span>}</span>}
export function Nav(){const [o,set]=useState(false);
 return <header className="fixed inset-x-0 top-0 z-30 bg-[#0C0C0C]/80 px-5 py-4 backdrop-blur"><nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between">
  <a href="#home" className="font-extrabold text-white">ANTONY<span className="text-violet-500">.</span></a>
  <button className="p-2 md:hidden" aria-label="Toggle menu" aria-expanded={o} onClick={()=>set(!o)}>{o?<X/>:<Menu/>}</button>
  <ul className={`${o?'flex':'hidden'} w-full flex-col md:flex md:w-auto md:flex-row md:gap-8`}>{['Home','About','Skills','Work','Experience','Contact'].map(l=><li key={l}><a className="block py-2 text-sm uppercase tracking-widest hover:text-sky-300" href={'#'+l.toLowerCase()} onClick={()=>set(false)}>{l}</a></li>)}</ul></nav></header>}
export const Section=({id,title,children,decor}:{id:string;title:string;children:ReactNode;decor?:ReactNode})=><section id={id} className="relative mx-auto max-w-6xl px-5 py-20">
 <motion.h2 initial="hide" whileInView="show" viewport={{once:true}} className="mb-10"><motion.span variants={{hide:{clipPath:'inset(0 100% 0 0)',y:24},show:{clipPath:'inset(0 0% 0 0)',y:0}}} transition={{duration:.9,ease:[.22,1,.36,1]}} className="grad inline-block text-4xl sm:text-7xl">{title}</motion.span></motion.h2>{children}{decor}</section>;
