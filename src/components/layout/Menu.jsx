import { Link, useNavigate } from "react-router-dom";
import noUserIcon from "../../assets/no-user.svg";
import Button from "../ui/Button";
import { translations } from "../../i18n/translations";
import "./Menu.css";

function Menu({
  user,
  profile,
  isOpen,
  onCloseMenu,
  onLogout,
  onToggleTheme,
  currentTheme,
  language,
  onChangeLanguage,
}) {
  const t = translations[language];
  const navigate = useNavigate();
  return (
    <>
      <div
        className={`menu__overlay ${isOpen ? "menu__overlay--active" : ""}`}
        aria-hidden="true"
        onClick={onCloseMenu}
      ></div>

      <aside
        id="menu"
        className={`menu ${isOpen ? "menu--open" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="menu__header">
          <span className="menu__title">{t.menu.title}</span>
          <button
            id="menu-close-button"
            className="menu__close-button"
            type="button"
            aria-label={t.menu.closeNavigationMenu}
            onClick={(e) => {
              e.currentTarget.blur();
              onCloseMenu();
            }}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <div className="menu__content">
          {user && (
            <section
              className="menu__profile menu__section"
              aria-labelledby="menu-profile-title"
            >
              <h2 id="menu-profile-title" className="menu__section-title">
                {t.menu.profile}
              </h2>

              <div className="menu__profile-card">
                <div className="menu__profile-header">
                  <img
                    src={noUserIcon}
                    className="menu__profile-image"
                    alt={t.menu.userProfilePhoto}
                  />
                  <div className="menu__profile-info">
                    <p className="menu__profile-field">
                      {t.menu.name}:{" "}
                      <span className="menu__profile-value">
                        {profile?.display_name ?? profile?.username ?? t.menu.userName}
                      </span>
                    </p>
                    <p className="menu__profile-field">
                      {t.common.email}:{" "}
                      <span className="menu__profile-value">{user.email}</span>
                    </p>
                  </div>
                </div>
                <div className="menu__profile-actions">
                  <Button
                    id="menu-logout-button"
                    className="menu__logout-button"
                    variant="primary"
                    icon="fa-right-from-bracket"
                    onClick={onLogout}
                  >
                    {t.common.logOut}
                  </Button>
                  <Button
                    className="menu__edit-profile-button"
                    variant="secondary"
                    icon="fa-circle-user"
                    onClick={() => navigate("/profile")}
                  >
                    {t.common.viewProfile}
                  </Button>
                </div>
              </div>
            </section>
          )}

          <section
            className="menu__navigation menu__section"
            aria-labelledby="menu-navigation-title"
          >
            <h2 id="menu-navigation-title" className="menu__section-title">
              {t.menu.navigation}
            </h2>

            <ul className="menu__navigation-list">
              <li className="menu__navigation-item">
                <Link
                  to="/"
                  className="menu__navigation-link"
                  onClick={onCloseMenu}
                >
                  <i
                    className="fa-solid fa-house menu__navigation-icon"
                    aria-hidden="true"
                  ></i>
                  {t.common.home}
                </Link>
              </li>
              {!user && (
                <li className="menu__navigation-item">
                  <Link
                    to="/login"
                    className="menu__navigation-link"
                    onClick={onCloseMenu}
                  >
                    <i
                      className="fa-solid fa-right-to-bracket menu__navigation-icon"
                      aria-hidden="true"
                    ></i>
                    {t.common.logIn}
                  </Link>
                </li>
              )}
              {user && (
                <li className="menu__navigation-item">
                  <Link
                    to="/dashboard"
                    className="menu__navigation-link"
                    onClick={onCloseMenu}
                  >
                    <i
                      className="fa-solid fa-table-cells-large menu__navigation-icon"
                      aria-hidden="true"
                    ></i>
                    {t.common.dashboard}
                  </Link>
                </li>
              )}
            </ul>
          </section>

          <section
            className="menu__preferences menu__section"
            aria-labelledby="menu-preferences-title"
          >
            <h2 id="menu-preferences-title" className="menu__section-title">
              {t.menu.preferences}
            </h2>

            <ul className="menu__preferences-list">
              <li className="menu__preference-item">
                <label
                  htmlFor="menu-theme-toggle"
                  className="menu__preference-label"
                >
                  <i
                    className="fa-solid fa-circle-half-stroke menu__navigation-icon"
                    aria-hidden="true"
                  ></i>
                  {t.menu.selectedTheme}:
                </label>
                <button
                  id="menu-theme-toggle"
                  className="menu__preference-button"
                  type="button"
                  aria-label={t.menu.changeTheme}
                  onClick={onToggleTheme}
                >
                  <i
                    id="menu-theme-icon"
                    className={
                      currentTheme === "light"
                        ? "fa-solid fa-sun"
                        : "fa-solid fa-moon"
                    }
                    aria-hidden="true"
                  ></i>
                </button>
              </li>

              <li className="menu__preference-item">
                <label
                  htmlFor="menu-language-select"
                  className="menu__preference-label"
                >
                  <i
                    className="fa-solid fa-earth menu__navigation-icon"
                    aria-hidden="true"
                  ></i>
                  {t.menu.language}:
                </label>
                <select
                  id="menu-language-select"
                  className="menu__preference-select"
                  value={language}
                  onChange={onChangeLanguage}
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                </select>
              </li>

              <li className="menu__preference-item">
                <button
                  type="button"
                  className="menu__preference-link"
                  disabled
                  title={t.common.comingSoon}
                >
                  <i
                    className="fa-solid fa-gear menu__navigation-icon"
                    aria-hidden="true"
                  ></i>
                  {t.menu.goToSettings}
                </button>
              </li>
            </ul>
          </section>
        </div>
      </aside>
    </>
  );
}

export default Menu;
