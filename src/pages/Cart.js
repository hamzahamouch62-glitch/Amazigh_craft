import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';
import OrderSummary from '../components/OrderSummary';
import { useLanguage } from '../context/LanguageContext';

function Cart({ panier, changerQuantite, supprimerArticle, sousTotal, livraison, total }) {
  const navigate = useNavigate();
  const { t } = useLanguage();

  if (panier.length === 0) {
    return (
      <div className="conteneur vide">
        <h1>{t.cart.title}</h1>
        <p>{t.cart.empty}</p>
        <Link to="/boutique" className="btn btn-primaire">
          {t.cart.continueShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className="page-panier">
      <div className="conteneur">
        <div className="titre-page">
          <h1>{t.cart.title}</h1>
        </div>

        <div className="panier-grille">
          <div className="panier-liste">
            {panier.map((article) => (
              <CartItem
                key={article.id}
                article={article}
                onRemove={supprimerArticle}
                onQuantityChange={changerQuantite}
              />
            ))}
            <Link to="/boutique" className="lien-retour">
              ← {t.cart.continueShopping}
            </Link>
          </div>

          <OrderSummary
            titre={t.cart.summaryTitle}
            sousTotal={sousTotal}
            livraison={livraison}
            total={total}
          >
            <button type="button" className="btn btn-primaire btn-plein" onClick={() => navigate('/commande')}>
              {t.cart.checkoutCta}
            </button>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}

export default Cart;
