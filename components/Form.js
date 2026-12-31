import { FORM } from "../lib/data";

export default function Form({ topic = "contact", button = "Send message", simple = false }) {
  return (
    <form action={FORM} method="POST" acceptCharset="UTF-8">
      <input type="hidden" name="topic" value={topic} />
      {!simple && (
        <label>
          Name
          <input name="name" required autoComplete="name" maxLength={100} />
        </label>
      )}
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" maxLength={150} />
      </label>
      {!simple && (
        <label>
          Message (role, technical feedback, or collaboration)
          <textarea name="message" required maxLength={2000} />
        </label>
      )}
      <input className="hp" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit">
        {button}
      </button>
    </form>
  );
}
