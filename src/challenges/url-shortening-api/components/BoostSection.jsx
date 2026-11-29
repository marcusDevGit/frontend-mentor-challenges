import "./BoostSection.css";

export function BoostSection() {
  function handleGetStarted(e) {
    e.preventDefault();
    document.getElementById("shorten")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="usa-boost">
      <div className="usa-boost__inner">
        <h2 className="usa-boost__title">Boost your links today</h2>
        <a href="#shorten" className="usa-btn" onClick={handleGetStarted}>
          Get Started
        </a>
      </div>
    </section>
  );
}