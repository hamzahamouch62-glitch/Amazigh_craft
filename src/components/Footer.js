import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="conteneur footer-grille">
        <div>
          <Logo sombre />
          <p className="footer-slogan">{t.home.eyebrow}</p>
        </div>

        <div>
          <h4>{t.footer.navigation}</h4>
          <ul>
            <li><Link to="/">{t.nav.home}</Link></li>
            <li><Link to="/boutique">{t.nav.shop}</Link></li>
            <li><Link to="/#artisanat">{t.nav.craft}</Link></li>
            <li><Link to="/panier">{t.nav.cartAria}</Link></li>
          </ul>
        </div>

        <div>
          <h4>{t.footer.contact}</h4>
          <ul>
            <li>contact@amazigh-craft.demo</li>
            <li>+212 6 00 00 00 00</li>
            <li>{t.footer.location}</li>
          </ul>
          <div className="reseaux">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </div>
      <div className="conteneur footer-bas">
        <p>{t.footer.copyright}</p>
      </div>
    </footer>
  );
}

export default Footer;
