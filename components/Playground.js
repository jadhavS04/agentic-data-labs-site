"use client";
import {useEffect,useState} from "react";
const TASKS={
 "Find why churn rose":[["planner","Splits the question into 3 steps"],["sql-agent","Queries customers, plans and tickets"],["analyst","Finds churn concentrated in one plan"],["reporter","Builds the chart and summary"]],
 "Answer a customer call":[["voice","Transcribes the caller in real time"],["retriever","Finds the booking policy"],["planner","Checks the calendar for free slots"],["voice","Confirms the appointment aloud"]],
 "Inspect a product photo":[["vision","Detects the item and its edges"],["critic","Flags a scratch on the left side"],["planner","Routes it to manual review"],["reporter","Logs the result with the image"]]};
export default function Playground(){
  const keys=Object.keys(TASKS),[k,setK]=useState(keys[0]),[n,setN]=useState(0);
  useEffect(()=>{
    setN(0);
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){setN(TASKS[k].length);return;}
    const t=setInterval(()=>setN(v=>v<TASKS[k].length?v+1:v),900);
    return()=>clearInterval(t);
  },[k]);
  return (
    <div className="play">
      <div className="tabs" role="group" aria-label="Choose a task">{keys.map(x=><button key={x} type="button" aria-pressed={x===k} onClick={()=>setK(x)}>{x}</button>)}</div>
      <ol className="steps" aria-live="polite">
        {TASKS[k].map(([a,t],i)=><li key={i} className={i<n?"on":""}><span className="ag">{a}</span><span>{t}</span><span className="ok">{i<n-1||n===TASKS[k].length?"done":i<n?"working":""}</span></li>)}
      </ol>
      <p className="note">Simulated run for illustration. Ask us for a live demo on your data.</p>
    </div>
  );
}
