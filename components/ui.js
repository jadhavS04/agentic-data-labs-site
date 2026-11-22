"use client";
import {useEffect,useRef,useState} from "react";
import {motion,AnimatePresence} from "framer-motion";
export const Reveal=({children,delay=0,className})=>(
  <motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.6,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>);
export function Spot({children,className=""}){
  const r=useRef(null);
  return <div ref={r} className={"spot "+className} onMouseMove={e=>{const b=r.current.getBoundingClientRect();r.current.style.setProperty("--mx",e.clientX-b.left+"px");r.current.style.setProperty("--my",e.clientY-b.top+"px")}}>{children}</div>;
}
export function Words({list}){
  const [i,setI]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%list.length),2200);return()=>clearInterval(t)},[list]);
  return <span className="words"><AnimatePresence mode="wait"><motion.span key={list[i]} initial={{y:24,opacity:0}} animate={{y:0,opacity:1}} exit={{y:-24,opacity:0}} transition={{duration:.35}}>{list[i]}</motion.span></AnimatePresence></span>;
}
