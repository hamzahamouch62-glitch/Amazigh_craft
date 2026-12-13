function ProductImage({ image, categorie, nom }) {
  if (image) {
    return <img src={image} alt={nom} className="illustration" />;
  }

  const illustrations = {
    Poterie: (
      <>
        <path d="M82 38 H118 L114 68 C152 88 152 152 120 170 H80 C48 152 48 88 86 68 Z" fill="#8B4D32" />
        <rect x="62" y="104" width="76" height="10" fill="#D6B77A" />
        <path d="M70 128 L80 118 L90 128 L100 118 L110 128 L120 118 L130 128" fill="none" stroke="#F5F0E6" strokeWidth="3" />
      </>
    ),
    Tapis: (
      <>
        <rect x="36" y="58" width="128" height="88" fill="#354C3C" />
        <path d="M100 68 L130 102 L100 136 L70 102 Z" fill="#8B4D32" />
        <path d="M100 82 L116 102 L100 122 L84 102 Z" fill="#D6B77A" />
        <path d="M36 146 v14 M52 146 v14 M68 146 v14 M84 146 v14 M100 146 v14 M116 146 v14 M132 146 v14 M148 146 v14 M164 146 v14 M36 58 v-14 M68 58 v-14 M100 58 v-14 M132 58 v-14 M164 58 v-14" stroke="#D6B77A" strokeWidth="3" />
      </>
    ),
    Bijoux: (
      <>
        <path d="M46 62 C56 150 144 150 154 62" fill="none" stroke="#D6B77A" strokeWidth="6" strokeLinecap="round" />
        <circle cx="76" cy="124" r="7" fill="#8B4D32" />
        <circle cx="124" cy="124" r="7" fill="#8B4D32" />
        <path d="M100 126 L116 146 L100 166 L84 146 Z" fill="#354C3C" />
      </>
    ),
    Paniers: (
      <>
        <path d="M66 104 C66 44 134 44 134 104" fill="none" stroke="#8B4D32" strokeWidth="7" />
        <path d="M46 100 H154 L142 162 H58 Z" fill="#D6B77A" />
        <path d="M52 124 H148 M56 144 H144" stroke="#8B4D32" strokeWidth="3" />
        <path d="M80 100 L74 162 M100 100 V162 M120 100 L126 162" stroke="#8B4D32" strokeWidth="3" />
      </>
    )
  };

  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={nom} className="illustration">
      <rect width="200" height="200" fill="#EDE4D3" />
      <path d="M20 200 V90 C20 20 180 20 180 90 V200 Z" fill="#F5F0E6" />
      {illustrations[categorie]}
    </svg>
  );
}

export default ProductImage;
