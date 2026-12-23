import noUserIcon from "../../assets/no-user.svg"
import "./Menu.css"

function Menu({ isOpen, onCloseMenu, onToggleTheme, currentTheme}) {
    return (
        <>
            <div className={`menu-overlay ${isOpen ? "active" : ""}`} aria-hidden="true" onClick={onCloseMenu}></div>
            
            <aside id="main-menu" className={`menu ${isOpen ? "is-open" : ""}`} aria-hidden={!isOpen} inert={!isOpen}>
                <div className="menu__header">
                    <span className="menu__title">Menu</span>
                    <button id="menu-button-close" className="menu-close" type="button" aria-label="Close navigation menu" onClick={(e) => {e.currentTarget.blur();onCloseMenu();}}>
                        <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>

                <div className="menu__content">
                    <section className="menu__profile menu__section" aria-labelledby="menu-profile-title">
                        <h2 id="menu-profile-title" className="menu__section-title">Profile</h2>

                        <div className="profile">
                            <div className="profile__header">
                                <img src={noUserIcon} className="profile-image" alt="User profile photo"/>
                                <div className="profile__info">
                                    <p className="profile__field">Name: <span>User Name</span></p>
                                    <p className="profile__field">Email: <span>username@email.com</span></p>
                                </div>
                            </div>
                            <div className="profile__bottom">
                                <button id="logout-button" className="auth-button" type="button" disabled title="Coming soon">Log Out</button>
                                <button type="button" className="profile__edit-link" disabled title="Coming soon">Edit profile</button>
                            </div>
                        </div>
                    </section>

                    <section className="menu__navigation menu__section" aria-labelledby="menu-navigation-title">
                        <h2 id="menu-navigation-title" className="menu__section-title">Navigation</h2>

                        <ul className="menu__navigation-list">
                            <li className="menu__navigation-item">
                                <a href="#header" className="menu__navigation-link" onClick={onCloseMenu}>Home</a>
                            </li>
                            <li className="menu__navigation-item">
                                <button type="button" className="menu__navigation-link" disabled title="Coming soon">Dashboard</button>
                            </li>
                        </ul>
                    </section>

                    <section className="menu__preferences menu__section" aria-labelledby="menu-preferences-title">
                        <h2 id="menu-preferences-title" className="menu__section-title">Preferences</h2>

                        <ul className="menu__preferences-list">
                            <li className="menu__preference-item">
                                <label htmlFor="theme-toggle" className="menu__preference-label">Selected Theme:</label>
                                <button id="theme-toggle" className="menu__preference-btn" type="button" aria-label="Change theme" onClick={onToggleTheme}>
                                    <i id="theme-icon" className={currentTheme === "light" ? "fa-solid fa-sun" : "fa-solid fa-moon"} aria-hidden="true"></i>
                                </button>
                            </li>

                            <li className="menu__preference-item">
                                <label htmlFor="language-select" className="menu__preference-label">Language:</label>
                                <select id="language-select" className="menu__preference-select" disabled title="Coming soon">
                                    <option value="es">Español</option>
                                    <option value="en">English</option>
                                </select>
                            </li>

                            <li className="menu__preference-item">
                                <button type="button" className="menu__preference-link" disabled title="Coming soon">Go to settings</button>
                            </li>
                        </ul>
                    </section>
                </div>
            </aside>
        </>
    )
}

export default Menu;