import { useNavigate } from "react-router-dom";
import PixelGrid from "../components/decorative/PixelGrid";
import FeatureCard from "../components/sections/FeatureCard";
import Button from "../components/ui/Button";
import { translations } from "../i18n/translations";
import "./Home.css";

function Home({ user, language }) {
  const t = translations[language];
  const navigate = useNavigate();
  return (
    <main className="home">
      <section className="home__hero" aria-labelledby="home-hero-title">
        <div className="home__hero-container">
          <div className="home__hero-content">
            <span className="home__hero-badge">{t.home.heroBadge}</span>
            <h2 id="home-hero-title" className="home__hero-title">
              {t.home.heroTitleStart} <span>{t.home.heroTitleAccent}</span>
            </h2>
            <p className="home__hero-description">{t.home.heroDescription}</p>
            <div className="home__hero-actions">
              {user ? (
                <Button
                  variant="primary"
                  icon="fa-table-cells-large"
                  onClick={() => navigate("/dashboard")}
                >
                  {t.home.openDashboard}
                </Button>
              ) : (
                <Button
                  variant="primary"
                  icon="fa-right-to-bracket"
                  onClick={() => navigate("/login")}
                >
                  {t.common.logIn}
                </Button>
              )}
              <Button variant="secondary" icon="fa-circle-user" disabled>
                {t.home.viewProfile}
              </Button>
            </div>
          </div>
          <PixelGrid />
        </div>
      </section>
      <section className="home__features" aria-labelledby="home-features-title">
        <div className="home__features-header">
          <span className="home__features-eyebrow">{t.home.workflow}</span>
          <h2 id="home-features-title" className="home__features-title">
            {t.home.howItWorks}
          </h2>
        </div>
        <div className="home__features-grid">
          <FeatureCard
            step="01"
            icon="fa-feather-pointed"
            title={t.home.captureTitle}
            text={t.home.captureText}
          />
          <FeatureCard
            step="02"
            icon="fa-layer-group"
            title={t.home.organizeTitle}
            text={t.home.organizeText}
          />
          <FeatureCard
            step="03"
            icon="fa-clock-rotate-left"
            title={t.home.revisitTitle}
            text={t.home.revisitText}
          />
        </div>
      </section>
    </main>
  );
}

export default Home;
