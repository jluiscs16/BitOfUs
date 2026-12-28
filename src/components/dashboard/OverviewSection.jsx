import { translations } from "../../i18n/translations";

function OverviewSection({ language }) {
  const t = translations[language];
  return (
    <div className="dashboard__section">
      <div className="dashboard__section-header">
        <div>
          <h2>{t.dashboard.overview}</h2>
          <p>{t.dashboard.overviewDescription}</p>
        </div>
      </div>
    </div>
  );
}

export default OverviewSection;
