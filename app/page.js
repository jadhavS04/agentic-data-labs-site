import Link from "next/link";
import AgentNetwork from "../components/AgentNetwork";
import Playground from "../components/Playground";
import {Reveal,Spot,Words} from "../components/ui";
import {SOL,PROD,PRODUCT_URLS,TECH,slug} from "../lib/data";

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
        <h1>Building intelligent systems. <span className="gradient-word"><Words list={["Creating useful AI products","Engineering real-world impact","Turning ideas into intelligent tools"]}/></span></h1>
        <p className="hero-copy">Agentic Data Labs is an AI technology company developing specialist agents, computer vision systems and data-driven products that solve practical problems.</p>
        <div className="hero-actions"><Link className="btn" href="/products/freeemployee/">Explore FreeEmployee <span>↗</span></Link><a className="btn btn-ghost" href={PRODUCT_URLS["Apliora AI"]} target="_blank" rel="noopener noreferrer">Try Apliora AI <span>↗</span></a><Link className="btn btn-ghost" href="/solutions/">Explore capabilities</Link></div>
        <div className="hero-proof"><span>01 / Research to product</span><span>02 / Built for practical use</span></div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></div>
    </section>

    <div className="ticker"><div className="ticker-track">{[...TECH,...TECH].map((t,i)=><span key={i}>{t}<i>✳</i></span>)}</div></div>

    <section className="intro-section"><div className="wrap intro-layout">
      <Reveal><p className="eyebrow">01 — The company</p><h2>Applied intelligence for the <em>real world.</em></h2></Reveal>
      <Reveal><p className="intro-copy">We explore, engineer and launch AI-powered products and data systems. Our work spans agentic AI, multi-agent workflows, computer vision, voice interfaces and modern data platforms.</p><Link className="text-link" href="/about/">Meet Agentic Data Labs <span>↗</span></Link></Reveal>
    </div></section>

    <section className="capabilities"><div className="wrap">
      <Reveal><div className="section-heading"><div><p className="eyebrow">02 — Capabilities</p><h2>Technology with a <em>clear purpose.</em></h2></div><p>Specialist expertise. Connected thinking. Outcomes that matter.</p></div></Reveal>
      <Cards base="solutions" items={SOL}/>
    </div></section>

    <section className="flagship-section"><div className="wrap flagship-panel">
      <div className="flagship-copy">
        <p className="eyebrow"><span className="status-dot"/> 03 — Flagship product</p>
        <p className="flagship-kicker">INTRODUCING</p>
        <h2>Meet <span>FreeEmployee.</span></h2>
        <p className="flagship-lead">Your specialist AI workforce. Assign meaningful digital work to focused AI employees and receive clear, reviewable deliverables.</p>
        <div className="flagship-points"><span>01 / Specialist AI employees</span><span>02 / Task-focused workflows</span><span>03 / Built for individuals in India</span></div>
        <Link className="btn" href="/products/freeemployee/">Discover FreeEmployee <span>↗</span></Link>
      </div>
      <div className="flagship-visual" aria-hidden="true">
        <div className="flagship-ring ring-a"/><div className="flagship-ring ring-b"/>
        <div className="flagship-core"><span>FE</span><small>AI WORKFORCE</small></div>
        <div className="flagship-node node-one">DATA</div><div className="flagship-node node-two">VOICE</div><div className="flagship-node node-three">EMAIL</div>
      </div>
    </div></section>

    <section className="experience"><div className="wrap">
      <Reveal><div className="section-heading"><div><p className="eyebrow">04 — How it works</p><h2>See intelligence <em>in motion.</em></h2></div><p>Explore how coordinated AI agents reason through a task, collaborate and deliver a result.</p></div></Reveal>
      <Reveal><div className="playground-shell"><div className="playground-top"><span><i className="status-dot"/> LIVE SYSTEM PREVIEW</span><span>AGENT ORCHESTRATION / 01</span></div><Playground/></div></Reveal>
    </div></section>

    <section className="products"><div className="wrap">
      <Reveal><div className="section-heading"><div><p className="eyebrow">05 — Product ecosystem</p><h2>Purpose-built tools. <em>Practical impact.</em></h2></div><p>Explore products developed by Agentic Data Labs, including <a className="text-link" href={PRODUCT_URLS["Apliora AI"]} target="_blank" rel="noopener noreferrer">Apliora AI (apliora.agenticdatalabs.in) <span>↗</span></a>.</p></div></Reveal>
      <Cards base="products" items={PROD}/>
    </div></section>

    <section className="cta-section"><div className="wrap cta-panel">
      <div className="cta-decoration" aria-hidden="true"><div/><div/><div/></div>
      <Reveal><p className="eyebrow">06 — Start a conversation</p><h2>Have a challenge worth <em>solving?</em></h2><p>Let's explore what intelligent systems could make possible for your organisation.</p><Link className="btn" href="/contact/">Talk to our team <span>↗</span></Link></Reveal>
    </div></section>
  </>;
}
