import { Link } from "react-router-dom";
import bitOfUsLogo from "../../assets/BitOfUs.png";
import "./Logo.css";

function Logo({ variant = "full", className = "" }) {
  const logoTitle = <h1 className="logo__title">BitOfUs</h1>;
  const logoText = (
    <div className="logo__info">
      {logoTitle}
      <p className="logo__subtitle">One pixel, one story</p>
    </div>
  );

  if (variant === "title") {
    return (
      <div className={`logo__container logo__container--title ${className}`.trim()}>
        {logoTitle}
      </div>
    );
  }

  if (variant === "text") {
    return (
      <div className={`logo__container logo__container--text ${className}`.trim()}>
        {logoText}
      </div>
    );
  }

  return (
    <div className={`logo__container ${className}`.trim()}>
      <Link to="/" className="logo__link" aria-label="BitOfUs home">
        <img src={bitOfUsLogo} alt="BitOfUs Logo" className="logo__image" />
        {logoText}
      </Link>
    </div>
  );
}

export default Logo;
