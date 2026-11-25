import Link from "next/link";
import AgentNetwork from "../components/AgentNetwork";
import Playground from "../components/Playground";
import {Reveal,Spot,Words} from "../components/ui";
import {SOL,PROD,TECH,slug} from "../lib/data";

const Cards=({base,items})=>(
  <div className="service-grid">{items.map(([name,summary],i)=>(
    <Reveal key={name} delay={(i%3)*.08}>
      <Spot><Link href={`/${base}/${slug(name)}/`} className="service-card">
        <span className="card-index">0{i+1}</span><span className="card-orbit" aria-hidden="true">↗</span>
        <h3>{name}</h3><p>{summary}</p><span className="card-link">Explore capability <span>↗</span></span>
      </Link></Spot>
    </Reveal>
  ))}</div>
);

export default function Home(){
  return <>
    <section className="hero">
      <AgentNetwork/>
      <div className="hero-glow" aria-hidden="true"><div className="orb orb-one"/><div className="orb orb-two"/><div className="orb-core"/></div>
      <div className="wrap hero-content">
        <p className="eyebrow"><span className="status-dot"/> Applied AI · Intelligent systems · Data</p>
        <h1>We turn complex work into <span className="gradient-word"><Words list={["intelligent systems","autonomous workflows","real-world impact"]}/></span></h1>
        <p className="hero-copy">Agentic Data Labs designs and builds AI-powered products, automation systems and data platforms that help ambitious teams move forward.</p>
        <div className="hero-actions"><Link className="btn" href="/contact/">Discuss a project <span>↗</span></Link><Link className="btn btn-ghost" href="/solutions/">Explore capabilities</Link></div>
        <div className="hero-proof"><span>01 / Strategy to deployment</span><span>02 / Built for real operations</span></div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></div>
    </section>

    <div className="ticker"><div className="ticker-track">{[...TECH,...TECH].map((t,i)=><span key={i}>{t}<i>✳</i></span>)}</div></div>

    <section className="intro-section"><div className="wrap intro-layout">
      <Reveal><p className="eyebrow">01 — What we do</p><h2>Intelligence engineered for the <em>real world.</em></h2></Reveal>
      <Reveal><p className="intro-copy">From the first proof of concept to production-grade platforms, we combine applied AI, data engineering and thoughtful product design to solve meaningful business problems.</p><Link className="text-link" href="/about/">Meet Agentic Data Labs <span>↗</span></Link></Reveal>
    </div></section>

    <section className="capabilities"><div className="wrap">
      <Reveal><div className="section-heading"><div><p className="eyebrow">02 — Capabilities</p><h2>Technology with a <em>clear purpose.</em></h2></div><p>Specialist expertise. Connected thinking. Outcomes that matter.</p></div></Reveal>
      <Cards base="solutions" items={SOL}/>
    </div></section>

    <section className="experience"><div className="wrap">
      <Reveal><div className="section-heading"><div><p className="eyebrow">03 — How it works</p><h2>See intelligence <em>in motion.</em></h2></div><p>Explore how coordinated AI agents reason through a task, collaborate and deliver a result.</p></div></Reveal>
      <Reveal><div className="playground-shell"><div className="playground-top"><span><i className="status-dot"/> LIVE SYSTEM PREVIEW</span><span>AGENT ORCHESTRATION / 01</span></div><Playground/></div></Reveal>
    </div></section>

    <section className="products"><div className="wrap">
      <Reveal><div className="section-heading"><div><p className="eyebrow">04 — Products</p><h2>Purpose-built tools. <em>Practical impact.</em></h2></div><p>Focused AI products designed to remove friction from everyday business operations.</p></div></Reveal>
      <Cards base="products" items={PROD}/>
    </div></section>

    <section className="cta-section"><div className="wrap cta-panel">
      <div className="cta-decoration" aria-hidden="true"><div/><div/><div/></div>
      <Reveal><p className="eyebrow">05 — Start a conversation</p><h2>Have a challenge worth <em>solving?</em></h2><p>Let's explore what intelligent systems could make possible for your organisation.</p><Link className="btn" href="/contact/">Talk to our team <span>↗</span></Link></Reveal>
    </div></section>
  </>;
}
