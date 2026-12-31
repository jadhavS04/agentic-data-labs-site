import Link from "next/link";
import "./globals.css";
import { BUILDER, GITHUB_PROFILE, LAB_LABEL, PRODUCT_REPOS, SOCIAL } from "../lib/data";

export const metadata = {
  metadataBase: new URL("https://agenticdatalabs.in"),
  title: { default: "Agentic Data Labs | Independent Applied AI Engineering Lab", template: "%s | Agentic Data Labs" },
  description: "Independent Applied AI Engineering Lab & Portfolio Sandbox by Shubham Jadhav — live AI applications, backend architectures, and GitHub source code.",
  alternates: { canonical: "/" },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const labJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: BUILDER,
  url: "https://agenticdatalabs.in",
  sameAs: [GITHUB_PROFILE],
  description: LAB_LABEL,
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(labJsonLd) }} />
      </head>
      <body>
        <header className="site-header">
          <div className="nav-wrap">
            <Link className="brand" href="/" aria-label="Agentic Data Labs home">
              <span className="brand-mark">A<span>.</span></span>
              <span>AGENTIC<span className="brand-light">DATA LABS</span></span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/solutions/">Architecture</Link>
              <Link href="/products/">Projects</Link>
              <a className="nav-featured" href="https://apliora.agenticdatalabs.in" target="_blank" rel="noopener noreferrer">
                Apliora AI <span>↗</span>
              </a>
              <Link href="/blog/">Notes</Link>
              <Link href="/about/">About</Link>
            </nav>
            <a className="nav-cta" href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">
              GitHub <span>↗</span>
            </a>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <div className="footer-main">
              <div>
                <Link className="brand footer-brand" href="/">
                  <span className="brand-mark">A<span>.</span></span>
                  <span>AGENTIC<span className="brand-light">DATA LABS</span></span>
                </Link>
                <p>{LAB_LABEL} by {BUILDER}.</p>
                <p className="footer-product">
                  Live flagship project:{" "}
                  <a href="https://apliora.agenticdatalabs.in" target="_blank" rel="noopener noreferrer">
                    Apliora AI
                  </a>{" "}
                  ·{" "}
                  <a href={PRODUCT_REPOS["Apliora AI"]} target="_blank" rel="noopener noreferrer">
                    Source on GitHub ↗
                  </a>
                </p>
              </div>
              <div className="footer-links">
                <Link href="/solutions/">Architecture</Link>
                <Link href="/products/">Projects</Link>
                <Link href="/products/apliora-ai/">Apliora AI</Link>
                <Link href="/blog/">Notes</Link>
                <Link href="/about/">About</Link>
                <Link href="/contact/">Contact</Link>
                <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} {BUILDER} · {LAB_LABEL}</span>
              <div>
                {SOCIAL.map(([n, h]) => (
                  <a key={n} href={h} target="_blank" rel="noopener noreferrer">{n}</a>
                ))}
              </div>
              <div>
                <Link href="/privacy/">Privacy</Link>
                <Link href="/terms/">Terms</Link>
                <Link href="/cookies/">Cookies</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
