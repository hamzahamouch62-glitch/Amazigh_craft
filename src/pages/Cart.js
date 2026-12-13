import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';
import OrderSummary from '../components/OrderSummary';

function Cart({ panier, changerQuantite, supprimerArticle, sousTotal, livraison, total }) {
  const navigate = useNavigate();

  if (panier.length === 0) {
    return (
      <div className="conteneur vide">
        <h1>Mon panier</h1>
        <p>Votre panier est vide.</p>
        <Link to="/boutique" className="btn btn-primaire">
          Continuer mes achats
        </Link>
      </div>
    );
  }

  return (
    <div className="page-panier">
      <div className="conteneur">
        <div className="titre-page">
          <h1>Mon panier</h1>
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
              ← Continuer mes achats
            </Link>
          </div>

          <OrderSummary
            titre="Récapitulatif"
            sousTotal={sousTotal}
            livraison={livraison}
            total={total}
          >
            <button type="button" className="btn btn-primaire btn-plein" onClick={() => navigate('/commande')}>
              Passer à la commande
            </button>
          </OrderSummary>
        </div>
      </div>
    </div>
  );
}

export default Cart;
