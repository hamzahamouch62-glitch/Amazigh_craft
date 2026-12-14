import logoImage from '../assets/photos/Amazigh Craft Heritage Logo.png';

function Logo({ sombre }) {
  return (
    <div className={sombre ? 'logo logo-sombre' : 'logo'}>
      <img className="logo-symbole" src={logoImage} alt="Amazigh Craft" />
    </div>
  );
}

export default Logo;
