import ProductImage from './ProductImage';
import QuantitySelector from './QuantitySelector';
import { formatMAD } from '../utils/format';

function CartItem({ article, onRemove, onQuantityChange }) {
  return (
    <div className="article-panier">
      <div className="article-image">
        <ProductImage categorie={article.categorie} nom={article.nom} />
      </div>
      <div className="article-infos">
        <h3>{article.nom}</h3>
        <p>{article.materiau}</p>
        <p className="prix">{formatMAD(article.prix)}</p>
      </div>
      <QuantitySelector
        valeur={article.quantite}
        onDecrease={() => onQuantityChange(article.id, article.quantite - 1)}
        onIncrease={() => onQuantityChange(article.id, article.quantite + 1)}
      />
      <p className="article-soustotal">{formatMAD(article.prix * article.quantite)}</p>
      <button type="button" className="lien-supprimer" onClick={() => onRemove(article.id)}>
        Supprimer
      </button>
    </div>
  );
}

export default CartItem;
