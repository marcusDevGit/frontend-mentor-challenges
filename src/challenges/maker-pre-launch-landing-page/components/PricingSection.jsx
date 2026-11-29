import iconFree from "../assets/icon-free.svg";
import iconPaid from "../assets/icon-paid.svg";
import "./PricingSection.css";

const PLANS = [
  {
    id: "free",
    icon: iconFree,
    title: "Dip your toe",
    description:
      "Just getting started? No problem at all! Our free plan will take you a long way.",
    price: "Free",
    period: null,
    featured: false,
    features: [
      "Unlimited products",
      "Basic analytics",
      "Limited marketplace exposure",
      "10% fee per transaction",
    ],
  },
  {
    id: "paid",
    icon: iconPaid,
    title: "Dive right in",
    description:
      "Ready for the big time? Our paid plan will help you take your business to the next level.",
    price: "$25.00",
    period: "/ month",
    featured: true,
    features: [
      "Custom domain",
      "Advanced analytics and reports",
      "High marketplace visibility",
      "5% fee per transaction",
    ],
  },
];

function CheckIcon() {
  return (
    <svg
      width="12"
      height="9"
      viewBox="0 0 12 9"
      fill="none"
      aria-hidden="true"
      className="mpl-pricing-card__check"
    >
      <path
        d="M1 4.5L4.33333 8L11 1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PricingSection() {
  return (
    <section className="mpl-pricing">
      <div className="mpl-container">
        <div className="mpl-pricing__header">
          <h2 className="mpl-pricing__title">Our pricing plans</h2>
          <p className="mpl-pricing__subtitle">
            We only make money when our creators make money. Our plans are
            always affordable, and it’s completely free to get started.
          </p>
        </div>

        <div className="mpl-pricing__cards">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`mpl-pricing-card ${
                plan.featured ? "mpl-pricing-card--featured" : ""
              }`}
            >
              <img
                src={plan.icon}
                alt=""
                aria-hidden="true"
                className="mpl-pricing-card__icon"
              />
              <h3 className="mpl-pricing-card__title">{plan.title}</h3>
              <p className="mpl-pricing-card__description">
                {plan.description}
              </p>

              <div className="mpl-pricing-card__price-row">
                <span className="mpl-pricing-card__price">{plan.price}</span>
                {plan.period && (
                  <span className="mpl-pricing-card__period">
                    {plan.period}
                  </span>
                )}
              </div>

              <ul className="mpl-pricing-card__list">
                {plan.features.map((item) => (
                  <li key={item} className="mpl-pricing-card__list-item">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
