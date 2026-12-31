import Link from "next/link";
import AgentNetwork from "../components/AgentNetwork";
import Playground from "../components/Playground";
import { Reveal, Spot, Words } from "../components/ui";
import { GITHUB_PROFILE, LAB_LABEL, PROD, PRODUCT_REPOS, PRODUCT_URLS, SOL, TECH, slug } from "../lib/data";

const Cards = ({ base, items, cta = "Inspect module" }) => (
  <div className="service-grid">
    {items.map(([name, summary], i) => (
      <Reveal key={name} delay={(i % 3) * 0.08}>
        <Spot>
          <Link href={`/${base}/${slug(name)}/`} className="service-card">
            <span className="card-index">0{i + 1}</span>
            <span className="card-orbit" aria-hidden="true">↗</span>
            <h3>{name}</h3>
            <p>{summary}</p>
            <span className="card-link">
              {cta} <span>↗</span>
            </span>
          </Link>
        </Spot>
      </Reveal>
    ))}
  </div>
);

export default function Home() {
  return (
    <>
      <section className="hero">
        <AgentNetwork />
        <div className="hero-glow" aria-hidden="true">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="orb-core" />
        </div>
        <div className="wrap hero-content">
          <p className="eyebrow">
            <span className="status-dot" /> {LAB_LABEL}
          </p>
          <h1>
            Applied AI engineering.{" "}
            <span className="gradient-word">
              <Words list={["Built & shipped solo", "Live interactive sandboxes", "Open source on GitHub"]} />
            </span>
          </h1>
          <p className="hero-copy">
            Agentic Data Labs is Shubham Jadhav&apos;s independent applied AI engineering lab and portfolio sandbox — showcasing
            live full-stack AI systems, FastAPI + PostgreSQL architectures, and open GitHub code.
          </p>
          <div className="hero-actions">
            <a className="btn" href={PRODUCT_URLS["Apliora AI"]} target="_blank" rel="noopener noreferrer">
              Launch Apliora AI <span>↗</span>
            </a>
            <a className="btn btn-ghost" href={PRODUCT_REPOS["Apliora AI"]} target="_blank" rel="noopener noreferrer">
              View GitHub Code <span>↗</span>
            </a>
            <a className="btn btn-ghost" href="#sandbox">
              Live Sandbox
            </a>
          </div>
          <div className="hero-proof">
            <span>01 / Independent AI Lab by Shubham Jadhav</span>
            <span>02 / Live Production Systems &amp; Source Code</span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
        </div>
      </section>

      <div className="ticker">
        <div className="ticker-track">
          {[...TECH, ...TECH].map((t, i) => (
            <span key={i}>
              {t}
              <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section className="intro-section">
        <div className="wrap intro-layout">
          <Reveal>
            <p className="eyebrow">01 — About the lab</p>
            <h2>
              An independent engineering lab &amp; <em>portfolio sandbox.</em>
            </h2>
          </Reveal>
          <Reveal>
            <p className="intro-copy">
              Built independently to research, architect, and ship practical AI tools end-to-end — from vision extraction
              and deterministic skill-gap scoring to PostgreSQL migrations, OAuth security, and automated pytest suites.
            </p>
            <Link className="text-link" href="/about/">
              About Shubham Jadhav &amp; this lab <span>↗</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="capabilities">
        <div className="wrap">
          <Reveal>
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 — Engineering Stack</p>
                <h2>
                  Core systems built with <em>real guardrails.</em>
                </h2>
              </div>
              <p>Hands-on engineering modules across AI pipelines, backend APIs, and cloud storage.</p>
            </div>
          </Reveal>
          <Cards base="solutions" items={SOL} cta="Inspect module" />
        </div>
      </section>

      <section className="flagship-section">
        <div className="wrap flagship-panel">
          <div className="flagship-copy">
            <p className="eyebrow">
              <span className="status-dot" /> 03 — Live Project
            </p>
            <p className="flagship-kicker">SHIPPED FULL-STACK SAAS</p>
            <h2>
              Meet <span>Apliora AI.</span>
            </h2>
            <p className="flagship-lead">
              An AI career application workspace running live on FastAPI, React, Gemini Vision, Neon PostgreSQL, Supabase
              private storage, and least-privilege Gmail OAuth (`gmail.send`).
            </p>
            <div className="flagship-points">
              <span>01 / Vision job extraction</span>
              <span>02 / PDF resume fit &amp; skill gaps</span>
              <span>03 / Human-approved Gmail send</span>
            </div>
            <div className="hero-actions">
              <a className="btn" href={PRODUCT_URLS["Apliora AI"]} target="_blank" rel="noopener noreferrer">
                Launch Live App <span>↗</span>
              </a>
              <a className="btn btn-ghost" href={PRODUCT_REPOS["Apliora AI"]} target="_blank" rel="noopener noreferrer">
                GitHub Source <span>↗</span>
              </a>
            </div>
          </div>
          <div className="flagship-visual" aria-hidden="true">
            <div className="flagship-ring ring-a" />
            <div className="flagship-ring ring-b" />
            <div className="flagship-core">
              <span>AA</span>
              <small>APLIORA AI</small>
            </div>
            <div className="flagship-node node-one">VISION</div>
            <div className="flagship-node node-two">RESUME</div>
            <div className="flagship-node node-three">GMAIL</div>
          </div>
        </div>
      </section>

      <section id="sandbox" className="experience">
        <div className="wrap">
          <Reveal>
            <div className="section-heading">
              <div>
                <p className="eyebrow">04 — Live Sandbox</p>
                <h2>
                  Test the live system &amp; <em>inspect the code.</em>
                </h2>
              </div>
              <p>Probe the deployed FastAPI backend, test the skill-gap matcher, or jump straight to GitHub.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="playground-shell">
              <div className="playground-top">
                <span>
                  <i className="status-dot" /> LIVE INTERACTIVE SANDBOX
                </span>
                <span>API + SKILL ENGINE + GITHUB</span>
              </div>
              <Playground />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="products">
        <div className="wrap">
          <Reveal>
            <div className="section-heading">
              <div>
                <p className="eyebrow">05 — Portfolio Projects</p>
                <h2>
                  Shipped builds &amp; <em>prototypes.</em>
                </h2>
              </div>
              <p>
                Explore{" "}
                <a className="text-link" href={PRODUCT_URLS["Apliora AI"]} target="_blank" rel="noopener noreferrer">
                  Apliora AI (apliora.agenticdatalabs.in) <span>↗</span>
                </a>{" "}
                and prototype agent workflows.
              </p>
            </div>
          </Reveal>
          <Cards base="products" items={PROD} cta="Inspect project" />
        </div>
      </section>

      <section className="cta-section">
        <div className="wrap cta-panel">
          <div className="cta-decoration" aria-hidden="true">
            <div />
            <div />
            <div />
          </div>
          <Reveal>
            <p className="eyebrow">06 — Connect &amp; Code</p>
            <h2>
              Open to AI, Python &amp; <em>Data roles.</em>
            </h2>
            <p>
              Inspect the live systems, review the source code and tests on GitHub, or reach out directly regarding engineering
              roles and technical collaboration.
            </p>
            <div className="hero-actions">
              <a className="btn" href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">
                Browse GitHub Repos <span>↗</span>
              </a>
              <Link className="btn btn-ghost" href="/contact/">
                Direct Contact <span>↗</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
