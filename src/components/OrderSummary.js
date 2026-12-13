import { formatMAD } from '../utils/format';
import { useLanguage } from '../context/LanguageContext';

function OrderSummary({ titre, articles, sousTotal, livraison, total, children }) {
  const { t, trProduct } = useLanguage();

  return (
    <aside className="recap">
      <h2>{titre}</h2>
      {articles && (
        <ul className="recap-articles">
          {articles.map((article) => (
            <li key={article.id}>
              <span>
                {trProduct(article).nom} × {article.quantite}
              </span>
              <span>{formatMAD(article.prix * article.quantite)}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="recap-ligne">
        <span>{t.cart.subtotal}</span>
        <span>{formatMAD(sousTotal)}</span>
      </div>
      <div className="recap-ligne">
        <span>{t.cart.shipping}</span>
        <span>{formatMAD(livraison)}</span>
      </div>
      <div className="recap-ligne recap-total">
        <span>{t.cart.total}</span>
        <span>{formatMAD(total)}</span>
      </div>
      {children}
    </aside>
  );
}

export default OrderSummary;
