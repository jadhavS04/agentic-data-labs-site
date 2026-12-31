import Link from "next/link";
import { GITHUB_PROFILE } from "../lib/data";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section>
      <div className="wrap">
        <p className="eyebrow">404 — Not found</p>
        <h2>That page couldn&apos;t be found.</h2>
        <p className="lead" style={{ marginTop: 18 }}>
          The URL may have moved during the portfolio sandbox cleanup. Explore the live systems and GitHub repositories below.
        </p>
        <div className="hero-actions" style={{ marginTop: 28 }}>
          <Link className="btn" href="/">Back to Home <span>↗</span></Link>
          <Link className="btn btn-ghost" href="/products/">Portfolio Projects</Link>
          <Link className="btn btn-ghost" href="/solutions/">Engineering Stack</Link>
          <a className="btn btn-ghost" href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
    </section>
  );
}
