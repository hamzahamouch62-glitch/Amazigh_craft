function Logo({ sombre }) {
  return (
    <div className={sombre ? 'logo logo-sombre' : 'logo'}>
      <svg className="logo-symbole" width="44" height="54" viewBox="0 0 44 54" aria-hidden="true">
        <path className="logo-trait" d="M14 12 C14 1 30 1 30 12" />
        <path className="logo-trait" d="M6 52 V25 C6 9 38 9 38 25 V52 Z" />
        <path className="logo-losange" d="M22 23 L29 32 L22 41 L15 32 Z" />
      </svg>
      <div className="logo-texte">
        <span className="logo-nom">
          AMAZIGH <span className="logo-craft">CRAFT</span>
        </span>
        <span className="logo-baseline">Artisanat Marocain Authentique</span>
      </div>
    </div>
  );
}

export default Logo;
