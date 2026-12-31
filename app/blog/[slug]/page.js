import Link from "next/link";
import {notFound} from "next/navigation";
import {BLOG} from "../../../lib/content";
import {GITHUB_PROFILE} from "../../../lib/data";
export const generateStaticParams=()=>BLOG.map(b=>({slug:b[0]}));
const get=async p=>{const {slug}=await p;const b=BLOG.find(x=>x[0]===slug);if(!b)notFound();return b;};
export async function generateMetadata({params}){const b=await get(params);return {title:b[1],description:b[3],alternates:{canonical:`/blog/${b[0]}/`}}}
export default async function Post({params}){
  const [s,t,d,,body]=await get(params);
  return (<section><div className="wrap"><div className="crumb"><Link href="/blog/">Notes</Link> / {d}</div>
  <h2>{t}</h2><div className="prose">{body.map((p,i)=><p key={i}>{p}</p>)}</div>
  <div className="hero-actions" style={{marginTop:32}}><a className="btn" href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">Explore GitHub Repositories ↗</a><Link className="btn btn-ghost" href="/products/apliora-ai/">Inspect Apliora AI</Link></div></div></section>);
}
