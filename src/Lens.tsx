import {useState} from 'react';
import {Tactile,Lightbox} from './Tactile';
import {Aperture} from 'lucide-react';
const files=import.meta.glob('./assets/photos/*.webp',{eager:true,query:'?url',import:'default'}) as Record<string,string>;
const src=Object.keys(files).sort().map(k=>files[k]);
// title, category, width, height (same order as the file names)
const photos=([['Ocean sunset','Sky',370,281],['White flower with water droplets','Flowers',359,281],['Mountain landscape','Landscapes',399,281],['Evening sky with a crescent moon','Sky',350,281],['Butterfly on flowers','Nature',354,286],['Rain droplets on a window','Everyday Moments',362,286],['Sunset over a paddy field','Landscapes',409,286],['Raindrops on green leaves','Nature',353,286]] as const).map(([title,cat,w,h],i)=>({title,cat,w,h,src:src[i]}));
type Photo=typeof photos[number];
const Frame=({p,full}:{p:Photo;full?:boolean})=><img src={p.src} alt={p.title} width={p.w} height={p.h} loading="lazy" decoding="async" className={full?'h-auto max-h-[70vh] w-[min(92vw,48rem)] object-contain':'block h-auto w-full transition duration-700 group-hover:scale-105'}/>;
export default function Lens(){const [f,setF]=useState('All'),[at,setAt]=useState<number|null>(null);
 const list=photos.filter(p=>f==='All'||p.cat===f);
 const slides=list.map(p=>({title:p.title,sub:p.cat,node:<Frame p={p} full/>}));
 return <section id="lens" className="mx-auto max-w-6xl border-t border-white/10 px-5 py-20">
  <p className="mb-3 flex items-center gap-2 text-xs tracking-[.3em] text-amber-200"><Aperture size={18}/>CAPTURED ON MOBILE</p><h2 className="grad text-4xl sm:text-7xl">THROUGH MY LENS</h2><p className="mb-8 mt-2 text-[#85858D]">Small moments, beautiful details and the world as I see it.</p>
  <div className="mb-8 flex flex-wrap gap-2">{['All','Nature','Sky','Flowers','Landscapes','Everyday Moments'].map(c=><button key={c} aria-pressed={f===c} onClick={()=>setF(c)} className={`rounded-full border border-white/20 px-4 py-2 text-sm ${f===c?'bg-amber-100 text-black':''}`}>{c}</button>)}</div>
  <div className="space-y-4">{(f==='All'?[2,3,3]:[list.length]).map((n,r,all)=>{const from=all.slice(0,r).reduce((t,x)=>t+x,0);return <div key={f+r} className="flex flex-col justify-center gap-4 sm:flex-row">{list.slice(from,from+n).map((x,k)=><Tactile key={x.title} label={'Open photo: '+x.title} onOpen={()=>setAt(from+k)} style={{'--r':x.w/x.h} as never} className={`self-start sm:[flex:var(--r)_1_0%] ${f==='All'?'':'sm:max-w-md'}`} inner="rounded-2xl"><Frame p={x}/>
   <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-8 text-left text-sm transition [@media(hover:hover)]:opacity-0 group-hover:!opacity-100 group-focus-visible:!opacity-100">{x.title}<span className="block text-[10px] text-slate-300">{x.cat}</span></span></Tactile>)}</div>})}</div>
  <Lightbox slides={slides} at={at} setAt={setAt}/></section>}
