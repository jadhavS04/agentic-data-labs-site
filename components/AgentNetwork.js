"use client";
import {useEffect,useRef} from "react";
const NAMES=["planner","sql-agent","analyst","voice","vision","retriever","critic","reporter"];
export default function AgentNetwork(){
  const ref=useRef(null);
  useEffect(()=>{
    const c=ref.current,g=c.getContext("2d"),calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W,H,raf,m={x:-999,y:-999},nodes=[],pk=[];
    const init=()=>{const d=devicePixelRatio||1;W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
      const n=Math.max(18,Math.min(46,Math.floor(W*H/22000)));
      nodes=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,name:NAMES[i]}));};
    const frame=()=>{
      g.clearRect(0,0,W,H);
      for(const a of nodes){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
        const dx=a.x-m.x,dy=a.y-m.y,d=Math.hypot(dx,dy);if(d>0&&d<140){a.x+=dx/d*1.2;a.y+=dy/d*1.2;}}
      const edges=[];
      for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
        const a=nodes[i],b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<150){edges.push([a,b]);g.strokeStyle=`rgba(120,160,255,${.3*(1-d/150)})`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}}
      if(!calm&&edges.length&&Math.random()<.08)pk.push({e:edges[Math.floor(Math.random()*edges.length)],t:0});
      pk=pk.filter(p=>(p.t+=.02)<1);
      for(const p of pk){const [a,b]=p.e;g.fillStyle="#7CF0B8";g.beginPath();g.arc(a.x+(b.x-a.x)*p.t,a.y+(b.y-a.y)*p.t,2.4,0,7);g.fill();}
      for(const a of nodes){g.fillStyle=a.name?"#9DB8FF":"rgba(157,184,255,.6)";g.beginPath();g.arc(a.x,a.y,a.name?3.2:2,0,7);g.fill();
        if(a.name){g.fillStyle="rgba(200,215,255,.7)";g.font="12px ui-monospace,monospace";g.fillText(a.name,a.x+8,a.y+4);}}
      if(!calm)raf=requestAnimationFrame(frame);};
    const mv=e=>{const r=c.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top};};
    init();frame();addEventListener("resize",init);addEventListener("pointermove",mv);
    return()=>{cancelAnimationFrame(raf);removeEventListener("resize",init);removeEventListener("pointermove",mv);};
  },[]);
  return <canvas ref={ref} className="net" aria-hidden="true"/>;
}
