import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';

function Header({ nombreArticles, langue, setLangue }) {
  const [menuOuvert, setMenuOuvert] = useState(false);

  const classeLien = ({ isActive }) => (isActive ? 'nav-lien actif' : 'nav-lien');
  const fermerMenu = () => setMenuOuvert(false);

  return (
    <header className="header">
      <div className="conteneur header-contenu">
        <Link to="/" className="header-logo" onClick={fermerMenu} aria-label="Amazigh Craft - Accueil">
          <Logo />
        </Link>

        <nav className={menuOuvert ? 'nav ouverte' : 'nav'}>
          <NavLink to="/" end className={classeLien} onClick={fermerMenu}>
            Accueil
          </NavLink>
          <NavLink to="/boutique" className={classeLien} onClick={fermerMenu}>
            Boutique
          </NavLink>
          <Link to="/#artisanat" className="nav-lien" onClick={fermerMenu}>
            Notre artisanat
          </Link>
        </nav>

        <div className="header-outils">
          <div className="langues">
            {['FR', 'EN', 'AR'].map((code) => (
              <button
                key={code}
                type="button"
                className={langue === code ? 'actif' : ''}
                onClick={() => setLangue(code)}
              >
                {code}
              </button>
            ))}
          </div>

          <Link to="/panier" className="panier-lien" aria-label="Panier" onClick={fermerMenu}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 7h12l-1 13H7L6 7z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {nombreArticles > 0 && <span className="panier-badge">{nombreArticles}</span>}
          </Link>

          <button
            type="button"
            className="burger"
            aria-label="Menu"
            onClick={() => setMenuOuvert(!menuOuvert)}
          >
            {menuOuvert ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
