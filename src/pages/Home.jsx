import { Link } from "react-router-dom";
import "./Home.css";

const CHALLENGES = [
  {
    slug: "typing-speed-test",
    title: "Typing Speed Test",
    emoji: "⌨️",
    difficulty: "Junior",
    description:
      "App de teste de digitação com WPM em tempo real, timer e personal best.",
  },
  {
    slug: "weather-app",
    title: "Weather App",
    emoji: "🌤️",
    difficulty: "Intermediate",
    description:
      "Previsão do tempo atual e para os próximos dias usando a Open-Meteo API.",
  },
  {
  slug: "url-shortening-api",
  title: "URL Shortening API",
  emoji: "🔗",
  difficulty: "Intermediate",
  description:
    "Landing page com encurtador de URLs integrado à Spoo.me API, persistência no localStorage e cópia para clipboard.",
},
  {
    slug: "maker-pre-launch-landing-page",
    title: "Maker Pre-launch Landing Page",
    emoji: "🚀",
    difficulty: "Junior",
    description:
      "Landing page de pré-lançamento com seção de benefícios, planos de preço e validação customizada de e-mail.",
  },
  {
    slug: "interactive-comments-section",
    title: "Interactive Comments Section",
    emoji: "💬",
    difficulty: "Intermediate",
    description:
      "Seção interativa de comentários com CRUD completo, respostas aninhadas, votação, persistência no localStorage e modal de confirmação.",
  },
];

export default function Home() {
  return (
    <div className="home-wrapper">
      <header className="home-header">
        <h1 className="home-title">Frontend Mentor Challenges</h1>
        <p className="home-subtitle">
          Resoluções de desafios do Frontend Mentor construídas com React + Vite
        </p>
      </header>

      <main className="home-grid">
        {CHALLENGES.map((challenge) => (
          <Link
            key={challenge.slug}
            to={`/${challenge.slug}`}
            className="home-card"
          >
            <span className="home-card-emoji">{challenge.emoji}</span>
            <div className="home-card-content">
              <h2 className="home-card-title">{challenge.title}</h2>
              <p className="home-card-description">{challenge.description}</p>
              <span className="home-card-badge">{challenge.difficulty}</span>
            </div>
          </Link>
        ))}
      </main>

      <footer className="home-footer">
        <p>
          Feito por{" "}
          <a
            href="https://github.com/marcusDevGit"
            target="_blank"
            rel="noopener noreferrer"
          >
            Marcus Phellypp
          </a>
        </p>
      </footer>
    </div>
  );
}
