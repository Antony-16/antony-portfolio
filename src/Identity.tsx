import {useEffect,useMemo,useRef,useState,RefObject} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
import {Environment,Lightformer} from '@react-three/drei';
import {ExtrudeGeometry,Shape,Path,MathUtils,Group,PointLight} from 'three';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function letterA(){
 const s=new Shape();
 [[-1.1,-1.2],[-.28,1.2],[.28,1.2],[1.1,-1.2],[.62,-1.2],[.43,-.6],[-.43,-.6],[-.62,-1.2]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));
 const h=new Path();h.moveTo(-.29,-.18);h.lineTo(.29,-.18);h.lineTo(0,.68);h.closePath();s.holes.push(h);
 const g=new ExtrudeGeometry(s,{depth:.42,bevelThickness:.1,bevelSize:.065,bevelSegments:6});
 g.center();return g;
}
const chrome={metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.1};

function Objects({anchor,still,fine}:{anchor:RefObject<HTMLDivElement>;still:boolean;fine:boolean}){
 const a=useRef<Group>(null),top=useRef<Group>(null),low=useRef<Group>(null),light=useRef<PointLight>(null);
 const geo=useMemo(letterA,[]);
 const p=useRef({x:-1e4,y:-1e4,nx:0,ny:0}),scroll=useRef({v:.5}),kick=useRef(0),spin=useRef(-.45),hover=useRef(1);
 useEffect(()=>()=>geo.dispose(),[geo]);
 useEffect(()=>{
  if(still)return;
  const move=(e:PointerEvent)=>{if(fine)p.current={x:e.clientX,y:e.clientY,nx:e.clientX/innerWidth-.5,ny:e.clientY/innerHeight-.5}};
  const down=(e:PointerEvent)=>{const r=anchor.current!.getBoundingClientRect();if(e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)kick.current=5};
  addEventListener('pointermove',move);addEventListener('pointerdown',down);
  const tween=gsap.fromTo(scroll.current,{v:0},{v:1,ease:'none',scrollTrigger:{trigger:'#about',start:'top bottom',end:'bottom top',scrub:.8}});
  return()=>{removeEventListener('pointermove',move);removeEventListener('pointerdown',down);tween.scrollTrigger?.kill();tween.kill()};
 },[still,fine,anchor]);
 useFrame(({gl,viewport,size,clock},delta)=>{
  if(!a.current||!top.current||!low.current||!anchor.current)return;
  const dt=Math.min(delta,.05),t=still?0:clock.elapsedTime,u=viewport.height/size.height;
  const box=gl.domElement.getBoundingClientRect(),r=anchor.current.getBoundingClientRect();
  const wx=(px:number)=>(px-size.width/2)*u,wy=(py:number)=>(size.height/2-py)*u;
  const cx=r.left+r.width/2,cy=r.top+r.height/2,sv=still?0:scroll.current.v-.5,m=p.current,small=size.width<768;
  const near=Math.hypot(m.x-cx,m.y-cy)<r.width*.65;
  if(!still){spin.current+=dt*((fine?.3:.22)+kick.current);kick.current=MathUtils.damp(kick.current,0,3,dt)}
  hover.current=MathUtils.damp(hover.current,near?1.08:1,6,dt);
  a.current.position.set(wx(cx-box.left),wy(cy-box.top)+Math.sin(t*.9)*7*u,0);
  a.current.scale.setScalar(220*u/2.55*hover.current);
  a.current.rotation.y=spin.current+sv*2.4+m.nx*.6;
  a.current.rotation.x=MathUtils.damp(a.current.rotation.x,m.ny*.35+sv*.25,4,dt);
  const k=(small?26:44)*u;
  top.current.position.set(wx(size.width-(small?42:80)),wy((small?60:96)+Math.sin(t*.7)*8+sv*60),0);
  top.current.scale.setScalar(k);top.current.rotation.set(t*.18+.4,t*.25,0);
  low.current.position.set(wx(small?40:80),wy(size.height-(small?40:58)+Math.sin(t*.6+2)*6-sv*40),0);
  low.current.scale.setScalar(k*.85);low.current.rotation.set(.5+Math.sin(t*.3)*.3,t*.2,.3);
  if(light.current){light.current.position.set(near?wx(m.x-box.left):wx(cx-box.left)+2,near?wy(m.y-box.top):wy(cy-box.top)+2,2.5);light.current.intensity=MathUtils.damp(light.current.intensity,near?22:8,5,dt)}
 });
 return <>
  <group ref={a}><mesh geometry={geo}><meshPhysicalMaterial color="#dde1ec" {...chrome}/></mesh></group>
  <group ref={top}>
   <mesh><octahedronGeometry args={[.6]}/><meshPhysicalMaterial color="#c4b5fd" {...chrome}/></mesh>
   <mesh><icosahedronGeometry args={[1.05,0]}/><meshPhysicalMaterial color="#93c5fd" transparent opacity={.2} roughness={0} metalness={.4} clearcoat={1} flatShading depthWrite={false}/></mesh>
  </group>
  <group ref={low}>{[['#d1d5db',0],['#8b9cf6',Math.PI/2]].map(([c,x],i)=><mesh key={i} position={[i*.7-.35,0,0]} rotation={[x as number,0,0]}><torusGeometry args={[.7,.09,16,fine?80:48]}/><meshPhysicalMaterial color={c as string} {...chrome}/></mesh>)}</group>
  <pointLight ref={light} color="#a78bfa" intensity={8}/>
 </>;
}

export default function Identity({anchor}:{anchor:RefObject<HTMLDivElement>}){
 const box=useRef<HTMLDivElement>(null),[on,setOn]=useState(false),[ready,setReady]=useState(false);
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
 useEffect(()=>{const o=new IntersectionObserver(([e])=>setOn(e.isIntersecting),{rootMargin:'100px'});o.observe(box.current!);return()=>o.disconnect()},[]);
 return <div ref={box} aria-hidden="true" className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-700 ${ready?'opacity-100':'opacity-0'}`}>
  <Canvas style={{pointerEvents:'none'}} frameloop={still?'demand':on?'always':'never'} dpr={[1,fine?1.5:1.25]} camera={{position:[0,0,10],fov:35}} onCreated={()=>setReady(true)}>
   <ambientLight intensity={.25}/><directionalLight position={[3,4,5]} intensity={1.6}/>
   <Environment resolution={128} frames={1}>
    <Lightformer intensity={3} position={[0,4,3]} scale={[8,2,1]}/>
    <Lightformer intensity={2.5} color="#60a5fa" position={[-5,0,2]} scale={[2,6,1]}/>
    <Lightformer intensity={2.5} color="#8b5cf6" position={[5,-1,2]} scale={[2,6,1]}/>
    <Lightformer intensity={1.2} position={[0,0,6]} scale={[1.5,8,1]}/>
   </Environment>
   <Objects anchor={anchor} still={still} fine={fine}/>
  </Canvas>
 </div>;
}
