import { formatMAD } from '../utils/format';

function OrderSummary({ titre, articles, sousTotal, livraison, total, children }) {
  return (
    <aside className="recap">
      <h2>{titre}</h2>
      {articles && (
        <ul className="recap-articles">
          {articles.map((article) => (
            <li key={article.id}>
              <span>
                {article.nom} × {article.quantite}
              </span>
              <span>{formatMAD(article.prix * article.quantite)}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="recap-ligne">
        <span>Sous-total</span>
        <span>{formatMAD(sousTotal)}</span>
      </div>
      <div className="recap-ligne">
        <span>Livraison (démo)</span>
        <span>{formatMAD(livraison)}</span>
      </div>
      <div className="recap-ligne recap-total">
        <span>Total</span>
        <span>{formatMAD(total)}</span>
      </div>
      {children}
    </aside>
  );
}

export default OrderSummary;
