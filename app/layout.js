import Link from "next/link";
import "./globals.css";
import {SOCIAL} from "../lib/data";

export const metadata={
  metadataBase:new URL("https://agenticdatalabs.in"),
  title:{default:"Agentic Data Labs | Applied AI & Intelligent Products",template:"%s | Agentic Data Labs"},
  description:"Agentic Data Labs is an AI technology company developing specialist AI agents, computer vision systems, intelligent automation and data-driven products.",
  alternates:{canonical:"/"}
};

export default function Layout({children}){
  return <html lang="en">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"/>
    </head>
    <body>
      <header className="site-header"><div className="nav-wrap">
        <Link className="brand" href="/" aria-label="Agentic Data Labs home"><span className="brand-mark">A<span>.</span></span><span>AGENTIC<span className="brand-light">DATA LABS</span></span></Link>
        <nav aria-label="Main navigation"><Link href="/solutions/">Capabilities</Link><Link href="/products/">Products</Link><Link className="nav-featured" href="/products/freeemployee/">FreeEmployee <span>↗</span></Link><Link href="/blog/">Insights</Link><Link href="/about/">About</Link></nav>
        <Link className="nav-cta" href="/contact/">Let's talk <span>↗</span></Link>
      </div></header>
      <main>{children}</main>
      <footer className="site-footer"><div className="wrap">
        <div className="footer-main"><div><Link className="brand footer-brand" href="/"><span className="brand-mark">A<span>.</span></span><span>AGENTIC<span className="brand-light">DATA LABS</span></span></Link><p>Applied intelligence. Engineered for impact.</p><p className="footer-product">Building <Link href="/products/freeemployee/">FreeEmployee</Link> &amp; <a href="https://apliora.agenticdatalabs.in" target="_blank" rel="noopener noreferrer">Apliora</a>.</p></div><div className="footer-links"><Link href="/solutions/">Capabilities</Link><Link href="/products/">Products</Link><Link href="/products/freeemployee/">FreeEmployee</Link><Link href="/products/apliora/">Apliora</Link><Link href="/courses/">Courses</Link><Link href="/pricing/">Pricing</Link><Link href="/blog/">Insights</Link><Link href="/about/">About</Link><Link href="/careers/">Careers</Link><Link href="/contact/">Contact</Link></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Agentic Data Labs. All rights reserved.</span><div>{SOCIAL.filter(([n,h])=>h && h!=="#").map(([n,h])=><a key={n} href={h} rel="noopener noreferrer">{n}</a>)}</div><div><Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link><Link href="/cookies/">Cookies</Link></div></div>
      </div></footer>
    </body>
  </html>;
}
