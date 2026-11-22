<<<<<<< HEAD

=======
import Link from "next/link";
import {notFound} from "next/navigation";
import {BLOG} from "../../../lib/content";
export const dynamicParams=false;
export const generateStaticParams=()=>BLOG.map(b=>({slug:b[0]}));
const get=async p=>{const {slug}=await p;const b=BLOG.find(x=>x[0]===slug);if(!b)notFound();return b;};
export async function generateMetadata({params}){const b=await get(params);return {title:b[1],description:b[3],alternates:{canonical:`/blog/${b[0]}/`}}}
export default async function Post({params}){
  const [s,t,d,,body]=await get(params);
  return (<section><div className="wrap"><div className="crumb"><Link href="/blog/">Blog</Link> / {d}</div>
  <h2>{t}</h2><div className="prose">{body.map((p,i)=><p key={i}>{p}</p>)}</div>
  <p style={{marginTop:32}}><Link className="btn alt" href="/contact/">Talk to us about your project</Link></p></div></section>);
}
>>>>>>> main
