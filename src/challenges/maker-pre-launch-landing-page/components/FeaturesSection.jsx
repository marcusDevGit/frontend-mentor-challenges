import passionsIcon from "../assets/illustration-passions.svg";
import freedomIcon from "../assets/illustration-financial-freedom.svg";
import lifestyleIcon from "../assets/illustration-lifestyle.svg";
import anywhereIcon from "../assets/illustration-work-anywhere.svg";
import "./FeaturesSection.css";

const FEATURES = [
  {
    icon: passionsIcon,
    title: "Indulge your passions",
    description:
      "Your passions shouldn't be just for the weekend. Earn a living doing what you love.",
  },
  {
    icon: freedomIcon,
    title: "Gain financial freedom",
    description:
      "Start making money work for you. There’s nothing quite like earning while you sleep.",
  },
  {
    icon: lifestyleIcon,
    title: "Choose your lifestyle",
    description:
      "Own your daily schedule. Fancy a lie-in? Go for it! Take charge of your week.",
  },
  {
    icon: anywhereIcon,
    title: "Work from anywhere",
    description:
      "Selling online means not being pinned down. Want to work AND travel? Go for it!",
  },
];

export function FeaturesSection() {
  return (
    <section id="mpl-features" className="mpl-features">
      <div className="mpl-container mpl-features__grid">
        {FEATURES.map((feature, index) => (
          <article
            key={feature.title}
            className={`mpl-feature-card ${
              index % 2 === 1 ? "mpl-feature-card--offset" : ""
            }`}
          >
            <div className="mpl-feature-card__icon-box">
              <img src={feature.icon} alt="" aria-hidden="true" />
            </div>
            <div className="mpl-feature-card__body">
              <h2 className="mpl-feature-card__title">{feature.title}</h2>
              <p className="mpl-feature-card__description">
                {feature.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
