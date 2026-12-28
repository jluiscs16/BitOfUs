import Logo from "../ui/Logo";
import { translations } from "../../i18n/translations";
import "./Header.css";

function Header({ isOpen, onToggleMenu, language }) {
  const t = translations[language];
  return (
    <header id="site-header" className="site-header">
      <Logo language={language} />
      <nav className="site-header__navbar" aria-label={t.header.mainNavigation}>
        <button
          id="site-header-menu-button"
          className="site-header__menu-button"
          type="button"
          aria-label={
            isOpen ? t.header.closeNavigationMenu : t.header.openNavigationMenu
          }
          aria-controls="menu"
          aria-expanded={isOpen}
          onClick={onToggleMenu}
        >
          <i className="fa-solid fa-bars" aria-hidden="true"></i>
        </button>
      </nav>
    </header>
  );
}

export default Header;
