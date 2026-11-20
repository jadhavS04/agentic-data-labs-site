import Link from "next/link";
import AgentNetwork from "../components/AgentNetwork";
import Playground from "../components/Playground";
import Form from "../components/Form";
import {Reveal,Spot,Words} from "../components/ui";
import {SOL,PROD,COURSES,TECH,TEAM,SLACK,slug} from "../lib/data";
const ok=u=>u.startsWith("https://");
const Cards=({base,items})=>(
  <div className="grid">{items.map(([n,s],i)=>(
    <Reveal key={n} delay={(i%3)*.08}><Spot><Link href={`/${base}/${slug(n)}/`} className="card"><span className="idx">{String(i+1).padStart(2,"0")}</span><h3>{n}</h3><p>{s}</p><span className="go">Explore &rarr;</span></Link></Spot></Reveal>))}</div>);
export default function Home(){
  return (<>
    <section className="hero">
      <AgentNetwork/>
      <div className="wrap hero-in">
        <p className="eyebrow">Agentic Data Labs</p>
        <h1>Intelligence that runs your <Words list={["data","support calls","pipelines","workflows"]}/></h1>
        <p className="sub">We build teams of AI agents, voice agents and data platforms, and teach the skills behind them.</p>
        <div className="cta"><Link className="btn" href="/contact/">Book a demo</Link><Link className="btn alt" href="/solutions/">Explore solutions</Link></div>
        <p className="hint">Move your cursor through the agent network.</p>
      </div>
    </section>
    <div className="marq" aria-label="Technologies we use"><div className="track">{[...TECH,...TECH].map((t,i)=><span key={i}>{t}</span>)}</div></div>
    <section><div className="wrap"><Reveal><h2>What we build</h2><p className="lead">Nine capabilities, each as a custom project or a ready product.</p></Reveal><Cards base="solutions" items={SOL}/></div></section>
    <section><div className="wrap"><Reveal><h2>Watch agents work together</h2><p className="lead">Pick a task and see how a team of specialist agents splits it up.</p></Reveal><Reveal><Playground/></Reveal></div></section>
    <section><div className="wrap"><Reveal><h2>Products</h2></Reveal><Cards base="products" items={PROD}/></div></section>
    <section><div className="wrap"><Reveal><h2>Learn with an AI tutor</h2></Reveal><Cards base="courses" items={COURSES}/></div></section>
    <section id="team"><div className="wrap"><Reveal><h2>The developers</h2></Reveal>
      <div className="people">{TEAM.map(([n,r,l],i)=><Reveal key={i} delay={i*.08}><div className="person"><div className="av" aria-hidden="true">{n[0]}</div><h3>{n}</h3><p>{r}</p>{ok(l)&&<a href={l} rel="noopener">LinkedIn</a>}</div></Reveal>)}</div></div></section>
    <section id="community"><div className="wrap"><Reveal><h2>Join the community</h2><p className="lead">Slack for questions and projects, plus a newsletter for new courses.</p><p style={{marginTop:20}}><a className="btn" href={SLACK} rel="noopener">Join Slack</a></p><Form topic="newsletter" button="Subscribe" simple/></Reveal></div></section>
  </>);
}
