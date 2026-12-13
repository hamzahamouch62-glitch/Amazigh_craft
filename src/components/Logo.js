import logoImage from '../assets/photos/Amazigh Craft Heritage Logo.png';
import { useLanguage } from '../context/LanguageContext';

function Logo({ sombre }) {
  const { t } = useLanguage();

  return (
    <div className={sombre ? 'logo logo-sombre' : 'logo'}>
      <img className="logo-symbole" src={logoImage} alt="Amazigh Craft" />
      <div className="logo-texte">
        <span className="logo-nom">
          AMAZIGH <span className="logo-craft">CRAFT</span>
        </span>
        <span className="logo-baseline">{t.logo.baseline}</span>
      </div>
    </div>
  );
}

export default Logo;
