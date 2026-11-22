import Form from "../../components/Form";
import {EMAIL} from "../../lib/data";
export const metadata={title:"Contact",alternates:{canonical:"/contact/"}};
export default function Contact(){
  return (<section><div className="wrap"><h2>Contact and booking</h2><p className="lead">Tell us what you want to automate. We reply within two working days, or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p><Form/></div></section>);
}
