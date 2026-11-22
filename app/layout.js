import Link from "next/link";
import "./globals.css";
import {SOCIAL} from "../lib/data";
export const metadata={
  metadataBase:new URL("https://agenticdatalabs.in"),
  title:{default:"Agentic Data Labs | AI agents, data engineering and analytics",template:"%s | Agentic Data Labs"},
  description:"Agentic Data Labs builds AI agents, voice agents, chatbots, computer vision and data platforms, and teaches the skills behind them.",
  alternates:{canonical:"/"}
};
export default function Layout({children}){
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=IBM+Plex+Sans:wght@400;500&family=IBM+Plex+Mono:wght@400&display=swap"/>
      </head>
      <body>
        <header><div className="wrap">
          <Link className="logo" href="/">Agentic<b>Data</b>Labs</Link>
          <nav aria-label="Main"><Link href="/solutions/">Solutions</Link><Link href="/products/">Products</Link><Link href="/courses/">Courses</Link><Link href="/#team">Developers</Link><Link href="/#community">Community</Link><Link href="/blog/">Blog</Link><Link href="/about/">About</Link></nav>
          <Link className="btn sm" href="/contact/">Book a demo</Link>
        </div></header>
        <main>{children}</main>
        <footer><div className="wrap">
          <div className="fl">{SOCIAL.map(([n,h])=><a key={n} href={h} rel="noopener me">{n}</a>)}</div>
          <div className="fl"><Link href="/pricing/">Pricing</Link><Link href="/careers/">Careers</Link><Link href="/privacy/">Privacy Policy</Link><Link href="/terms/">Terms of Service</Link><Link href="/cookies/">Cookie Policy</Link></div>
          <small>&copy; {new Date().getFullYear()} Agentic Data Labs. All rights reserved.</small>
        </div></footer>
      </body>
    </html>
  );
}
