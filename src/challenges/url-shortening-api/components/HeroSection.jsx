import illustration from "../assets/images/illustration-working.svg";
import "./HeroSection.css";

export function HeroSection() {
  function handleGetStarted(e) {
    e.preventDefault();
    document.getElementById("shorten")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="usa-hero">
      <div className="usa-container usa-hero__inner">
        <div className="usa-hero__text">
          <h1 className="usa-hero__title">
            More than just shorter links
          </h1>
          <p className="usa-hero__description">
            Build your brand's recognition and get detailed insights
            on how your links are performing.
          </p>
          <a href="#shorten" className="usa-btn" onClick={handleGetStarted}>
            Get Started
          </a>
        </div>

        <div className="usa-hero__image-wrapper">
          <img
            src={illustration}
            alt="Person working at a desk"
            className="usa-hero__image"
          />
        </div>
      </div>
    </section>
  );
}