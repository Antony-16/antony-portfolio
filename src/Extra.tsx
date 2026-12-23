import {useEffect,useRef,useState,ReactNode} from 'react';
import {motion,animate,useReducedMotion} from 'framer-motion';
export function Loader({done}:{done:()=>void}){const [n,set]=useState(0),still=useReducedMotion();
 useEffect(()=>{if(still){done();return}const c=animate(0,100,{duration:2.2,onUpdate:v=>set(Math.round(v)),onComplete:done});return()=>c.stop()},[]);
 return <motion.div exit={{y:'-100%'}} transition={{duration:.7,ease:'easeInOut'}} className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#0C0C0C] p-6">
  <p className="text-xs tracking-[.4em] text-[#85858D]">PORTFOLIO</p>
  <motion.p key={Math.min(2,Math.floor(n/34))} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="grad self-center text-6xl">{['Design','Create','Develop'][Math.min(2,Math.floor(n/34))]}</motion.p>
  <div><p className="text-right font-display text-8xl italic">{String(n).padStart(3,'0')}</p><div className="h-1 bg-white/10"><div className="h-1 bg-gradient-to-r from-[#89AACC] to-[#4E85BF] shadow-[0_0_20px_#4E85BF]" style={{width:n+'%'}}/></div></div></motion.div>}
export type Item={title:string;body:string;tags:string[];points?:string[];link?:string;preview?:ReactNode};
export function Modal({item,close}:{item:Item|null;close:()=>void}){const r=useRef<HTMLDialogElement>(null);
 useEffect(()=>{if(item)r.current?.showModal()},[item]);
 return <dialog ref={r} onClose={close} className="m-auto w-[92vw] max-w-2xl rounded-3xl border border-white/15 bg-[#17171B] p-8 text-[#F5F5F5] backdrop:bg-black/80 backdrop:backdrop-blur">
  {item&&<><h3 className="grad text-4xl">{item.title}</h3><p className="my-4">{item.body}</p>{item.preview}{item.points&&<ul className="mb-4 list-disc pl-5">{item.points.map(p=><li key={p}>{p}</li>)}</ul>}<div className="mb-6 flex flex-wrap gap-2">{item.tags.map(t=><span key={t} className="chip">{t}</span>)}</div>
  <div className="flex gap-3">{item.link&&<a className="btn" href={item.link} target="_blank" rel="noreferrer">GitHub profile</a>}<button className="btn" onClick={()=>r.current?.close()}>Close</button></div></>}</dialog>}
