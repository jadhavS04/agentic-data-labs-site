import Link from "next/link";
export const metadata={title:"Pricing",description:"How we price AI agent and data projects.",alternates:{canonical:"/pricing/"}};
const T=[["Starter","One product set up on your data.",["One agent or dashboard","Setup on your data","Handover and basic support"]],
["Growth","Several agents with integrations.",["Multiple agents","Connections to your tools","Monitoring and ongoing support"]],
["Custom","Built around your workflow.",["Discovery workshop","Tailored design and build","Production rollout and training"]]];
export default function Pricing(){return (
<section><div className="wrap"><h2>Pricing</h2>
<p className="lead">We price by scope, so you pay for what you need. Tell us the task and we send a clear quote.</p>
<div className="cols">{T.map(([n,s,l])=><div key={n}><h3>{n}</h3><p className="lead">{s}</p><ul className="plain" style={{marginTop:12}}>{l.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div>
<p style={{marginTop:36}}><Link className="btn" href="/contact/">Get a quote</Link></p>
</div></section>);}
