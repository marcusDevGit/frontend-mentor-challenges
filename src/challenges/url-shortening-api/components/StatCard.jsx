import "./StatCard.css";

export function StatCard({ icon, title, description, offset }) {
  return (
    <div className="usa-stat-card" style={{ marginTop: offset }}>
      <div className="usa-stat-card__icon-wrapper">
        <img src={icon} alt="" aria-hidden="true" className="usa-stat-card__icon" />
      </div>
      <h3 className="usa-stat-card__title">{title}</h3>
      <p className="usa-stat-card__description">{description}</p>
    </div>
  );
}