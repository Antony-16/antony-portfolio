import {useState,ReactNode} from 'react';
import {Tactile,Lightbox} from './Tactile';
import {concepts,views,Mock,Preview} from './Concepts';
import stay from './assets/projects/staytrack.webp';
import cookr from './assets/projects/cookr.webp';
import trip from './assets/projects/set-your-trip.webp';
type Work={img?:string;stack?:string[];title:string;desc:string;cat:string;art:ReactNode;detail?:ReactNode};
const poster=(bg:string,kicker:string,head:string,cta:string)=><div className={`flex h-full flex-col justify-between p-6 text-white ${bg}`}><span className="text-xs uppercase tracking-[.3em]">{kicker}</span><b className="text-4xl font-extrabold leading-none">{head}</b><span className="self-start rounded-full bg-white px-4 py-1 text-xs font-bold text-black">{cta}</span></div>;
const creatives:Work[]=[
{title:'Festive Social Campaign',desc:'Social post concept for a seasonal offer.',cat:'Marketing creative',art:poster('bg-gradient-to-br from-rose-600 to-amber-500','Season sale','Light up your home.','Shop now')},
{title:'Green City Poster',desc:'Awareness poster for waste segregation.',cat:'Visual exploration',art:poster('bg-gradient-to-b from-emerald-700 to-lime-600','Campaign','Sort it. Save it.','Join in')},
{title:'Brew Brand Identity',desc:'Colour, type and mark study for an imaginary café.',cat:'Branding',art:<div className="grid h-full place-items-center bg-[#2b1d16] text-amber-100"><div className="text-center"><div className="mx-auto grid h-28 w-28 place-items-center rounded-full border-4 border-amber-200 font-display text-6xl italic">b</div><p className="mt-4 tracking-[.5em]">BREW</p><div className="mt-6 flex justify-center gap-2">{['#f5deb3','#c68642','#8d5524','#3e2723'].map(c=><i key={c} className="h-8 w-8 rounded" style={{background:c}}/>)}</div></div></div>},
{title:'Product Newsletter',desc:'Email header and layout concept.',cat:'Marketing creative',art:poster('bg-gradient-to-tr from-indigo-800 to-sky-500','Monthly update','What’s new this month','Read more')}];
const works:Work[]=concepts.map((c,i)=>({title:c.title,desc:c.desc,cat:'UI/UX · '+views[i%3],art:<Mock c={c} view={i%3}/>,detail:<Preview key={c.title} c={c}/>}));
creatives.forEach((c,i)=>works.splice(2+i*4,0,c));
// Add each project's technologies to its stack list
const shots:Work[]=([[stay,'StayTrack','Smart hostel and lost item management dashboard: rooms, tenants, payments and complaints.','UI/UX · Dashboard',[]],
[cookr,'Cookr','Cloud kitchen and food ordering mobile app: food categories and popular dishes.','UI/UX · Mobile app',[]],
[trip,'Set Your Trip','Town bus booking mobile app: ticket booking, live tracking, QR tickets and route information.','UI/UX · Mobile app',[]]] as [string,string,string,string,string[]][])
 .map(([img,title,desc,cat,stack])=>({img,title,desc,cat,stack,art:<img src={img} alt={title+' preview'} loading="lazy" decoding="async" className="block h-auto w-full"/>,detail:<img src={img} alt={title+' preview'} className="mb-4 h-auto w-full rounded-2xl"/>}));
works.unshift(...shots);
export default function Playground(){const [n,set]=useState(9),[at,setAt]=useState<number|null>(null);
 const shown=works.slice(0,n);
 const slides=shown.map(w=>({title:w.title,sub:w.cat+' · Design concept. '+w.desc,node:w.detail??<div aria-hidden="true" className="h-80 w-full max-w-sm overflow-hidden rounded-2xl text-left">{w.art}</div>}));
 return <section id="playground" className="mx-auto max-w-6xl px-5 py-20"><h2 className="grad text-4xl sm:text-7xl">MY DIGITAL PLAYGROUND</h2><p className="mb-10 mt-2 text-sm text-[#85858D]">Experiments and design concepts with sample content. Not client projects.</p>
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{shown.map((w,i)=><Tactile key={w.title} label={'Open '+w.title} onOpen={()=>setAt(i)} className={!w.img&&i%5===0?'sm:col-span-2':''} inner="rounded-3xl bg-[#17171B] p-3 text-left">
   <span aria-hidden="true" className={`block w-full overflow-hidden rounded-2xl ${w.img?'':'h-72'}`}><span className="block h-full transition duration-700 group-hover:scale-105">{w.art}</span></span>
   <span className="mt-4 block text-[10px] uppercase tracking-widest text-[#89AACC]">{w.cat}</span><span className="block font-display text-2xl italic">{w.title}</span><span className="block text-sm text-[#85858D]">{w.desc}</span>{!!w.stack?.length&&<span className="mt-3 flex flex-wrap gap-2">{w.stack.map(t=><span key={t} className="chip">{t}</span>)}</span>}</Tactile>)}</div>
  <div className="mt-8 text-center"><button className="btn" onClick={()=>set(n<works.length?n+9:9)}>{n<works.length?`Show more (${works.length-n} left)`:'Show less'}</button></div><Lightbox slides={slides} at={at} setAt={setAt}/></section>}
