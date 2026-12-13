import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import { formatMAD } from '../utils/format';

function ProductCard({ produit }) {
  return (
    <article className="carte-produit">
      <Link to={`/produit/${produit.id}`} className="produit-image">
        <ProductImage categorie={produit.categorie} nom={produit.nom} />
      </Link>
      <div className="carte-corps">
        <span className="etiquette">{produit.categorie}</span>
        <h3>{produit.nom}</h3>
        <p className="prix">{formatMAD(produit.prix)}</p>
        <Link to={`/produit/${produit.id}`} className="btn btn-secondaire">
          Voir le détail
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
