import {useState,useRef,useEffect,ReactNode,MouseEvent,PointerEvent} from 'react';
import {motion,AnimatePresence,useSpring,useAnimationControls,useReducedMotion,type MotionStyle} from 'framer-motion';
import {ChevronLeft,ChevronRight,X} from 'lucide-react';
export function Tactile({children,onOpen,label,className='',style,inner=''}:{children:ReactNode;onOpen:()=>void;label:string;className?:string;style?:MotionStyle;inner?:string}){
 const still=useReducedMotion(),rx=useSpring(0,{stiffness:250,damping:18}),ry=useSpring(0,{stiffness:250,damping:18}),pop=useAnimationControls();
 const [ripple,setRipple]=useState<{x:number;y:number;id:number}|null>(null),busy=useRef(false);
 const tilt=(e:PointerEvent<HTMLElement>)=>{if(still)return;const r=e.currentTarget.getBoundingClientRect();ry.set(((e.clientX-r.left)/r.width-.5)*10);rx.set(-((e.clientY-r.top)/r.height-.5)*10)};
 const flat=()=>{rx.set(0);ry.set(0)};
 // click fires only for a real tap or key press, never for a scroll gesture
 const tap=async(e:MouseEvent<HTMLButtonElement>)=>{if(busy.current)return;if(still){onOpen();return}
  busy.current=true;navigator.vibrate?.(25);const r=e.currentTarget.getBoundingClientRect();
  setRipple({x:e.detail?e.clientX-r.left:r.width/2,y:e.detail?e.clientY-r.top:r.height/2,id:Date.now()});
  await pop.start({scale:[1,1.06,.98,1],transition:{duration:.35,times:[0,.45,.75,1]}});flat();setRipple(null);busy.current=false;onOpen()};
 return <motion.div initial={{y:30}} whileInView={{y:0}} viewport={{once:true}} whileHover={{y:-8}} transition={{type:'spring',stiffness:260,damping:20}} className={className} style={style}>
  <motion.button type="button" aria-label={label} onClick={tap} onPointerMove={tilt} onPointerDown={tilt} onPointerLeave={flat} onPointerCancel={flat} animate={pop} style={{rotateX:rx,rotateY:ry,transformPerspective:900}}
   className={`group relative block h-full w-full touch-manipulation overflow-hidden border transition-[box-shadow,border-color] duration-300 hover:border-[#4E85BF] hover:shadow-[0_18px_45px_-12px_#4E85BF88] ${ripple?'border-violet-400 shadow-[0_0_34px_#8b5cf6aa]':'border-white/10'} ${inner}`}>
   {children}<span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-violet-500/10 opacity-0 transition group-hover:opacity-100"/>
   {ripple&&<motion.span key={ripple.id} aria-hidden="true" initial={{scale:0,opacity:.7}} animate={{scale:14,opacity:0}} transition={{duration:.5}} className="pointer-events-none absolute h-10 w-10 rounded-full bg-[#8bb8ff]" style={{left:ripple.x-20,top:ripple.y-20}}/>}</motion.button></motion.div>}
export type Slide={title:string;sub:string;node:ReactNode};
export function Lightbox({slides,at,setAt}:{slides:Slide[];at:number|null;setAt:(i:number|null)=>void}){
 const d=useRef<HTMLDialogElement>(null),open=at!==null,p=open?slides[at]:null;
 const go=(k:number)=>{if(at!==null)setAt((at+k+slides.length)%slides.length)};
 useEffect(()=>{if(open&&!d.current?.open)d.current?.showModal()},[open]);
 return <dialog ref={d} aria-label={p?.title} onCancel={e=>{e.preventDefault();setAt(null)}} onClose={()=>setAt(null)} onKeyDown={e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)}}
   className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-transparent">
  <AnimatePresence onExitComplete={()=>d.current?.close()}>{p&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="flex h-full flex-col bg-[#0C0C0C]/90 p-4 backdrop-blur-md">
   <button aria-label="Close" className="self-end p-3" onClick={()=>setAt(null)}><X/></button>
   <div className="min-h-0 flex-1 overflow-y-auto"><motion.div key={p.title} drag="x" dragSnapToOrigin onDragEnd={(_,i)=>{if(Math.abs(i.offset.x)>60)go(i.offset.x<0?1:-1)}} initial={{scale:.85,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:.9,opacity:0}} transition={{type:'spring',stiffness:260,damping:24}} className="mx-auto flex min-h-full w-full max-w-3xl touch-pan-y flex-col items-center justify-center text-center [&_img]:pointer-events-none">
    {p.node}<h3 className="mt-4 font-display text-3xl italic">{p.title}</h3><p className="mt-1 text-sm text-slate-400">{p.sub}</p></motion.div></div>
   <div className="flex items-center justify-center gap-6"><button aria-label="Previous" className="rounded-full border border-white/20 p-3" onClick={()=>go(-1)}><ChevronLeft/></button><span className="text-sm">{at!+1} / {slides.length}</span><button aria-label="Next" className="rounded-full border border-white/20 p-3" onClick={()=>go(1)}><ChevronRight/></button></div></motion.div>}</AnimatePresence></dialog>}
