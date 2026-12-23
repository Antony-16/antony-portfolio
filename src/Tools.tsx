import {useRef} from 'react';
import {motion,useAnimationControls,type Variants} from 'framer-motion';
import {Webhook} from 'lucide-react';
import * as si from 'simple-icons';
import {siFigma,siCanva,siFramer,siHtml5,siCss3,siJavascript,siReact,siTailwindcss,siTypescript,siNodedotjs,siExpress,siPython,siMysql,siMongodb,siGoogleanalytics,siGoogleads,siMeta,siGooglesearchconsole,siGoogletagmanager,siMailchimp,siSemrush,siGit,siGithub,siPostman,siVercel,siNetlify,siGooglecolab} from 'simple-icons';
import photoshop from 'devicon/icons/photoshop/photoshop-original.svg';
import illustrator from 'devicon/icons/illustrator/illustrator-plain.svg';
import java from 'devicon/icons/java/java-original.svg';
import vscode from 'devicon/icons/vscode/vscode-original.svg';
type Icon=si.SimpleIcon|string|null;
const groups:[string,[string,Icon][]][]=[
['UI/UX Design',[['Figma',siFigma],['FigJam',siFigma],['Canva',siCanva],['Adobe Photoshop',photoshop],['Adobe Illustrator',illustrator],['Framer',siFramer]]],
['Frontend Development',[['HTML5',siHtml5],['CSS3',siCss3],['JavaScript',siJavascript],['React.js',siReact],['Tailwind CSS',siTailwindcss],['TypeScript',siTypescript]]],
['Backend Development',[['Java',java],['Python',siPython],['Node.js',siNodedotjs],['Express.js',siExpress],['REST APIs',null]]],
['Databases',[['MySQL',siMysql],['MongoDB',siMongodb]]],
['Digital Marketing',[['Google Analytics 4',siGoogleanalytics],['Google Ads',siGoogleads],['Meta Ads Manager',siMeta],['Google Search Console',siGooglesearchconsole],['Google Tag Manager',siGoogletagmanager],['Mailchimp',siMailchimp],['SEMrush',siSemrush],['Ahrefs','text:ahrefs']]],
['Development Tools',[['Git',siGit],['GitHub',siGithub],['VS Code',vscode],['Postman',siPostman],['Vercel',siVercel],['Netlify',siNetlify],['Google Colab',siGooglecolab]]]];
function Logo({name,icon}:{name:string;icon:Icon}){
 const bg=name==='Mailchimp'?'#FFE01B':name==='JavaScript'?'#222':'#fff';
 return <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-2xl" style={{background:bg}}>
  {icon===null?<Webhook size={34} color="#334155"/>:typeof icon!=='string'?<svg viewBox="0 0 24 24" className="h-9 w-9" fill={name==='Mailchimp'?'#000':'#'+icon.hex}><path d={icon.path}/></svg>:icon.startsWith('text:')?<b className="text-sm text-slate-900">{icon.slice(5)}</b>:<img src={icon} alt="" loading="lazy" className="h-9 w-9"/>}</span>}
const spring={type:'spring',stiffness:420,damping:11} as const;
const hop:Variants={rest:{y:0,rotate:0,scaleX:1,scaleY:1,transition:spring},squash:{scaleX:1.12,scaleY:.86,transition:{duration:.09}},jump:(tilt:number)=>({y:-20,rotate:tilt,scaleX:.95,scaleY:1.06,transition:{type:'spring',stiffness:500,damping:18}})};
const shade:Variants={rest:{scaleX:1,opacity:.25},squash:{scaleX:1.15,opacity:.4},jump:{scaleX:.55,opacity:.9}};
function Tool({name,icon,i}:{name:string;icon:Icon;i:number}){const c=useAnimationControls(),busy=useRef(false);
 const play=async()=>{if(busy.current)return;busy.current=true;await c.start('squash');c.start('jump');await new Promise(r=>setTimeout(r,230));await c.start('rest');busy.current=false};
 return <motion.li initial={{y:30,scale:.8}} whileInView={{y:0,scale:1}} viewport={{once:true}} transition={{type:'spring',stiffness:260,damping:16,delay:(i%9)*.05}} className="w-[30%] sm:w-36">
  <button type="button" onPointerEnter={e=>{if(e.pointerType==='mouse')play()}} onClick={play} className="group flex h-full w-full touch-manipulation flex-col items-center rounded-2xl border border-white/10 bg-[#17171B] px-1 pb-4 pt-6 text-center text-xs transition hover:border-[#4E85BF] hover:shadow-[0_0_28px_#4E85BF44]">
   <motion.span animate={c} initial="rest" variants={hop} custom={i%2?10:-10} className="block origin-bottom"><Logo name={name} icon={icon}/></motion.span>
   <motion.span aria-hidden="true" animate={c} initial="rest" variants={shade} className="my-2 h-1.5 w-12 rounded-full bg-[#4E85BF] blur-[3px]"/>
   <span className="group-hover:font-semibold group-hover:text-white">{name}</span></button></motion.li>}
export default function Tools(){
 return <section id="tools" className="mx-auto max-w-6xl px-5 py-20"><h2 className="grad mb-10 text-center text-5xl sm:text-7xl">TOOLS</h2>
  <ul className="flex flex-wrap justify-center gap-3">{groups.flatMap(g=>g[1]).map(([name,icon],i)=><Tool key={name} name={name} icon={icon} i={i}/>)}</ul></section>}
