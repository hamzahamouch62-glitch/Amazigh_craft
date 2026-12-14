import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import { categories, produits } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import heroPhoto from '../assets/photos/hero.jpg';
import poteriePhoto from '../assets/photos/atelier-pottery.jpg';
import tapisPhoto from '../assets/photos/atelier-weaving.jpg';
import bijouxPhoto from '../assets/photos/p3-main.jpg';
import paniersPhoto from '../assets/photos/p4-main.jpg';
import decoPhoto from '../assets/photos/p11-main.jpg';
import tenuesPhoto from '../assets/photos/p14-main.jpg';

const imagesCategories = {
  Poterie: poteriePhoto,
  Tapis: tapisPhoto,
  Bijoux: bijouxPhoto,
  Paniers: paniersPhoto,
  Décoration: decoPhoto,
  Tenues: tenuesPhoto
};

function Home() {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const { t, trCategory } = useLanguage();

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
        <img className="hero-fond" src={heroPhoto} alt={t.home.heroImgAlt} />
        <div className="conteneur hero-contenu">
          <span className="etiquette etiquette-or">{t.home.eyebrow}</span>
          <h1>{t.home.heroTitle}</h1>
          <p>{t.home.heroDesc}</p>
          <ul className="hero-mots">
            {categories.map((categorie) => (
              <li key={categorie}>
                <button type="button" onClick={() => navigate('/boutique', { state: { categorie } })}>
                  {trCategory(categorie)}
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-or" onClick={() => navigate('/boutique')}>
            {t.home.heroCta}
          </button>
        </div>
      </section>

      <section className="section">
        <div className="conteneur">
          <h2>{t.home.categoriesTitle}</h2>
          <div className="grille-categories">
            {categories.map((categorie) => (
              <button
                key={categorie}
                type="button"
                className="carte-categorie"
                onClick={() => navigate('/boutique', { state: { categorie } })}
              >
                <ProductImage
                  image={imagesCategories[categorie]}
                  categorie={categorie}
                  nom={trCategory(categorie)}
                />
                <h3>{trCategory(categorie)}</h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-claire">
        <div className="conteneur">
          <h2>{t.home.bestSellersTitle}</h2>
          <div className="grille-produits">
            {bestSellers.map((produit) => (
              <ProductCard key={produit.id} produit={produit} />
            ))}
          </div>
        </div>
      </section>

      <section id="artisanat" className="section artisanat">
        <div className="conteneur">
          <span className="etiquette etiquette-or">{t.home.craftEyebrow}</span>
          <h2>{t.home.craftTitle}</h2>
          <p>{t.home.craftDesc}</p>
          <button type="button" className="btn btn-or" onClick={allerVersApropos}>
            {t.home.craftCta}
          </button>
        </div>
      </section>

      <section id="apropos" className="section">
        <div className="conteneur apropos">
          <h2>{t.home.aboutTitle}</h2>
          <p>{t.home.aboutDesc}</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
