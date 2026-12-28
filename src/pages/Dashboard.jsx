import { useState } from "react";
import Button from "../components/ui/Button";
import OverviewSection from "../components/dashboard/OverviewSection";
import MyCoupleSection from "../components/dashboard/MyCoupleSection";
import MemoriesSection from "../components/dashboard/MemoriesSection";
import AlbumsSection from "../components/dashboard/AlbumsSection";
import TimelineSection from "../components/dashboard/TimelineSection";
import { translations } from "../i18n/translations";
import "./Dashboard.css";

function Dashboard({ language }) {
  const t = translations[language];
  const [activeSection, setActiveSection] = useState("overview");
  const [activeCouple] = useState(false);

  return (
    <main className="dashboard__main">
      <div className="dashboard">
        <aside className="dashboard__aside">
          <nav className="dashboard__nav" aria-label={t.dashboard.navigation}>
            <ul className="dashboard__nav-list">
              <li>
                <Button
                  className="dashboard__nav-button"
                  variant={activeSection === "overview" ? "primary" : "secondary"}
                  fullWidth
                  onClick={() => setActiveSection("overview")}
                >
                  {t.dashboard.overview}
                </Button>
              </li>
              <li>
                <Button
                  className="dashboard__nav-button"
                  variant={activeSection === "my-couple" ? "primary" : "secondary"}
                  fullWidth
                  onClick={() => setActiveSection("my-couple")}
                >
                  {t.dashboard.myCouple}
                </Button>
              </li>
              <li>
                <Button
                  className="dashboard__nav-button"
                  variant={activeSection === "memories" ? "primary" : "secondary"}
                  fullWidth
                  onClick={() => setActiveSection("memories")}
                >
                  {t.dashboard.memories}
                </Button>
              </li>
              <li>
                <Button
                  className="dashboard__nav-button"
                  variant={activeSection === "albums" ? "primary" : "secondary"}
                  fullWidth
                  onClick={() => setActiveSection("albums")}
                >
                  {t.dashboard.albums}
                </Button>
              </li>
              <li>
                <Button
                  className="dashboard__nav-button"
                  variant={activeSection === "timeline" ? "primary" : "secondary"}
                  fullWidth
                  onClick={() => setActiveSection("timeline")}
                >
                  {t.dashboard.timeline}
                </Button>
              </li>
            </ul>
          </nav>
        </aside>
        <span className="dashboard__divider" aria-hidden="true"></span>
        <section className="dashboard__content">
          {activeSection === "overview" && (
            <OverviewSection language={language} />
          )}
          {activeSection === "my-couple" && (
            <MyCoupleSection activeCouple={activeCouple} language={language} />
          )}
          {activeSection === "memories" && (
            <MemoriesSection language={language} />
          )}
          {activeSection === "albums" && <AlbumsSection language={language} />}
          {activeSection === "timeline" && (
            <TimelineSection language={language} />
          )}
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
