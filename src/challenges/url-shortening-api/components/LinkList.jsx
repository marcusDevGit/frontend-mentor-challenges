import { LinkItem } from "./LinkItem";
import "./LinkList.css";

export function LinkList({ links, onCopy }) {
  if (links.length === 0) return null;

  return (
    <section className="usa-link-list">
      <div className="usa-container">
        <div className="usa-link-list__items">
          {links.map((link, index) => (
            <LinkItem
              key={`${link.original}-${index}`}
              original={link.original}
              shortened={link.shortened}
              copied={link.copied}
              onCopy={() => onCopy(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}