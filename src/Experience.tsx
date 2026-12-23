import {useLayoutEffect,useRef} from 'react';
import {motion} from 'framer-motion';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Building2,MapPin,RefreshCw,Code2,Workflow,Users} from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);
const learned=[[RefreshCw,'Software Development Lifecycle','Gained an understanding of software development processes, development stages and structured project workflows.'],
[Code2,'Coding Standards','Learned the importance of writing clean, maintainable and organized code while following development standards.'],
[Workflow,'Enterprise Workflows','Developed an understanding of professional engineering environments, task coordination and structured development practices.'],
[Users,'Team Collaboration','Strengthened communication, teamwork, adaptability and the ability to work collaboratively in a professional environment.']] as const;
const growth=[['Learn','Understanding development practices and technical fundamentals.'],['Adapt','Getting familiar with enterprise workflows and coding standards.'],['Collaborate','Working with team members and understanding collaborative development.'],['Grow','Improving technical knowledge, problem-solving and professional confidence.']];
const tags=['Software Development Lifecycle','Java Programming','Problem Solving','Coding Standards','Team Collaboration','Communication','Adaptability','Technical Learning','Development Workflows'];
const glass='rounded-3xl border border-white/10 bg-white/[.04]';
const H=({children}:{children:string})=><h3 className="rise mb-6 mt-16 font-display text-3xl italic">{children}</h3>;
export default function Experience(){const r=useRef<HTMLElement>(null);
 useLayoutEffect(()=>{const mm=gsap.matchMedia(r);mm.add('(prefers-reduced-motion:no-preference)',()=>{
  gsap.utils.toArray<HTMLElement>('.rise').forEach(el=>gsap.from(el,{y:40,duration:.7,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
  gsap.from('.line',{scaleY:0,transformOrigin:'top',ease:'none',scrollTrigger:{trigger:'.feature',start:'top 80%',end:'bottom 60%',scrub:true}})});return()=>mm.revert()},[]);
 return <section id="experience" ref={r} className="mx-auto max-w-6xl px-5 py-20">
  <p className="rise mb-3 flex items-center gap-2 text-xs tracking-[.35em] text-[#89AACC]"><span className="h-2 w-2 animate-pulse rounded-full bg-[#4E85BF]"/>MY PROFESSIONAL JOURNEY</p>
  <h2 className="rise grad text-5xl sm:text-7xl">EXPERIENCE</h2>
  <p className="rise mb-12 mt-3 max-w-2xl text-[#85858D]">Every experience is a step towards building better technology, solving real-world problems and growing as a developer.</p>
  <div className="feature relative pl-8 sm:pl-12">
   <div className="line absolute bottom-0 left-2 top-0 w-px bg-gradient-to-b from-cyan-400 via-violet-500 to-transparent shadow-[0_0_14px_#4E85BF]"/><span className="absolute left-0 top-10 h-4 w-4 rounded-full border-2 border-cyan-300 bg-[#0C0C0C] shadow-[0_0_18px_#22d3ee]"/>
   <article className={`rise relative overflow-hidden p-6 sm:p-10 ${glass}`}><div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl"/>
    <div className="relative grid gap-8 md:grid-cols-[1fr_auto]"><div><span className="mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#89AACC] to-[#4E85BF] text-black"><Building2/></span>
      <h3 className="text-2xl font-extrabold sm:text-4xl">VIRTUSA CONSULTING SERVICES PVT LTD</h3><p className="mt-3 text-lg text-[#89AACC]">Technology Intern</p>
      <p className="mt-2 flex items-center gap-1 text-sm"><MapPin size={16}/>Chennai, India</p><p className="mt-4 inline-block rounded-full border border-white/20 px-4 py-2 text-sm font-semibold">August 2025 – June 2026</p>
      <p className="mt-5 max-w-xl leading-7 text-slate-300">An opportunity to gain exposure to professional software development practices, enterprise workflows and collaborative engineering environments.</p></div>
     <motion.div animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:4}} className="rim grid h-36 w-36 place-content-center self-center justify-self-center rounded-full text-center"><b className="font-display text-6xl italic">10</b><span className="text-xs tracking-[.3em]">MONTHS</span></motion.div></div></article></div>
  <H>What I learned</H>
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{learned.map(([I,t,d])=><div key={t} className="rise"><motion.div whileHover={{y:-8}} className={`h-full p-6 hover:border-[#4E85BF] ${glass}`}><I className="mb-4 text-cyan-300"/><h4 className="mb-2 font-semibold">{t}</h4><p className="text-sm leading-6 text-slate-400">{d}</p></motion.div></div>)}</div>
  <H>My professional growth</H>
  <ol className="relative grid gap-8 md:grid-cols-4"><div aria-hidden="true" className="absolute left-2 top-0 h-full w-px bg-gradient-to-b from-cyan-400 to-violet-500 md:left-0 md:top-2 md:h-px md:w-full md:bg-gradient-to-r"/>
   {growth.map(([t,d],i)=><li key={t} className="rise relative pl-10 md:pl-0 md:pt-10"><span className="absolute left-0 top-0 h-4 w-4 rounded-full bg-cyan-300 shadow-[0_0_18px_#22d3ee]"/><p className="font-display text-5xl italic text-white/20">0{i+1}</p><h4 className="my-2 font-extrabold uppercase tracking-widest">{t}</h4><p className="text-sm text-slate-400">{d}</p></li>)}</ol>
  <H>Skills developed</H>
  <ul className="rise flex flex-wrap gap-3">{tags.map(t=><motion.li key={t} whileHover={{scale:1.08}} className="rounded-full border border-white/15 bg-white/[.04] px-4 py-2 text-sm hover:border-cyan-300">{t}</motion.li>)}</ul>
  <div className="rise mt-16 rounded-3xl bg-gradient-to-r from-cyan-500/60 via-violet-500/60 to-[#4E85BF]/60 p-px"><div className="rounded-3xl bg-[#121117] p-8 text-center"><h3 className="grad text-4xl">Beyond Writing Code</h3><p className="mx-auto mt-3 max-w-2xl">An experience that helped me understand how technology, teamwork and structured processes come together to build meaningful software solutions.</p></div></div></section>}
