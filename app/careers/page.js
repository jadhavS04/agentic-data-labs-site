<<<<<<< HEAD

=======
import {JOBS} from "../../lib/content";
import {EMAIL} from "../../lib/data";
export const metadata={title:"Careers",alternates:{canonical:"/careers/"}};
export default function Careers(){return (
<section><div className="wrap"><h2>Careers</h2>
<p className="lead">We are building a team that works on AI agents and data systems.</p>
{JOBS.length?<div className="rows">{JOBS.map(([t,l,d])=><div className="row" key={t}><h3>{t}</h3><p>{d}</p><p>{l}</p></div>)}</div>
:<div className="empty">No open roles right now. To introduce yourself or ask about internships and collaborations, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</div>}
</div></section>);}
>>>>>>> main
