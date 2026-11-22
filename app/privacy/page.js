import Legal,{H} from "../../components/Legal";
import {EMAIL} from "../../lib/data";
export const metadata={title:"Privacy Policy",alternates:{canonical:"/privacy/"}};
export default function Page(){return (
<Legal title="Privacy Policy">
<H>Who we are</H><p>Agentic Data Labs ("we") runs agenticdatalabs.in. You can reach us at {EMAIL}.</p>
<H>What we collect</H><p>Only what you send us: your name, email address and message through our forms, and the email you send us directly. We also see basic, anonymous visit statistics (pages viewed, country, device type) with no personal profile.</p>
<H>How we use it</H><p>To reply to you, provide quotes or demos, send updates you asked for (such as the newsletter or course waitlist), and keep the site secure. We do not sell your data.</p>
<H>Who processes it</H><p>Our website is hosted and protected by Cloudflare. Form messages are handled by Formspree. Email to our address is forwarded by ImprovMX. These providers process data on our behalf under their own terms.</p>
<H>How long we keep it</H><p>We keep messages only as long as needed to deal with your request or relationship with us, then delete them.</p>
<H>Your rights</H><p>You can ask to see, correct or delete your data, or to unsubscribe, by writing to {EMAIL}. We handle requests under applicable law, including India's Digital Personal Data Protection Act, 2023.</p>
<H>Children</H><p>Our services are not aimed at children, and we do not knowingly collect their data.</p>
<H>Changes</H><p>We may update this policy and will change the date above when we do.</p>
</Legal>);}
