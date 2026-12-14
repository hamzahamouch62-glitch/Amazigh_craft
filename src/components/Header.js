import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';
import { useLanguage } from '../context/LanguageContext';

const languesDisponibles = [
  { code: 'FR', label: 'FR — Français' },
  { code: 'EN', label: 'EN — English' },
  { code: 'AR', label: 'AR — العربية' }
];

function Header({ nombreArticles, langue, setLangue }) {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const { t } = useLanguage();
  const [compact, setCompact] = useState(false);

  // Deux seuils différents pour éviter que le header clignote près de la limite
  useEffect(() => {
    const surDefilement = () => {
      setCompact((actuel) => (actuel ? window.scrollY > 20 : window.scrollY > 80));
    };
    surDefilement();
    window.addEventListener('scroll', surDefilement, { passive: true });
    return () => window.removeEventListener('scroll', surDefilement);
  }, []);

  const classeLien = ({ isActive }) => (isActive ? 'nav-lien actif' : 'nav-lien');
  const fermerMenu = () => setMenuOuvert(false);

  return (
    <header className={compact ? 'header compact' : 'header'}>
      <div className="conteneur header-contenu">
        <Link to="/" className="header-logo" onClick={fermerMenu} aria-label={t.nav.logoAria}>
          <Logo />
        </Link>

        <nav className={menuOuvert ? 'nav ouverte' : 'nav'}>
          <NavLink to="/" end className={classeLien} onClick={fermerMenu}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/boutique" className={classeLien} onClick={fermerMenu}>
            {t.nav.shop}
          </NavLink>
          <Link to="/#artisanat" className="nav-lien" onClick={fermerMenu}>
            {t.nav.craft}
          </Link>
        </nav>

        <div className="header-outils">
          <div className="langue-select-wrap">
            <svg className="langue-icone" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <select
              className="langue-select"
              value={langue}
              onChange={(e) => setLangue(e.target.value)}
              aria-label={t.nav.langAria}
            >
              {languesDisponibles.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <Link to="/panier" className="panier-lien" aria-label={t.nav.cartAria} onClick={fermerMenu}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="19" cy="20" r="1.5" />
              <path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6L23 7H6" />
            </svg>
            {nombreArticles > 0 && <span className="panier-badge">{nombreArticles}</span>}
          </Link>

          <button
            type="button"
            className="burger"
            aria-label={t.nav.menuAria}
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
