import Logo from "../ui/Logo";
import "./Header.css";

function Header({ isOpen, onToggleMenu }) {
    return (
        <header id="header" className="header">
            <Logo />
            <nav className="header__navbar" aria-label="Main Navigation">
                <button
                    id="menu-button-open"
                    className="menu-toggle"
                    type="button"
                    aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-controls="main-menu"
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