<<<<<<< HEAD

=======
import Link from "next/link";
export const metadata={title:"About",description:"Who we are and how Agentic Data Labs works.",alternates:{canonical:"/about/"}};
export default function About(){return (
<section><div className="wrap"><h2>About Agentic Data Labs</h2>
<p className="lead">We build teams of AI agents, voice agents and data platforms, and we teach the skills behind them.</p>
<div className="cols">
<div><h3>What we do</h3><p className="lead">Agentic AI, chatbots, voice AI, NLP, computer vision, data engineering and analysis, as custom projects or ready products.</p></div>
<div><h3>How we work</h3><p className="lead">We start with your task, build a small working version, and grow it. Agents that change data or contact customers always keep a human approval step.</p></div>
<div><h3>Why we teach</h3><p className="lead">Our courses use the same tools we build with, taught by AI tutor agents, so learners get practical skills.</p></div>
</div>
<p style={{marginTop:36}}><Link className="btn" href="/#team">Meet the developers</Link> <Link className="btn alt" href="/contact/">Talk to us</Link></p>
</div></section>);}
>>>>>>> main
