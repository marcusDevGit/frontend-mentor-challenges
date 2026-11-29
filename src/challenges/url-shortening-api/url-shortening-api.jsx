import { useUrlShortner } from "./hooks/useUrlShortner";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ShortenForm } from "./components/ShortenForm";
import { LinkList } from "./components/LinkList";
import { StatsSection } from "./components/StatsSection";
import { BoostSection } from "./components/BoostSection";
import { Footer } from "./components/Footer";
import "./url-shortening-api.css";

export default function UrlShorteningApi() {
  const {
    links,
    inputValue,
    error,
    isLoading,
    handleInputChange,
    handleSubmit,
    handleCopy,
  } = useUrlShortner();

  return (
    <div className="usa-wrapper">
      <Navbar />

      <HeroSection />

      <ShortenForm
        inputValue={inputValue}
        error={error}
        isLoading={isLoading}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
      />

      <LinkList links={links} onCopy={handleCopy} />

      <StatsSection />

      <BoostSection />

      <Footer />
    </div>
  );
}