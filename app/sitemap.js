import {SECTIONS,slug} from "../lib/data";
import {BLOG} from "../lib/content";
export const dynamic="force-static";
export default function sitemap(){
  const u=p=>({url:"https://agenticdatalabs.in"+p});
  const pages=["/","/contact/","/about/","/courses/","/pricing/","/careers/","/blog/","/privacy/","/terms/","/cookies/"].map(u);
  return [...pages,...BLOG.map(b=>u(`/blog/${b[0]}/`)),...Object.entries(SECTIONS).flatMap(([s,c])=>[u(`/${s}/`),...c.items.map(i=>u(`/${s}/${slug(i[0])}/`))])];
}
