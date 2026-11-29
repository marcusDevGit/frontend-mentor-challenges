import bgDesktop from "../assets/images/bg-shorten-desktop.svg";
import bgMobile from "../assets/images/bg-shorten-mobile.svg";
import "./ShortenForm.css";

export function ShortenForm({ inputValue, error, isLoading, onInputChange, onSubmit }) {
  function handleKeyDown(e) {
    if (e.key === "Enter") onSubmit();
  }

  return (
    <section id="shorten" className="usa-shorten">
      <div className="usa-container">
        <div className="usa-shorten__box">
          <picture>
            <source media="(max-width: 768px)" srcSet={bgMobile} />
            <img src={bgDesktop} alt="" className="usa-shorten__bg" aria-hidden="true" />
          </picture>

          <div className="usa-shorten__form">
            <div className={`usa-shorten__input-wrapper ${error ? "has-error" : ""}`}>
              <input
                id="shorten-url"
                name="url"
                type="url"
                className="usa-shorten__input"
                placeholder="Shorten a link here..."
                value={inputValue}
                onChange={(e) => onInputChange(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="URL to shorten"
                aria-describedby={error ? "shorten-error" : undefined}
              />
              {error && (
                <p id="shorten-error" className="usa-shorten__error">
                  {error}
                </p>
              )}
            </div>

            <button
              className="usa-btn usa-shorten__btn"
              onClick={onSubmit}
              disabled={isLoading}
            >
              {isLoading ? "Shortening..." : "Shorten It!"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}