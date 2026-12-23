import {lazy,Suspense,useState,useLayoutEffect,useRef} from 'react';
import {motion,MotionConfig,AnimatePresence} from 'framer-motion';
import {Mail,Phone,Github,Linkedin,Award,ArrowDown} from 'lucide-react';
import gsap from 'gsap';
import {profile,education,experience as x,projects,training} from './data';
import {Nav,Section,Magnetic,Tilt,Cursor,Resume} from './ui';
import Tools from './Tools';
import Skills from './Skills';
import Preview from './Preview';
import WorkDecor from './WorkDecor';
import Playground from './Playground';
import Lens from './Lens';
import Experience from './Experience';
import {Loader,Modal,Item} from './Extra';
const Scene=lazy(()=>import('./Scene'));
const Identity=lazy(()=>import('./Identity'));
const SideDecor=lazy(()=>import('./SideDecor'));
const work:Item[]=[...projects.map(p=>({title:p.title,body:p.summary,tags:p.tech,points:p.points,link:profile.github})),
 {title:'UI/UX Design Explorations',body:'Interface design, wireframes, prototypes, typography and responsive layouts. See the design concepts in My Digital Playground.',tags:['Figma','Canva','UI/UX Design']}];
function Hero({ready}:{ready:boolean}){const r=useRef<HTMLElement>(null);
 useLayoutEffect(()=>{if(!ready||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=gsap.context(()=>{gsap.from('.ch',{yPercent:80,opacity:0,stagger:.04,duration:.8,ease:'power3.out'});gsap.from('.in',{opacity:0,y:20,stagger:.1,delay:.6})},r);return()=>c.revert()},[ready]);
 const word=(w:string)=><span className="block" aria-hidden="true">{[...w].map((l,i)=><span key={i} className="ch inline-block whitespace-pre">{l}</span>)}</span>;
 return <section id="home" ref={r} className="relative mx-auto grid min-h-screen max-w-6xl items-center px-5 pt-24 md:grid-cols-2">
  <div className="relative z-10"><p className="in mb-4 flex items-center gap-2 text-sm"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"/>Available for opportunities</p>
   <p className="tracking-[.4em] text-[#85858D]">HELLO, I’M</p>
   <h1 aria-label="Antony Ricky Pong D" className="my-3 leading-[.95] text-white"><span className="block text-[clamp(3rem,7.5vw,6.5rem)] font-extrabold">{word('ANTONY')}</span><span className="block font-display text-[clamp(2.2rem,4.3vw,3.8rem)] italic">{word('RICKY PONG D')}</span></h1>
   <p className="in text-sm font-semibold tracking-widest">SOFTWARE DEVELOPER</p>
   <p className="in my-5 max-w-lg text-base leading-7 text-[#85858D]">Hi, I'm Antony Ricky Pong D, a Computer Science graduate and aspiring Software Developer with an interest in full-stack development, UI/UX design and problem-solving. I enjoy transforming ideas into practical digital solutions and continuously exploring new technologies.</p>
   <div className="in flex flex-wrap gap-3"><Magnetic><a className="btn fill" href="#work">Explore my work</a></Magnetic><Magnetic><a className="btn" href="#contact">Let’s connect</a></Magnetic><Resume/></div></div>
  <div className="relative h-[32rem] md:h-[40rem]"><div className="absolute inset-0 [mask-image:radial-gradient(closest-side,#000_70%,transparent)]"><Suspense fallback={null}><Scene/></Suspense></div></div>
  <a href="#about" className="absolute bottom-3 left-5 hidden items-center gap-2 text-xs md:flex">SCROLL<ArrowDown size={14} className="animate-bounce"/></a></section>}
export default function App(){const mark=useRef<HTMLDivElement>(null);const [ready,set]=useState(false),[item,setItem]=useState<Item|null>(null);
 return <MotionConfig reducedMotion="user"><AnimatePresence>{!ready&&<Loader done={()=>set(true)}/>}</AnimatePresence><Cursor/><Nav/>{ready&&<Suspense fallback={null}><SideDecor/></Suspense>}<main><Hero ready={ready}/>
 <Section id="about" title="Introduction" decor={<Suspense fallback={null}><Identity anchor={mark}/></Suspense>}><div className="grid items-center gap-10 md:grid-cols-[1.5fr_1fr]"><div className="space-y-5 text-xl leading-9"><p>I’m Antony Ricky Pong D, an Integrated M.Tech Computer Science and Engineering graduate from Vellore Institute of Technology, Vellore.</p><p>I’m passionate about software development, full-stack development, problem-solving, UI/UX design and machine learning. I enjoy turning ideas into useful digital products and continuously exploring new technologies.</p></div>
  <div ref={mark} role="img" aria-label="Three-dimensional metallic letter A" className="relative mx-auto h-80 w-72"><div className="rim absolute inset-10 rotate-45 rounded-3xl"/><div className="absolute inset-6 animate-pulse rounded-full bg-[conic-gradient(#22d3ee,#8b5cf6,#4E85BF,#22d3ee)] opacity-40 blur-2xl"/><div className="absolute inset-x-16 bottom-8 h-6 rounded-[50%] bg-black/70 blur-lg"/><div className="absolute bottom-4 left-4 h-32 w-32 rounded-3xl border border-white/40 bg-white/10 backdrop-blur-md"/></div></div></Section>
 <Skills/>
 <Section id="work" title="Selected works" decor={<WorkDecor/>}><div className="grid gap-5 md:grid-cols-3">{work.map((p,i)=>{return <Tilt key={p.title} className={i===0||i===3?'md:col-span-2':''}><article className="rim group h-full overflow-hidden rounded-3xl">
   <Preview i={i}/>
   <div className="p-6"><h3 className="font-display text-3xl italic">{p.title}</h3><div className="my-4 flex flex-wrap gap-2">{p.tags.map(t=><span key={t} className="chip">{t}</span>)}</div><button className="btn" onClick={()=>setItem(p)}>View details</button></div></article></Tilt>})}</div></Section>
 <Experience/>
 <Section id="education" title="Education">{education.map(([a,b,c])=><div key={a} className="grid border-t border-white/15 py-6 md:grid-cols-[1fr_3fr]"><p className="text-[#89AACC]">{a}</p><div><h3 className="font-display text-2xl italic">{b}</h3><p>{c}</p></div></div>)}</Section>
 <Section id="certifications" title="Certifications"><div className="grid gap-4 md:grid-cols-3">{training.map(([a,b,c])=><div key={a} className="panel"><Award className="mb-3 text-violet-400"/><h3>{a}</h3><p className="my-2 text-[#89AACC]">{b}</p><p className="text-[#85858D]">{c}</p></div>)}</div></Section>
 <Playground/><Lens/><Tools/>
 <Section id="journal" title="Ideas & explorations"><div className="flex gap-4 overflow-x-auto pb-3">{['Building modern web applications','Exploring 3D web experiences','Learning full-stack technologies','UI/UX and creative coding'].map(t=><div key={t} className="panel w-64 shrink-0"><p className="mb-8 text-xs tracking-widest text-[#85858D]">TOPIC · COMING SOON</p><h3 className="font-display text-2xl italic">{t}</h3></div>)}</div></Section>
 <div aria-hidden="true" className="overflow-hidden border-y border-white/10 py-4"><div className="marquee flex w-max font-display text-4xl italic text-[#85858D]">{[0,1].map(n=><span key={n} className="whitespace-nowrap">Design ✦ Create ✦ Develop ✦ Design ✦ Create ✦ Develop ✦&nbsp;</span>)}</div></div>
 <section id="contact" className="bg-[radial-gradient(circle_at_50%_100%,#4E85BF55,transparent_65%)] px-5 py-24 text-center"><h2 className="grad mx-auto max-w-5xl text-5xl sm:text-8xl">LET’S BUILD SOMETHING AMAZING.</h2><p className="my-6">Have an idea or opportunity? Let’s connect and create something meaningful.</p>
  <Magnetic><a className="btn fill" href={'mailto:'+profile.email}>Start a conversation</a></Magnetic>
  <div className="mt-8 flex flex-wrap justify-center gap-3">{([[Mail,profile.email,'mailto:'+profile.email],[Phone,profile.phone,'tel:'+profile.phone.replace(/ /g,'')],[Linkedin,'LinkedIn',profile.linkedin],[Github,'GitHub',profile.github]] as const).map(([I,t,u])=><a key={t} className="btn break-all" href={u} {...(u.startsWith('http')&&{target:'_blank',rel:'noreferrer'})}><I size={18}/>{t}</a>)}</div></section>
</main><footer className="flex flex-wrap items-center justify-center gap-4 border-t border-white/10 py-8 text-sm"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"/>Available for opportunities · © {new Date().getFullYear()} {profile.name}</footer><Modal item={item} close={()=>setItem(null)}/></MotionConfig>}
