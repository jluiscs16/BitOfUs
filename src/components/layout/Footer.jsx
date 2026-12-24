import Logo from "../ui/Logo";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__top">
                    <div className="footer__social">
                        <Logo/>
                        <ul className="footer__social-list">
                            <li><a target="_blank" className="footer__social-link" href="https://www.instagram.com/bitofus.app/" aria-label="Instagram"><i className="fa-brands fa-instagram" aria-hidden="true"></i></a></li>
                            <li><a target="_blank" className="footer__social-link" href="https://www.facebook.com/people/Bitofus-App/61597942232043/" aria-label="Facebook"><i className="fa-brands fa-facebook" aria-hidden="true"></i></a></li>
                            <li><a target="_blank" className="footer__social-link" href="https://www.tiktok.com/@bitofus.app" aria-label="TikTok"><i className="fa-brands fa-tiktok" aria-hidden="true"></i></a></li>
                            <li><a target="_blank" className="footer__social-link" href="https://x.com/bitofusapp" aria-label="Twitter / X"><i className="fa-brands fa-x-twitter" aria-hidden="true"></i></a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer__bottom">
                    <div className="footer__credits">
                        <span className="footer__author">Made by jluiscs_ Dev</span>
                        <span className="footer__copy">&copy; 2026 ABitOfUs. All rights reserved.</span>
                    </div>
                    <ul className="footer__legal">
                        <li><a className="footer__legal-link" href="#">Legal Notice</a></li>
                        <li><a className="footer__legal-link" href="#">Privacy Policy</a></li>
                        <li><a className="footer__legal-link" href="#">Cookie Policy</a></li>
                        <li><a className="footer__legal-link" href="#">Terms and Conditions</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

export default Footer;