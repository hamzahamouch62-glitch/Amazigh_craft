import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import QuantitySelector from '../components/QuantitySelector';
import { produits } from '../data/products';
import { formatMAD } from '../utils/format';

function ProductDetails({ ajouterAuPanier }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantite, setQuantite] = useState(1);

  useEffect(() => {
    setQuantite(1);
  }, [id]);

  const produit = produits.find((element) => element.id === Number(id));

  if (!produit) {
    return (
      <div className="conteneur vide">
        <h1>Produit introuvable</h1>
        <p>Ce produit n’existe pas ou n’est plus disponible.</p>
        <Link to="/boutique" className="btn btn-primaire">
          Retour à la boutique
        </Link>
      </div>
    );
  }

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
        <nav className="fil-ariane" aria-label="Fil d’Ariane">
          <Link to="/">Accueil</Link> &gt; <Link to="/boutique">Boutique</Link> &gt; <span>{produit.nom}</span>
        </nav>

        <div className="fiche-grille">
          <div className="fiche-visuel">
            <ProductImage categorie={produit.categorie} nom={produit.nom} />
          </div>

          <div className="fiche-infos">
            <span className="etiquette">{produit.categorie}</span>
            <h1>{produit.nom}</h1>
            <p className="prix prix-grand">{formatMAD(produit.prix)}</p>
            <p>{produit.description}</p>

            <dl className="meta">
              <div>
                <dt>Matériau</dt>
                <dd>{produit.materiau}</dd>
              </div>
              <div>
                <dt>Origine</dt>
                <dd>{produit.origine}</dd>
              </div>
            </dl>

            <QuantitySelector
              valeur={quantite}
              onDecrease={() => setQuantite(quantite - 1)}
              onIncrease={() => setQuantite(quantite + 1)}
            />

            <div className="actions">
              <button type="button" className="btn btn-primaire" onClick={handleAjouter}>
                Ajouter au panier
              </button>
              <button type="button" className="btn btn-secondaire" onClick={() => navigate('/boutique')}>
                Retour à la boutique
              </button>
            </div>
            <p className="note">Produit de démonstration.</p>
          </div>
        </div>

        <div className="blocs-details">
          <div className="bloc">
            <h3>Dimensions</h3>
            <p>{produit.dimensions}</p>
          </div>
          <div className="bloc">
            <h3>Matériaux et entretien</h3>
            <p>{produit.materiau}. {produit.entretien}</p>
          </div>
          <div className="bloc">
            <h3>Savoir-faire et origine</h3>
            <p>{produit.savoirFaire}</p>
          </div>
        </div>

        <section className="similaires">
          <h2>Produits similaires</h2>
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
