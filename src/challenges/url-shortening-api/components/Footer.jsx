import logo from "../assets/images/logo.svg";
import iconFacebook from "../assets/images/icon-facebook.svg";
import iconTwitter from "../assets/images/icon-twitter.svg";
import iconPinterest from "../assets/images/icon-pinterest.svg";
import iconInstagram from "../assets/images/icon-instagram.svg";
import "./Footer.css";

const NAV_GROUPS = [
  {
    title: "Features",
    links: ["Link Shortening", "Branded Links", "Analytics"],
  },
  {
    title: "Resources",
    links: ["Blog", "Developers", "Support"],
  },
  {
    title: "Company",
    links: ["About", "Our Team", "Careers", "Contact"],
  },
];

const SOCIAL_ICONS = [
  { src: iconFacebook, alt: "Facebook" },
  { src: iconTwitter, alt: "Twitter" },
  { src: iconPinterest, alt: "Pinterest" },
  { src: iconInstagram, alt: "Instagram" },
];

export function Footer() {
  function handlePlaceholderClick(e) {
    e.preventDefault();
  }

  return (
    <footer className="usa-footer">
      <div className="usa-container usa-footer__inner">
        <img src={logo} alt="Shortly" className="usa-footer__logo" />

        <nav className="usa-footer__nav">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="usa-footer__group">
              <h3 className="usa-footer__group-title">{group.title}</h3>
              <ul className="usa-footer__group-links">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#footer" onClick={handlePlaceholderClick}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="usa-footer__social">
          {SOCIAL_ICONS.map((icon) => (
            <a key={icon.alt} href="#social" aria-label={icon.alt} onClick={handlePlaceholderClick}>
              <img src={icon.src} alt={icon.alt} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}