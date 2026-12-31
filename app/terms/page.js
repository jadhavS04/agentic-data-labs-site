import Legal,{H} from "../../components/Legal";
import {BUILDER,EMAIL,LAB_LABEL} from "../../lib/data";
export const metadata={title:"Terms of Service",alternates:{canonical:"/terms/"}};
export default function Page(){return (
<Legal title="Terms of Service">
<H>Using this site</H><p>You may use this site for lawful browsing, portfolio evaluation, and interacting with the public engineering sandboxes. Do not attempt to overload or misuse the site or API.</p>
<H>Portfolio sandbox nature</H><p>{BUILDER} operates Agentic Data Labs as an {LAB_LABEL}. Live prototypes and demos are provided as technical engineering showcases.</p>
<H>Intellectual property</H><p>The site design, original copy, and code repositories belong to {BUILDER} unless otherwise licensed on GitHub. Product and technology names belong to their respective owners.</p>
<H>Third-party links</H><p>This site links to external services such as GitHub and Apliora AI (`apliora.agenticdatalabs.in`). Those destinations operate under their own terms and privacy policies.</p>
<H>Disclaimer</H><p>This site and its interactive sandboxes are provided &ldquo;as is&rdquo; without warranty of uninterrupted availability.</p>
<H>Governing law</H><p>These terms are governed by the laws of India.</p>
<H>Contact</H><p>Questions: {EMAIL}.</p>
</Legal>);}
