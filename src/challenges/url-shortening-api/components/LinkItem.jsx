import { isSafeHttpUrl } from "../utils/storage";
import "./LinkItem.css";

export function LinkItem({ original, shortened, copied, onCopy }) {
  const safeHref = isSafeHttpUrl(shortened) ? shortened : undefined;

  return (
    <div className="usa-link-item">
      <span className="usa-link-item__original">{original}</span>

      <div className="usa-link-item__right">
        <a
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="usa-link-item__shortened"
        >
          {shortened}
        </a>

        <button
          className={`usa-btn usa-link-item__copy-btn ${copied ? "is-copied" : ""}`}
          onClick={onCopy}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}