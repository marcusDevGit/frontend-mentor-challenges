import { StatCard } from "./StatCard";
import iconBrand from "../assets/images/icon-brand-recognition.svg";
import iconRecords from "../assets/images/icon-detailed-records.svg";
import iconCustom from "../assets/images/icon-fully-customizable.svg";
import "./StatsSection.css";

const STATS = [
  {
    icon: iconBrand,
    title: "Brand Recognition",
    description:
      "Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instil confidence in your content.",
    offset: "0",
  },
  {
    icon: iconRecords,
    title: "Detailed Records",
    description:
      "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.",
    offset: "3rem",
  },
  {
    icon: iconCustom,
    title: "Fully Customizable",
    description:
      "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.",
    offset: "6rem",
  },
];

export function StatsSection() {
  return (
    <section className="usa-stats">
      <div className="usa-container">
        <div className="usa-stats__header">
          <h2 className="usa-stats__title">Advanced Statistics</h2>
          <p className="usa-stats__description">
            Track how your links are performing across the web with our
            advanced statistics dashboard.
          </p>
        </div>

        <div className="usa-stats__cards">
          {STATS.map((stat) => (
            <StatCard
              key={stat.title}
              icon={stat.icon}
              title={stat.title}
              description={stat.description}
              offset={stat.offset}
            />
          ))}
        </div>
      </div>
    </section>
  );
}