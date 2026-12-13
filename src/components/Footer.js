import { Link } from 'react-router-dom';
import Logo from './Logo';

function Footer() {
  return (
    <footer className="footer">
      <div className="conteneur footer-grille">
        <div>
          <Logo sombre />
          <p className="footer-slogan">The Soul of Tradition, The Beauty of Modernity.</p>
        </div>

        <div>
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/boutique">Boutique</Link></li>
            <li><Link to="/#artisanat">Notre artisanat</Link></li>
            <li><Link to="/panier">Panier</Link></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>contact@amazigh-craft.demo</li>
            <li>+212 6 00 00 00 00</li>
            <li>Laâyoune, Maroc</li>
          </ul>
          <div className="reseaux">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </div>
      <div className="conteneur footer-bas">
        <p>© 2026 Amazigh Craft. Projet universitaire, contenu de démonstration.</p>
      </div>
    </footer>
  );
}

export default Footer;
