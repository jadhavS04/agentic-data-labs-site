import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section>
      <div className="wrap">
        <p className="eyebrow">404 — Not found</p>
        <h2>We couldn't find that page.</h2>
        <p className="lead" style={{ marginTop: 18 }}>
          The page you requested may have moved or is no longer available. Explore our live products and capabilities below.
        </p>
        <div className="hero-actions" style={{ marginTop: 28 }}>
          <Link className="btn" href="/">Back to Home <span>↗</span></Link>
          <Link className="btn btn-ghost" href="/products/">View Products</Link>
          <Link className="btn btn-ghost" href="/solutions/">Explore Capabilities</Link>
          <Link className="btn btn-ghost" href="/contact/">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
