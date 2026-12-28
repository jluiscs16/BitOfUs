import { translations } from "../../i18n/translations";

function AlbumsSection({ language }) {
  const t = translations[language];
  return (
    <div className="dashboard__section">
      <div className="dashboard__section-header">
        <div>
          <h2>{t.dashboard.albums}</h2>
          <p>{t.dashboard.albumsDescription}</p>
        </div>
      </div>
    </div>
  );
}

export default AlbumsSection;
