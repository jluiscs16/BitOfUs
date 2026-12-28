import { translations } from "../../i18n/translations";

function TimelineSection({ language }) {
  const t = translations[language];
  return (
    <div className="dashboard__section">
      <div className="dashboard__section-header">
        <div>
          <h2>{t.dashboard.timeline}</h2>
          <p>{t.dashboard.timelineDescription}</p>
        </div>
      </div>
    </div>
  );
}

export default TimelineSection;
