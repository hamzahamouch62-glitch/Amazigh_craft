import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import CategoryChips from '../components/CategoryChips';
import ProductCard from '../components/ProductCard';
import { categories, produits } from '../data/products';

const materiaux = [...new Set(produits.map((produit) => produit.materiau))];

function correspondAuPrix(prix, tranche) {
  if (tranche === 'moins500') return prix < 500;
  if (tranche === '500-1000') return prix >= 500 && prix <= 1000;
  if (tranche === 'plus1000') return prix > 1000;
  return true;
}

function Shop() {
  const location = useLocation();
  const [recherche, setRecherche] = useState('');
  const [categorie, setCategorie] = useState(
    location.state && location.state.categorie ? location.state.categorie : 'Tous'
  );
  const [prix, setPrix] = useState('tous');
  const [materiau, setMateriau] = useState('Tous');
  const [tri, setTri] = useState('defaut');

  const produitsFiltres = produits
    .filter((produit) => produit.nom.toLowerCase().includes(recherche.trim().toLowerCase()))
    .filter((produit) => categorie === 'Tous' || produit.categorie === categorie)
    .filter((produit) => correspondAuPrix(produit.prix, prix))
    .filter((produit) => materiau === 'Tous' || produit.materiau === materiau)
    .sort((a, b) => {
      if (tri === 'prix-croissant') return a.prix - b.prix;
      if (tri === 'prix-decroissant') return b.prix - a.prix;
      if (tri === 'nom') return a.nom.localeCompare(b.nom, 'fr');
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
          <h1>Boutique</h1>
          <p>Parcourez nos créations artisanales et trouvez la pièce qui vous ressemble.</p>
        </div>

        <SearchBar valeur={recherche} onChange={(e) => setRecherche(e.target.value)} />
        <CategoryChips categories={categories} active={categorie} onSelect={setCategorie} />

        <div className="filtres">
          <select
            className="champ-saisie filtre"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            aria-label="Catégorie"
          >
            <option value="Tous">Catégorie : toutes</option>
            {categories.map((nom) => (
              <option key={nom} value={nom}>
                {nom}
              </option>
            ))}
          </select>

          <select
            className="champ-saisie filtre"
            value={prix}
            onChange={(e) => setPrix(e.target.value)}
            aria-label="Prix"
          >
            <option value="tous">Prix : tous</option>
            <option value="moins500">Moins de 500 MAD</option>
            <option value="500-1000">500 à 1 000 MAD</option>
            <option value="plus1000">Plus de 1 000 MAD</option>
          </select>

          <select
            className="champ-saisie filtre"
            value={materiau}
            onChange={(e) => setMateriau(e.target.value)}
            aria-label="Matériau"
          >
            <option value="Tous">Matériau : tous</option>
            {materiaux.map((nom) => (
              <option key={nom} value={nom}>
                {nom}
              </option>
            ))}
          </select>

          <button type="button" className="btn btn-secondaire" onClick={reinitialiserFiltres}>
            Réinitialiser les filtres
          </button>
        </div>

        <div className="barre-resultats">
          <p>
            {produitsFiltres.length} produit{produitsFiltres.length > 1 ? 's' : ''}
          </p>
          <select
            className="champ-saisie filtre"
            value={tri}
            onChange={(e) => setTri(e.target.value)}
            aria-label="Trier par"
          >
            <option value="defaut">Trier par : pertinence</option>
            <option value="prix-croissant">Prix croissant</option>
            <option value="prix-decroissant">Prix décroissant</option>
            <option value="nom">Nom (A à Z)</option>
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
            <h2>Aucun résultat</h2>
            <p>Aucun produit ne correspond à votre recherche. Modifiez votre saisie ou vos filtres.</p>
            <button type="button" className="btn btn-primaire" onClick={reinitialiserFiltres}>
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Shop;
