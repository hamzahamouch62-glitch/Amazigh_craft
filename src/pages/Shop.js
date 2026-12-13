import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import CategoryChips from '../components/CategoryChips';
import ProductCard from '../components/ProductCard';
import { categories, produits } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

const materiaux = [...new Set(produits.map((produit) => produit.materiau))];

function correspondAuPrix(prix, tranche) {
  if (tranche === 'moins500') return prix < 500;
  if (tranche === '500-1000') return prix >= 500 && prix <= 1000;
  if (tranche === 'plus1000') return prix > 1000;
  return true;
}

function Shop() {
  const location = useLocation();
  const { langue, t, trCategory, trProduct } = useLanguage();
  const [recherche, setRecherche] = useState('');
  const [categorie, setCategorie] = useState(
    location.state && location.state.categorie ? location.state.categorie : 'Tous'
  );
  const [prix, setPrix] = useState('tous');
  const [materiau, setMateriau] = useState('Tous');
  const [tri, setTri] = useState('defaut');

  const produitsFiltres = produits
    .filter((produit) => {
      const nomTraduit = trProduct(produit).nom.toLowerCase();
      const q = recherche.trim().toLowerCase();
      return nomTraduit.includes(q) || produit.nom.toLowerCase().includes(q);
    })
    .filter((produit) => categorie === 'Tous' || produit.categorie === categorie)
    .filter((produit) => correspondAuPrix(produit.prix, prix))
    .filter((produit) => materiau === 'Tous' || produit.materiau === materiau)
    .sort((a, b) => {
      if (tri === 'prix-croissant') return a.prix - b.prix;
      if (tri === 'prix-decroissant') return b.prix - a.prix;
      if (tri === 'nom') return trProduct(a).nom.localeCompare(trProduct(b).nom, langue.toLowerCase());
      return a.id - b.id;
    });

  const reinitialiserFiltres = () => {
    setRecherche('');
    setCategorie('Tous');
    setPrix('tous');
    setMateriau('Tous');
    setTri('defaut');
  };

  return (
    <div className="page-boutique">
      <div className="conteneur">
        <div className="titre-page">
          <h1>{t.shop.title}</h1>
          <p>{t.shop.subtitle}</p>
        </div>

        <SearchBar valeur={recherche} onChange={(e) => setRecherche(e.target.value)} />
        <CategoryChips categories={categories} active={categorie} onSelect={setCategorie} />

        <div className="filtres">
          <select
            className="champ-saisie filtre"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            aria-label={t.shop.categoryAria}
          >
            <option value="Tous">{t.shop.categoryAll}</option>
            {categories.map((nom) => (
              <option key={nom} value={nom}>
                {trCategory(nom)}
              </option>
            ))}
          </select>

          <select
            className="champ-saisie filtre"
            value={prix}
            onChange={(e) => setPrix(e.target.value)}
            aria-label={t.shop.priceAria}
          >
            <option value="tous">{t.shop.priceAll}</option>
            <option value="moins500">{t.shop.priceUnder500}</option>
            <option value="500-1000">{t.shop.price500to1000}</option>
            <option value="plus1000">{t.shop.priceOver1000}</option>
          </select>

          <select
            className="champ-saisie filtre"
            value={materiau}
            onChange={(e) => setMateriau(e.target.value)}
            aria-label={t.shop.materialAria}
          >
            <option value="Tous">{t.shop.materialAll}</option>
            {materiaux.map((nom) => (
              <option key={nom} value={nom}>
                {trProduct(produits.find((p) => p.materiau === nom)).materiau}
              </option>
            ))}
          </select>

          <button type="button" className="btn btn-secondaire" onClick={reinitialiserFiltres}>
            {t.shop.resetFilters}
          </button>
        </div>

        <div className="barre-resultats">
          <p>
            {produitsFiltres.length}{' '}
            {produitsFiltres.length > 1 ? t.shop.productPlural : t.shop.productSingular}
          </p>
          <select
            className="champ-saisie filtre"
            value={tri}
            onChange={(e) => setTri(e.target.value)}
            aria-label={t.shop.sortAria}
          >
            <option value="defaut">{t.shop.sortDefault}</option>
            <option value="prix-croissant">{t.shop.sortPriceAsc}</option>
            <option value="prix-decroissant">{t.shop.sortPriceDesc}</option>
            <option value="nom">{t.shop.sortName}</option>
          </select>
        </div>

        {produitsFiltres.length > 0 ? (
          <div className="grille-produits">
            {produitsFiltres.map((produit) => (
              <ProductCard key={produit.id} produit={produit} />
            ))}
          </div>
        ) : (
          <div className="vide">
            <h2>{t.shop.noResultsTitle}</h2>
            <p>{t.shop.noResultsDesc}</p>
            <button type="button" className="btn btn-primaire" onClick={reinitialiserFiltres}>
              {t.shop.resetFilters}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Shop;
