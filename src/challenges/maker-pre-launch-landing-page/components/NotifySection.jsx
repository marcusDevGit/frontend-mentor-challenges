import { useState } from "react";
import footerSquiggle from "../assets/bg-footer-squiggle.svg";
import "./NotifySection.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NotifySection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setEmail(e.target.value);
    if (error) setError("");
    if (submitted) setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError("Oops! Please add your email");
      setSubmitted(false);
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setError("Oops! That doesn’t look like an email address");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer className="mpl-notify">
      <img
        src={footerSquiggle}
        alt=""
        aria-hidden="true"
        className="mpl-notify__squiggle"
      />
      <div className="mpl-container mpl-notify__inner">
        <h2 className="mpl-notify__title">Get notified when we launch</h2>

        <form className="mpl-notify__form" onSubmit={handleSubmit} noValidate>
          <div className="mpl-notify__input-group">
            <input
              id="mpl-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              value={email}
              onChange={handleChange}
              className={`mpl-notify__input ${error ? "has-error" : ""}`}
              aria-label="Email address"
              aria-invalid={Boolean(error)}
              aria-describedby={
                error
                  ? "mpl-email-error"
                  : submitted
                    ? "mpl-email-success"
                    : undefined
              }
            />
            {error && (
              <p id="mpl-email-error" className="mpl-notify__error">
                {error}
              </p>
            )}
            {submitted && (
              <p id="mpl-email-success" className="mpl-notify__success">
                Thanks! We’ll notify you when we launch.
              </p>
            )}
          </div>

          <button type="submit" className="mpl-notify__btn">
            Get notified
          </button>
        </form>
      </div>
    </footer>
  );
}
