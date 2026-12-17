import Link from "next/link";
import {notFound} from "next/navigation";
import Form from "../../../components/Form";
import {PRODUCT_URLS,SECTIONS,slug as sl} from "../../../lib/data";
export const dynamicParams=false;
export const generateStaticParams=()=>Object.entries(SECTIONS).flatMap(([section,c])=>c.items.map(i=>({section,slug:sl(i[0])})));
const find=async params=>{const {section,slug}=await params;const c=SECTIONS[section];const it=c?.items.find(i=>sl(i[0])===slug);if(!it)notFound();return {section,c,it};};
export async function generateMetadata({params}){const {section,it}=await find(params);return {title:it[0],description:it[1],alternates:{canonical:`/${section}/${sl(it[0])}/`}}}
export default async function Detail({params}){
  const {section,c,it}=await find(params);const [n,s,list,tech]=it;const liveUrl=section==="products"?PRODUCT_URLS[n]:null;
  return (
    <section><div className="wrap">
      <div className="crumb"><Link href={`/${section}/`}>{c.title}</Link> / {n}</div>
      <h2>{n}</h2><p className="lead">{s}</p>
      {liveUrl&&<p style={{marginBottom:24}}><a className="btn" href={liveUrl} target="_blank" rel="noopener noreferrer">Launch {n} (apliora.agenticdatalabs.in) &rarr;</a></p>}
      <div className="cols"><div><h3>{c.label}</h3><ul className="plain">{list.map(x=><li key={x}>{x}</li>)}</ul></div>
        <div><h3>Tech</h3><div className="chips">{tech.map(x=><span className="chip" key={x}>{x}</span>)}</div></div></div>
      <h3 style={{marginTop:44}}>{section==="courses"?"Join the waitlist":"Request a quote or demo"}</h3>
      <Form topic={n} button="Send request"/>
    </div></section>
  );
}
