import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TypingSpeedTest from "./challenges/typing-speed-test/typing-speed-test";
import WeatherApp from "./challenges/weather-app/weather-app";
import UrlShorteningApi from "./challenges/url-shortening-api/url-shortening-api";
import MakerPreLaunchLandingPage from "./challenges/maker-pre-launch-landing-page/maker-pre-launch";
import InteractiveCommentsSection from "./challenges/interactive-comments-section/interactive-comments-section";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/typing-speed-test" element={<TypingSpeedTest />} />
        <Route path="/weather-app" element={<WeatherApp />} />
        <Route path="/url-shortening-api" element={<UrlShorteningApi />} />
        <Route
          path="/maker-pre-launch-landing-page"
          element={<MakerPreLaunchLandingPage />}
        />
        <Route
          path="/interactive-comments-section"
          element={<InteractiveCommentsSection />}
        />
      </Routes>
    </HashRouter>
  );
}

export default App;
