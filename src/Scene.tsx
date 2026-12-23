import {useRef,useEffect,useState,useMemo} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
import {Float,Sparkles,Environment,Lightformer} from '@react-three/drei';
import {AdditiveBlending,type Group,type ShaderMaterial} from 'three';
function Aura({still}:{still:boolean}){const r=useRef<ShaderMaterial>(null),u=useMemo(()=>({t:{value:0}}),[]);
 useFrame(s=>{if(r.current&&!still)r.current.uniforms.t.value=s.clock.elapsedTime});
 return <mesh position={[0,0,-3]}><planeGeometry args={[14,10]}/><shaderMaterial ref={r} uniforms={u} transparent depthWrite={false} blending={AdditiveBlending}
  vertexShader="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
  fragmentShader="varying vec2 v;uniform float t;float w(vec2 p,float o){return smoothstep(.09,0.,abs(p.y+.12*sin(p.x*5.+t*.6+o)+.05*sin(p.x*11.-t+o)));}void main(){vec2 p=v-.5;vec3 c=vec3(w(p,0.),w(p,.5),w(p,1.));float f=smoothstep(.5,.1,length(p));gl_FragColor=vec4(c*vec3(.6,.5,1.),f*.35);}"/></mesh>}
function Objects({still}:{still:boolean}){const g=useRef<Group>(null),m=useRef({x:0,y:0});
 useEffect(()=>{const f=(e:PointerEvent)=>{m.current={x:e.clientX/innerWidth-.5,y:e.clientY/innerHeight-.5}};addEventListener('pointermove',f);return()=>removeEventListener('pointermove',f)},[]);
 useFrame((s)=>{if(!g.current||still)return;s.camera.position.x+=(m.current.x*.8-s.camera.position.x)*.04;s.camera.position.y+=(-m.current.y*.5-s.camera.position.y)*.04;s.camera.lookAt(0,0,0);g.current.rotation.y+=(m.current.x*.9-g.current.rotation.y)*.05;g.current.rotation.x+=(m.current.y*.6-g.current.rotation.x)*.05;
  g.current.children.forEach((c,i)=>{if(i<2)c.rotation.z=s.clock.elapsedTime*(i?-.25:.18)})});
 return <group ref={g}>{[[2.2,'#c7d2fe',1.1],[2.7,'#8b5cf6',-.9]].map(([r,c,t])=><mesh key={c as string} rotation={[t as number,.3,0]}><torusGeometry args={[r as number,.07,24,120]}/><meshStandardMaterial color={c as string} metalness={1} roughness={.18}/></mesh>)}
  <Float speed={still?0:2} rotationIntensity={still?0:1.2}><mesh><torusKnotGeometry args={[.95,.28,160,24]}/><meshStandardMaterial color="#c4b5fd" metalness={1} roughness={.12}/></mesh>
   <mesh><icosahedronGeometry args={[1.75,0]}/><meshPhysicalMaterial color="#7dd3fc" transparent opacity={.12} roughness={0} metalness={.3} clearcoat={1} flatShading/></mesh></Float>
  {[[-2.4,1.6,0],[2.5,-1.3,.5]].map((p,i)=><Float key={i} speed={still?0:2} floatIntensity={1.5} position={p as [number,number,number]}><mesh><icosahedronGeometry args={[.4,0]}/><meshStandardMaterial color={i?'#3b82f6':'#a78bfa'} metalness={1} roughness={.15}/></mesh></Float>)}
  <Float speed={still?0:1.5} position={[2.3,1.7,0]}><mesh><sphereGeometry args={[.45,32,32]}/><meshStandardMaterial color="#e5e7eb" metalness={1} roughness={.05}/></mesh></Float>
  {innerWidth>768&&<Float speed={still?0:2} position={[-2.3,-1.5,.6]}><mesh><octahedronGeometry args={[.55]}/><meshPhysicalMaterial transmission={1} thickness={1} roughness={.05} ior={1.5} color="#bae6fd"/></mesh></Float>}
  <Sparkles count={innerWidth<768?25:80} scale={8} size={2} speed={still?0:.3} color="#93c5fd"/></group>}
export default function Scene(){const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const box=useRef<HTMLDivElement>(null),[on,set]=useState(true);
 useEffect(()=>{const o=new IntersectionObserver(([e])=>set(e.isIntersecting));o.observe(box.current!);return()=>o.disconnect()},[]);
 return <div ref={box} className="h-full"><Canvas frameloop={on?'always':'never'} aria-hidden="true" dpr={[1,1.5]} camera={{position:[0,0,8.5],fov:45}}>
  <ambientLight intensity={.4}/><pointLight position={[4,3,4]} intensity={40} color="#8b5cf6"/><pointLight position={[-4,-2,3]} intensity={30} color="#38bdf8"/>
  <Environment resolution={64}><Lightformer intensity={3} position={[0,4,3]} scale={6}/><Lightformer intensity={2} color="#60a5fa" position={[-5,0,1]} scale={4}/></Environment>
  <Aura still={still}/><Objects still={still}/></Canvas></div>}
