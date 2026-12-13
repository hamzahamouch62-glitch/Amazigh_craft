import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import { formatMAD } from '../utils/format';
import { useLanguage } from '../context/LanguageContext';

function ProductCard({ produit }) {
  const { t, trCategory, trProduct } = useLanguage();
  const produitTraduit = trProduct(produit);

  return (
    <article className="carte-produit">
      <Link to={`/produit/${produit.id}`} className="produit-image">
        <ProductImage image={produit.image} categorie={produit.categorie} nom={produitTraduit.nom} />
      </Link>
      <div className="carte-corps">
        <span className="etiquette">{trCategory(produit.categorie)}</span>
        <h3>{produitTraduit.nom}</h3>
        <p className="prix">{formatMAD(produit.prix)}</p>
        <Link to={`/produit/${produit.id}`} className="btn btn-secondaire">
          {t.product.viewDetails}
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
