import Link from "next/link";
import {notFound} from "next/navigation";
import {SECTIONS,slug} from "../../lib/data";
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(SECTIONS).map(section=>({section}));
export async function generateMetadata({params}){const {section}=await params;return {title:SECTIONS[section]?.title,alternates:{canonical:`/${section}/`}}}
export default async function Page({params}){
  const {section}=await params;const c=SECTIONS[section];if(!c)notFound();
  return (
    <section><div className="wrap"><h2>{c.title}</h2><p className="lead">{c.lead}</p>
      <div className="rows">{c.items.map(([n,s,,t])=><div className="row" key={n}><h3><Link href={`/${section}/${slug(n)}/`}>{n}</Link></h3><p>{s}</p><div className="chips">{t.map(x=><span className="chip" key={x}>{x}</span>)}</div></div>)}</div>
    </div></section>
  );
}
