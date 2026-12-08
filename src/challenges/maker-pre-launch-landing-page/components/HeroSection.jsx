import heroLeft from "../assets/illustration-hero-left.svg";
import heroRight from "../assets/illustration-hero-right.svg";
import heroMobile from "../assets/illustration-hero-mobile.png";
import heroSquiggle from "../assets/bg-hero-squiggle.svg";
import iconScroll from "../assets/icon-scroll.svg";
import "./HeroSection.css";

export function HeroSection() {
  function handleScrollClick(e) {
    e.preventDefault();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document
      .getElementById("mpl-features")
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  return (
    <section className="mpl-hero">
      <div className="mpl-hero__mobile-banner">
        <img src={heroMobile} alt="" aria-hidden="true" />
      </div>

      <div className="mpl-hero__stage">
        <img
          src={heroLeft}
          alt=""
          aria-hidden="true"
          className="mpl-hero__illustration mpl-hero__illustration--left"
        />

        <div className="mpl-hero__content">
          <img
            src={heroSquiggle}
            alt=""
            aria-hidden="true"
            className="mpl-hero__squiggle"
          />
          <h1 className="mpl-hero__title">
            Get paid for the work you <span>love</span> to do.
          </h1>
          <p className="mpl-hero__description">
            The 9-5 grind is so last century. We believe in living life on your
            own terms. Whether you’re looking to escape the rat race or set up a
            side hustle, we’ve got you covered.
          </p>
          <a
            href="#mpl-features"
            className="mpl-hero__scroll"
            aria-label="Scroll to features"
            onClick={handleScrollClick}
          >
            <img src={iconScroll} alt="" />
          </a>
        </div>

        <img
          src={heroRight}
          alt=""
          aria-hidden="true"
          className="mpl-hero__illustration mpl-hero__illustration--right"
        />
      </div>
    </section>
  );
}
