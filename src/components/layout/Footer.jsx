import Logo from "../ui/Logo";
import { translations } from "../../i18n/translations";
import "./Footer.css";

function Footer({ language }) {
  const t = translations[language];
  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__top">
          <div className="site-footer__social">
            <Logo language={language} />
            <ul className="site-footer__social-list">
              <li className="site-footer__social-item"><a target="_blank" rel="noreferrer" className="site-footer__social-link" href="https://www.instagram.com/bitofus.app/" aria-label="Instagram"><i className="fa-brands fa-instagram" aria-hidden="true"></i></a></li>
              <li className="site-footer__social-item"><a target="_blank" rel="noreferrer" className="site-footer__social-link" href="https://www.facebook.com/people/Bitofus-App/61597942232043/" aria-label="Facebook"><i className="fa-brands fa-facebook" aria-hidden="true"></i></a></li>
              <li className="site-footer__social-item"><a target="_blank" rel="noreferrer" className="site-footer__social-link" href="https://www.tiktok.com/@bitofus.app" aria-label="TikTok"><i className="fa-brands fa-tiktok" aria-hidden="true"></i></a></li>
              <li className="site-footer__social-item"><a target="_blank" rel="noreferrer" className="site-footer__social-link" href="https://x.com/bitofusapp" aria-label="Twitter / X"><i className="fa-brands fa-x-twitter" aria-hidden="true"></i></a></li>
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom">
          <div className="site-footer__credits">
            <span className="site-footer__author">{t.footer.madeBy}</span>
            <span className="site-footer__copy">{t.footer.copyright}</span>
          </div>
          <ul className="site-footer__legal">
            <li className="site-footer__legal-item"><a className="site-footer__legal-link" href="#">{t.footer.legalNotice}</a></li>
            <li className="site-footer__legal-item"><a className="site-footer__legal-link" href="#">{t.footer.privacyPolicy}</a></li>
            <li className="site-footer__legal-item"><a className="site-footer__legal-link" href="#">{t.footer.cookiePolicy}</a></li>
            <li className="site-footer__legal-item"><a className="site-footer__legal-link" href="#">{t.footer.termsAndConditions}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
