import Link from "next/link";
import { BUILDER, GITHUB_PROFILE, LAB_LABEL, PRODUCT_REPOS } from "../../lib/data";

export const metadata = {
  title: "About",
  description: `${LAB_LABEL} by ${BUILDER} — live applied AI systems, FastAPI backends, and open source projects.`,
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <section>
      <div className="wrap">
        <p className="eyebrow">{LAB_LABEL}</p>
        <h2>About {BUILDER} &amp; Agentic Data Labs</h2>
        <p className="lead">
          Agentic Data Labs is my independent applied AI engineering lab and portfolio sandbox — built to design, test,
          and deploy real AI applications from scratch rather than slide decks.
        </p>
        <div className="cols">
          <div>
            <h3>What I build</h3>
            <p className="lead">
              End-to-end systems spanning FastAPI, PostgreSQL, Gemini Vision extraction, PDF NLP matching, Gmail OAuth
              workflows, and Next.js/React interfaces.
            </p>
          </div>
          <div>
            <h3>Engineering approach</h3>
            <p className="lead">
              Focus on concrete failure modes: atomic credit protection, transaction locks, private per-user object
              storage, explicit human approval gates, and automated pytest regression suites.
            </p>
          </div>
          <div>
            <h3>Flagship live system</h3>
            <p className="lead">
              Apliora AI (apliora.agenticdatalabs.in) is running live on Neon PostgreSQL, Supabase private storage,
              Cloudflare Pages, and Render with Razorpay webhook reconciliation.
            </p>
          </div>
        </div>
        <div className="hero-actions" style={{ marginTop: 36 }}>
          <a className="btn" href="https://apliora.agenticdatalabs.in" target="_blank" rel="noopener noreferrer">
            Launch Apliora AI &rarr;
          </a>
          <a className="btn btn-ghost" href={PRODUCT_REPOS["Apliora AI"]} target="_blank" rel="noopener noreferrer">
            View Apliora GitHub &rarr;
          </a>
          <a className="btn btn-ghost" href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">
            GitHub Profile &rarr;
          </a>
          <Link className="btn btn-ghost" href="/contact/">
            Direct Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
