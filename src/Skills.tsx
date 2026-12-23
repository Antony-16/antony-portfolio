import {useLayoutEffect,useRef,useState,useEffect,CSSProperties,MouseEvent,PointerEvent} from 'react';
import {motion,useSpring} from 'framer-motion';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import * as si from 'simple-icons';
import java from 'devicon/icons/java/java-original.svg';
import vscode from 'devicon/icons/vscode/vscode-original.svg';
import {Layout,Users,PenTool,MousePointerClick,Type,Palette,Smartphone,Workflow,Webhook,Network} from 'lucide-react';
import {skills} from './data';
import {Section} from './ui';
import './skills.css';
gsap.registerPlugin(ScrollTrigger);

// [logo, motion]
const brand:Record<string,[si.SimpleIcon|string,string]>={
 Java:[java,'turn'],Python:[si.siPython,'float'],C:[si.siC,'float'],JavaScript:[si.siJavascript,'flip'],HTML:[si.siHtml5,'layer'],CSS:[si.siCss3,'layer'],
 'React.js':[si.siReact,'orbit'],Bootstrap:[si.siBootstrap,'layer'],'Node.js':[si.siNodedotjs,'turn'],'Express.js':[si.siExpress,'float'],
 MySQL:[si.siMysql,'depth'],MongoDB:[si.siMongodb,'depth'],'Scikit-learn':[si.siScikitlearn,'net'],Pandas:[si.siPandas,'net'],'Google Colab':[si.siGooglecolab,'net'],
 Figma:[si.siFigma,'sway'],Canva:[si.siCanva,'sway'],Git:[si.siGit,'float'],GitHub:[si.siGithub,'float'],'Visual Studio Code':[vscode,'float'],
 'Apache NetBeans':[si.siApachenetbeanside,'float'],'Cisco Packet Tracer':[si.siCisco,'float']};
const concept:Record<string,typeof Layout>={'UI Design':Layout,'UX Design':Users,Wireframing:PenTool,Prototyping:MousePointerClick,Typography:Type,'Color Theory':Palette,'Responsive Design':Smartphone,'Responsive Web Design':Smartphone,'User Flow Design':Workflow,'REST APIs':Webhook};

function Icon({name}:{name:string}){const b=brand[name],C=concept[name]??Network;
 const kind=b?b[1]:concept[name]?'sway':'net';
 return <span aria-hidden="true" className="ico"><span className={`tile ${kind}`}>{!b?<C size={14} color="#4f46e5"/>:typeof b[0]==='string'?<img src={b[0]} alt="" width={15} height={15}/>:<svg viewBox="0 0 24 24" width={14} height={14} fill={'#'+b[0].hex}><path d={b[0].path}/></svg>}</span></span>}

function Card({title,list}:{title:string;list:string[]}){
 const x=useSpring(0,{stiffness:150,damping:20}),y=useSpring(0,{stiffness:150,damping:20});
 const [on,set]=useState(false),[rip,setRip]=useState<{x:number;y:number;k:number}|null>(null);
 const move=(e:PointerEvent<HTMLDivElement>)=>{if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t=e.currentTarget,r=t.getBoundingClientRect(),px=e.clientX-r.x,py=e.clientY-r.y;
  t.style.setProperty('--mx',px+'px');t.style.setProperty('--my',py+'px');x.set((.5-py/r.height)*7);y.set((px/r.width-.5)*7)};
 const click=(e:MouseEvent<HTMLDivElement>)=>{const r=e.currentTarget.getBoundingClientRect();set(!on);setRip({x:e.detail?e.clientX-r.x:r.width/2,y:e.detail?e.clientY-r.y:r.height/2,k:Date.now()})};
 return <motion.div onClick={click} onPointerMove={move} onPointerLeave={()=>{x.set(0);y.set(0)}} style={{rotateX:x,rotateY:y,transformPerspective:1100}}
   whileHover={{y:-6}} whileTap={{scale:.98}} transition={{type:'spring',stiffness:260,damping:24}}
   className={`panel glow skill h-full hover:border-[#4E85BF] ${on?'picked':''}`}>
  <h3 className="mb-4 font-display text-2xl italic"><button type="button" aria-pressed={on} className="text-left">{title}</button></h3>
  <div className="flex flex-wrap gap-2">{list.map(s=><span key={s} className="chip inline-flex items-center gap-2"><Icon name={s}/>{s}</span>)}</div>
  {rip&&<span aria-hidden="true" className="ripples"><i key={rip.k} style={{left:rip.x,top:rip.y}}/></span>}
 </motion.div>}

const Decor=()=><div aria-hidden="true" className="decor">
 <div className="obj cube-at" data-d="-50"><div className="cube">{[0,1,2,3,4,5].map(i=><i key={i}/>)}</div></div>
 <div className="obj sphere-at" data-d="70"><div className="sphere"/></div>
 <div className="obj ring-at" data-d="-60"><div className="ring"/></div>
 <svg className="obj net-at" data-d="40" viewBox="0 0 80 60"><path d="M10 45 34 12 68 26 48 50ZM34 12 48 50"/>{[[10,45],[34,12],[68,26],[48,50]].map(([a,b])=><circle key={a} cx={a} cy={b} r="4"/>)}</svg>
 {Array.from({length:10},(_,i)=><b key={i} className="dust" style={{left:`${52+(i*17)%46}%`,top:12+(i*37)%130,'--d':`${-i}s`} as CSSProperties}/>)}
</div>;

export default function Skills(){const r=useRef<HTMLDivElement>(null);
 useEffect(()=>{const o=new IntersectionObserver(([e])=>r.current?.classList.toggle('live',e.isIntersecting));o.observe(r.current!);return()=>o.disconnect()},[]);
 useLayoutEffect(()=>{const mm=gsap.matchMedia(r);mm.add('(prefers-reduced-motion:no-preference)',()=>{
  gsap.utils.toArray<HTMLElement>('.reveal').forEach((el,i)=>{const tl=gsap.timeline({delay:innerWidth>=768?(i%2)*.12:0,scrollTrigger:{trigger:el,start:'top 88%',once:true}});
   tl.from(el,{opacity:0,y:36,scale:.94,rotateX:10,transformPerspective:1100,duration:.8,ease:'power3.out',clearProps:'all'}).from(el.querySelectorAll('.ico'),{opacity:0,y:10,scale:.5,stagger:.04,duration:.4},.25)});
  gsap.utils.toArray<HTMLElement>('.obj').forEach(el=>gsap.fromTo(el,{y:-Number(el.dataset.d)/2},{y:Number(el.dataset.d)/2,ease:'none',scrollTrigger:{trigger:r.current,start:'top bottom',end:'bottom top',scrub:1}}))});
  return()=>mm.revert()},[]);
 return <div ref={r}><Section id="skills" title="Technical skills" decor={<Decor/>}><div className="relative z-10 grid gap-4 md:grid-cols-2">{Object.entries(skills).map(([k,v])=><div key={k} className="reveal"><Card title={k} list={v}/></div>)}</div></Section></div>}
