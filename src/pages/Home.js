import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import { categories, produits } from '../data/products';

function Home() {
  const navigate = useNavigate();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const section = document.getElementById(hash.slice(1));
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  const bestSellers = produits.slice(0, 4);

  const allerVersApropos = () => {
    document.getElementById('apropos').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="page-accueil">
      <section className="hero">
        <div className="conteneur hero-grille">
          <div className="hero-texte">
            <span className="etiquette">The Soul of Tradition, The Beauty of Modernity.</span>
            <h1>L’artisanat marocain et amazigh, à portée de clic</h1>
            <p>
              Poteries, tapis, bijoux et paniers façonnés à la main : découvrez des pièces
              authentiques qui racontent l’histoire d’un savoir-faire millénaire.
            </p>
            <button type="button" className="btn btn-primaire" onClick={() => navigate('/boutique')}>
              Découvrir la collection
            </button>
          </div>
          <div className="hero-visuel">
            <svg viewBox="0 0 240 300" role="img" aria-label="Arche marocaine">
              <path d="M20 300 V120 C20 -20 220 -20 220 120 V300 Z" fill="#354C3C" />
              <path d="M50 300 V125 C50 25 190 25 190 125 V300 Z" fill="#F5F0E6" />
              <path d="M120 105 L150 145 L120 185 L90 145 Z" fill="#8B4D32" />
              <path d="M120 125 L136 145 L120 165 L104 145 Z" fill="#D6B77A" />
              <rect x="50" y="250" width="140" height="8" fill="#D6B77A" />
            </svg>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="conteneur">
          <h2>Nos catégories</h2>
          <div className="grille-categories">
            {categories.map((categorie) => (
              <button
                key={categorie}
                type="button"
                className="carte-categorie"
                onClick={() => navigate('/boutique', { state: { categorie } })}
              >
                <ProductImage categorie={categorie} nom={categorie} />
                <h3>{categorie}</h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-claire">
        <div className="conteneur">
          <h2>Nos best-sellers</h2>
          <div className="grille-produits">
            {bestSellers.map((produit) => (
              <ProductCard key={produit.id} produit={produit} />
            ))}
          </div>
        </div>
      </section>

      <section id="artisanat" className="section artisanat">
        <div className="conteneur">
          <span className="etiquette etiquette-or">Savoir-faire</span>
          <h2>Notre artisanat</h2>
          <p>
            Chaque pièce est réalisée par des artisans marocains qui perpétuent des techniques
            transmises de génération en génération : tournage de la terre, tissage de la laine,
            travail de l’argent et tressage des fibres naturelles.
          </p>
          <button type="button" className="btn btn-or" onClick={allerVersApropos}>
            En savoir plus
          </button>
        </div>
      </section>

      <section id="apropos" className="section">
        <div className="conteneur apropos">
          <h2>À propos</h2>
          <p>
            Amazigh Craft est un projet universitaire qui met en valeur l’artisanat marocain et
            amazigh à travers une expérience d’achat moderne, simple et claire. Les produits,
            les prix et les coordonnées affichés sont des données de démonstration.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
