import {SECTIONS,slug} from "../lib/data";
export const dynamic="force-static";
export default function sitemap(){
  const u=p=>({url:"https://agenticdatalabs.in"+p});
  return [u("/"),u("/contact/"),...Object.entries(SECTIONS).flatMap(([s,c])=>[u(`/${s}/`),...c.items.map(i=>u(`/${s}/${slug(i[0])}/`))])];
}
