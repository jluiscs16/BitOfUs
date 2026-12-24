import bitOfUsLogo from "../../assets/BitOfUs.png";
import Logo from "./Logo";
import "./LoadingScreen.css";

function LoadingScreen() {
  return (
    <main className="loading-screen" role="status" aria-live="polite">
      <div className="loading-screen__content">
        <img
          className="loading-screen__logo"
          src={bitOfUsLogo}
          alt=""
          aria-hidden="true"
        />
        <Logo variant="title" className="loading-screen__brand" />
        <div className="loading-screen__pixels" aria-hidden="true">
          <span className="loading-screen__pixel"></span>
          <span className="loading-screen__pixel"></span>
          <span className="loading-screen__pixel"></span>
          <span className="loading-screen__pixel"></span>
        </div>
        <p className="loading-screen__text">Loading your archive...</p>
      </div>
    </main>
  );
}

export default LoadingScreen;
