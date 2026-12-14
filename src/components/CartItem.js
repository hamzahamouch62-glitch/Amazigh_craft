import ProductImage from './ProductImage';
import QuantitySelector from './QuantitySelector';
import { formatMAD } from '../utils/format';
import { produits } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

function CartItem({ article, onRemove, onQuantityChange }) {
  const { t, trProduct } = useLanguage();
  const produitSource = produits.find((p) => p.id === article.id);
  const articleTraduit = trProduct(article);
  const image = produitSource?.image || article.image;

  return (
    <div className="article-panier">
      <div className="article-image">
        <ProductImage image={image} categorie={article.categorie} nom={articleTraduit.nom} />
      </div>
      <div className="article-infos">
        <h3>{articleTraduit.nom}</h3>
        <p>{articleTraduit.materiau}</p>
        <p className="prix">{formatMAD(article.prix)}</p>
      </div>
      <QuantitySelector
        valeur={article.quantite}
        onDecrease={() => onQuantityChange(article.id, article.quantite - 1)}
        onIncrease={() => onQuantityChange(article.id, article.quantite + 1)}
      />
      <p className="article-soustotal">{formatMAD(article.prix * article.quantite)}</p>
      <button type="button" className="lien-supprimer" onClick={() => onRemove(article.id)}>
        {t.cart.remove}
      </button>
    </div>
  );
}

export default CartItem;
