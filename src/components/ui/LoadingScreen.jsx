import bitOfUsLogo from "../../assets/BitOfUs.png";
import Logo from "./Logo";
import { translations } from "../../i18n/translations";
import "./LoadingScreen.css";

function LoadingScreen({ language }) {
  const t = translations[language];
  return (
    <main className="loading-screen" role="status" aria-live="polite">
      <div className="loading-screen__content">
        <img
          className="loading-screen__logo"
          src={bitOfUsLogo}
          alt=""
          aria-hidden="true"
        />
        <Logo variant="title" className="loading-screen__brand" language={language} />
        <div className="loading-screen__pixels" aria-hidden="true">
          <span className="loading-screen__pixel"></span>
          <span className="loading-screen__pixel"></span>
          <span className="loading-screen__pixel"></span>
          <span className="loading-screen__pixel"></span>
        </div>
        <p className="loading-screen__text">{t.loading.loadingArchive}</p>
      </div>
    </main>
  );
}

export default LoadingScreen;
