import {UPDATED} from "../lib/content";
export const H=({children})=><h3 style={{margin:"28px 0 8px"}}>{children}</h3>;
export default function Legal({title,children}){
  return <section><div className="wrap"><h2>{title}</h2><p className="lead">Last updated {UPDATED}. This is a general template, so have a lawyer review it before you rely on it.</p><div className="prose">{children}</div></div></section>;
}
