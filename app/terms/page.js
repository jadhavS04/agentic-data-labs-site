import Legal,{H} from "../../components/Legal";
import {EMAIL} from "../../lib/data";
export const metadata={title:"Terms of Service",alternates:{canonical:"/terms/"}};
export default function Page(){return (
<Legal title="Terms of Service">
<H>Using this site</H><p>You may use this site for lawful purposes. Do not try to break, overload or misuse it, or submit content that is unlawful or harmful.</p>
<H>Our services</H><p>Custom projects, products and support are governed by a separate written agreement or quote. Nothing on this site is a binding offer until we confirm it in writing.</p>
<H>Courses</H><p>Course content is for your personal learning. Please do not copy, resell or redistribute it without our permission.</p>
<H>Intellectual property</H><p>The site design, text and code are ours or used with permission. Product and technology names belong to their owners.</p>
<H>Third-party links</H><p>We link to other sites such as social networks and Slack. We do not control them and are not responsible for their content.</p>
<H>Disclaimer and liability</H><p>The site and its demos are provided as they are. To the extent the law allows, we are not liable for losses arising from using the site. Examples and simulated runs are for illustration.</p>
<H>Governing law</H><p>These terms are governed by the laws of India.</p>
<H>Contact</H><p>Questions about these terms: {EMAIL}.</p>
</Legal>);}
