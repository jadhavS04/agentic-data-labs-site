import Form from "../../components/Form";
import { BUILDER, EMAIL, GITHUB_PROFILE, LAB_LABEL } from "../../lib/data";

export const metadata = { title: "Contact", alternates: { canonical: "/contact/" } };

export default function Contact() {
  return (
    <section>
      <div className="wrap">
        <p className="eyebrow">{LAB_LABEL}</p>
        <h2>Direct Contact</h2>
        <p className="lead">
          Maintained by {BUILDER}. Open to AI, Python/FastAPI, and Data Engineering opportunities or technical feedback.
          Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or inspect repositories on{" "}
          <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>.
        </p>
        <Form button="Send message" />
      </div>
    </section>
  );
}
