<<<<<<< HEAD

=======
import Link from "next/link";
import {BLOG} from "../../lib/content";
export const metadata={title:"Blog",description:"Articles and tutorials on AI agents and data.",alternates:{canonical:"/blog/"}};
export default function Blog(){return (
<section><div className="wrap"><h2>Blog and resources</h2><p className="lead">Articles, tutorials and updates.</p>
<div className="rows">{BLOG.map(([s,t,d,sum])=><div className="row" key={s}><h3><Link href={`/blog/${s}/`}>{t}</Link></h3><p>{sum}</p><p>{d}</p></div>)}</div>
</div></section>);}
>>>>>>> main
