import Link from "next/link";
export const metadata={title:"About",description:"Agentic Data Labs researches and develops applied AI products and intelligent systems.",alternates:{canonical:"/about/"}};
export default function About(){return (
<section><div className="wrap"><p className="eyebrow">The company</p><h2>About Agentic Data Labs</h2>
<p className="lead">We are an AI technology company exploring and building practical intelligent systems, specialist agents and data-driven products.</p>
<div className="cols">
<div><h3>What we build</h3><p className="lead">Agentic AI, multi-agent workflows, voice AI, NLP, computer vision, data engineering and analytics — as focused products and custom solutions.</p></div>
<div><h3>How we work</h3><p className="lead">We start with a real task, build a focused solution and improve it through testing. Sensitive actions should retain clear human approval and oversight.</p></div>
<div><h3>Our product approach</h3><p className="lead">We develop specialist tools that make complex technology easier to use — including FreeEmployee (your specialist AI workforce) and Apliora AI (your AI career application workspace).</p></div>
</div>
<p style={{marginTop:36}}><Link className="btn" href="/products/freeemployee/">Explore FreeEmployee</Link> <a className="btn btn-ghost" href="https://apliora.agenticdatalabs.in" target="_blank" rel="noopener noreferrer">Launch Apliora AI &rarr;</a> <Link className="btn btn-ghost" href="/contact/">Talk to us</Link></p>
</div></section>);}
