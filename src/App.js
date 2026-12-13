import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import NotFound from './pages/NotFound';

const LIVRAISON_DEMO = 50;

function lirePanierSauvegarde() {
  try {
    const sauvegarde = localStorage.getItem('amazigh-craft-panier');
    return sauvegarde ? JSON.parse(sauvegarde) : [];
  } catch (erreur) {
    return [];
  }
}

function lireLangueSauvegardee() {
  try {
    const sauvegarde = localStorage.getItem('amazigh-craft-langue');
    return ['FR', 'EN', 'AR'].includes(sauvegarde) ? sauvegarde : 'FR';
  } catch (erreur) {
    return 'FR';
  }
}

function App() {
  const [panier, setPanier] = useState(lirePanierSauvegarde);
  const [langue, setLangue] = useState(lireLangueSauvegardee);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    try {
      localStorage.setItem('amazigh-craft-panier', JSON.stringify(panier));
    } catch (erreur) {
      console.error(erreur);
    }
  }, [panier]);

  useEffect(() => {
    document.documentElement.lang = langue.toLowerCase();
    document.documentElement.dir = langue === 'AR' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('amazigh-craft-langue', langue);
    } catch (erreur) {
      console.error(erreur);
    }
  }, [langue]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  const ajouterAuPanier = (produit, quantite) => {
    setPanier((precedent) => {
      const existe = precedent.find((article) => article.id === produit.id);
      if (existe) {
        return precedent.map((article) =>
          article.id === produit.id
            ? { ...article, quantite: article.quantite + quantite }
            : article
        );
      }
      return [...precedent, { ...produit, quantite }];
    });
  };

  const changerQuantite = (id, quantite) => {
    if (quantite < 1) return;
    setPanier((precedent) =>
      precedent.map((article) =>
        article.id === id ? { ...article, quantite } : article
      )
    );
  };

  const supprimerArticle = (id) => {
    setPanier((precedent) => precedent.filter((article) => article.id !== id));
  };

  const viderPanier = () => {
    setPanier([]);
  };

  const nombreArticles = panier.reduce((total, article) => total + article.quantite, 0);
  const sousTotal = panier.reduce((total, article) => total + article.prix * article.quantite, 0);
  const livraison = panier.length > 0 ? LIVRAISON_DEMO : 0;
  const total = sousTotal + livraison;

  return (
    <LanguageProvider langue={langue} setLangue={setLangue}>
      <div className="App">
        <Header nombreArticles={nombreArticles} langue={langue} setLangue={setLangue} />
      <main className="contenu-principal">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/boutique" element={<Shop />} />
          <Route
            path="/produit/:id"
            element={<ProductDetails ajouterAuPanier={ajouterAuPanier} />}
          />
          <Route
            path="/panier"
            element={
              <Cart
                panier={panier}
                changerQuantite={changerQuantite}
                supprimerArticle={supprimerArticle}
                sousTotal={sousTotal}
                livraison={livraison}
                total={total}
              />
            }
          />
          <Route
            path="/commande"
            element={
              <Checkout
                panier={panier}
                sousTotal={sousTotal}
                livraison={livraison}
                total={total}
                viderPanier={viderPanier}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
