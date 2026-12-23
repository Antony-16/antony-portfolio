import {PointerEvent} from 'react';
import farming from './assets/projects/farming-preview.webp';
import fitness from './assets/projects/fitness-preview.webp';
import churn from './assets/projects/churn-preview.webp';
import uiux from './assets/projects/uiux-preview.webp';
import './preview.css';
// same order as the work cards
const shots=[[farming,'Farming e-commerce concept with produce, prices and dashboards',1440,408],[fitness,'Fitness dashboard concept with calories and progress charts',880,512],[churn,'Bank churn analytics dashboard concept',880,512],[uiux,'UI/UX workspace with wireframes, mockups, colours and type',1440,408]] as const;
const move=(e:PointerEvent<HTMLDivElement>)=>{const t=e.currentTarget,r=t.getBoundingClientRect(),x=(e.clientX-r.x)/r.width,y=(e.clientY-r.y)/r.height;
 t.style.setProperty('--px',x*100+'%');t.style.setProperty('--py',y*100+'%');t.style.setProperty('--ry',(x-.5)*6+'deg');t.style.setProperty('--rx',(.5-y)*6+'deg')};
const reset=(e:PointerEvent<HTMLDivElement>)=>{e.currentTarget.style.setProperty('--rx','0deg');e.currentTarget.style.setProperty('--ry','0deg')};
export default function Preview({i}:{i:number}){const [src,alt,w,h]=shots[i];
 return <div className="shot h-52" onPointerMove={move} onPointerDown={move} onPointerLeave={reset} onPointerCancel={reset} tabIndex={-1}>
  <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async"/></div>}
