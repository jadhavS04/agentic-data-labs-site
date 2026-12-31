import Legal,{H} from "../../components/Legal";
import {BUILDER,EMAIL,LAB_LABEL} from "../../lib/data";
export const metadata={title:"Privacy Policy",alternates:{canonical:"/privacy/"}};
export default function Page(){return (
<Legal title="Privacy Policy">
<H>Who operates this site</H><p>{BUILDER} maintains `agenticdatalabs.in` as an {LAB_LABEL}. Contact: {EMAIL}.</p>
<H>What is collected</H><p>Only details you voluntarily submit via the contact form (name, email, message) or direct email, plus basic anonymous infrastructure logs from Cloudflare.</p>
<H>How it is used</H><p>Solely to respond to engineering inquiries, technical feedback, or direct messages. Data is never sold.</p>
<H>Processors</H><p>This site is hosted on Cloudflare Workers. Contact form submissions are delivered through Formspree under their respective privacy policies.</p>
<H>Your rights</H><p>You may request access, correction, or deletion of any message you sent by writing to {EMAIL} (under India&apos;s Digital Personal Data Protection Act, 2023).</p>
<H>Changes</H><p>Updates to this policy will change the date shown above.</p>
</Legal>);}
