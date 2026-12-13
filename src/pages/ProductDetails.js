import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import QuantitySelector from '../components/QuantitySelector';
import { produits } from '../data/products';
import { formatMAD } from '../utils/format';
import { useLanguage } from '../context/LanguageContext';

function ProductDetails({ ajouterAuPanier }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, trCategory, trProduct } = useLanguage();
  const [quantite, setQuantite] = useState(1);

  useEffect(() => {
    setQuantite(1);
  }, [id]);

  const produit = produits.find((element) => element.id === Number(id));

  if (!produit) {
    return (
      <div className="conteneur vide">
        <h1>{t.product.notFoundTitle}</h1>
        <p>{t.product.notFoundDesc}</p>
        <Link to="/boutique" className="btn btn-primaire">
          {t.product.backToShop}
        </Link>
      </div>
    );
  }

  const produitTraduit = trProduct(produit);

  const similaires = produits
    .filter((element) => element.id !== produit.id)
    .sort((a, b) => Number(b.categorie === produit.categorie) - Number(a.categorie === produit.categorie))
    .slice(0, 4);

  const handleAjouter = () => {
    ajouterAuPanier(produit, quantite);
    navigate('/panier');
  };

  return (
    <div className="page-produit">
      <div className="conteneur">
        <nav className="fil-ariane" aria-label={t.product.breadcrumbAria}>
          <Link to="/">{t.nav.home}</Link> &gt; <Link to="/boutique">{t.nav.shop}</Link> &gt; <span>{produitTraduit.nom}</span>
        </nav>

        <div className="fiche-grille">
          <div className="fiche-visuel">
            <ProductImage image={produit.image} categorie={produit.categorie} nom={produitTraduit.nom} />
          </div>

          <div className="fiche-infos">
            <span className="etiquette">{trCategory(produit.categorie)}</span>
            <h1>{produitTraduit.nom}</h1>
            <p className="prix prix-grand">{formatMAD(produit.prix)}</p>
            <p>{produitTraduit.description}</p>

            <dl className="meta">
              <div>
                <dt>{t.product.material}</dt>
                <dd>{produitTraduit.materiau}</dd>
              </div>
              <div>
                <dt>{t.product.origin}</dt>
                <dd>{produitTraduit.origine}</dd>
              </div>
            </dl>

            <QuantitySelector
              valeur={quantite}
              onDecrease={() => setQuantite(quantite - 1)}
              onIncrease={() => setQuantite(quantite + 1)}
            />

            <div className="actions">
              <button type="button" className="btn btn-primaire" onClick={handleAjouter}>
                {t.product.addToCart}
              </button>
              <button type="button" className="btn btn-secondaire" onClick={() => navigate('/boutique')}>
                {t.product.backToShop}
              </button>
            </div>
            <p className="note">{t.product.demoNote}</p>
          </div>
        </div>

        <div className="blocs-details">
          <div className="bloc">
            <h3>{t.product.dimensions}</h3>
            <p>{produitTraduit.dimensions}</p>
          </div>
          <div className="bloc">
            <h3>{t.product.materialsCare}</h3>
            <p>{produitTraduit.materiau}. {produitTraduit.entretien}</p>
          </div>
          <div className="bloc">
            <h3>{t.product.craftOrigin}</h3>
            <p>{produitTraduit.savoirFaire}</p>
          </div>
        </div>

        <section className="similaires">
          <h2>{t.product.similarTitle}</h2>
          <div className="grille-produits">
            {similaires.map((element) => (
              <ProductCard key={element.id} produit={element} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProductDetails;
