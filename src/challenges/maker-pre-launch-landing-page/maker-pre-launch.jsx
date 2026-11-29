import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { PricingSection } from "./components/PricingSection";
import { NotifySection } from "./components/NotifySection";
import "./maker-pre-launch.css";

export default function MakerPreLaunchLandingPage() {
  return (
    <div className="mpl-wrapper">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <PricingSection />
      </main>
      <NotifySection />
    </div>
  );
}
