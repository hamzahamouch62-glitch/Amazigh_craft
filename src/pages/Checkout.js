import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField';
import OrderSummary from '../components/OrderSummary';

const pays = ['Maroc', 'France', 'Espagne', 'Belgique', 'Autre'];

const donneesInitiales = {
  prenom: '',
  nom: '',
  email: '',
  telephone: '',
  pays: 'Maroc',
  ville: '',
  adresse: '',
  codePostal: '',
  paiement: 'livraison'
};

const validateForm = (data) => {
  const tempErrors = {};

  if (!data.prenom.trim()) tempErrors.prenom = 'Le prénom est requis.';
  if (!data.nom.trim()) tempErrors.nom = 'Le nom est requis.';

  if (!data.email.trim()) {
    tempErrors.email = 'L’e-mail est requis.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    tempErrors.email = 'Format invalide.';
  }

  if (!data.telephone.trim()) {
    tempErrors.telephone = 'Le téléphone est requis.';
  } else if (!/^\+?[0-9\s]{8,15}$/.test(data.telephone)) {
    tempErrors.telephone = 'Numéro invalide (8 à 15 chiffres).';
  }

  if (!data.ville.trim()) tempErrors.ville = 'La ville est requise.';
  if (!data.adresse.trim()) tempErrors.adresse = 'L’adresse est requise.';

  if (!data.codePostal.trim()) {
    tempErrors.codePostal = 'Le code postal est requis.';
  } else if (!/^[0-9]{4,6}$/.test(data.codePostal)) {
    tempErrors.codePostal = 'Code postal invalide.';
  }

  return tempErrors;
};

function Checkout({ panier, sousTotal, livraison, total, viderPanier }) {
  const [formData, setFormData] = useState(donneesInitiales);
  const [errors, setErrors] = useState({});
  const [commande, setCommande] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationResults = validateForm(formData);
    setErrors(validationResults);

    if (Object.keys(validationResults).length === 0) {
      setCommande({ numero: 'AC-2026-0001', email: formData.email });
      viderPanier();
      setFormData(donneesInitiales);
    }
  };

  if (commande) {
    return (
      <div className="conteneur confirmation">
        <h1>Merci pour votre commande !</h1>
        <p>Un récapitulatif de démonstration serait envoyé à {commande.email}.</p>
        <p className="numero-commande">Numéro de commande : {commande.numero}</p>
        <p className="note">Simulation uniquement. Aucun paiement réel n’a été effectué.</p>
        <Link to="/boutique" className="btn btn-primaire">
          Continuer mes achats
        </Link>
      </div>
    );
  }

  if (panier.length === 0) {
    return (
      <div className="conteneur vide">
        <h1>Finaliser la commande</h1>
        <p>Votre panier est vide. Ajoutez des produits avant de passer commande.</p>
        <Link to="/boutique" className="btn btn-primaire">
          Continuer mes achats
        </Link>
      </div>
    );
  }

  return (
    <div className="page-commande">
      <div className="conteneur">
        <div className="titre-page">
          <h1>Finaliser la commande</h1>
        </div>

        <form className="commande-grille" onSubmit={handleSubmit} noValidate>
          <div className="commande-champs">
            <section className="groupe">
              <h2>Informations personnelles</h2>
              <div className="champs-2">
                <FormField label="Prénom" name="prenom" value={formData.prenom} error={errors.prenom} onChange={handleChange} />
                <FormField label="Nom" name="nom" value={formData.nom} error={errors.nom} onChange={handleChange} />
                <FormField label="E-mail" name="email" type="email" value={formData.email} error={errors.email} onChange={handleChange} />
                <FormField label="Téléphone" name="telephone" type="tel" value={formData.telephone} error={errors.telephone} onChange={handleChange} />
              </div>
            </section>

            <section className="groupe">
              <h2>Adresse de livraison</h2>
              <div className="champs-2">
                <FormField label="Pays" name="pays" value={formData.pays} onChange={handleChange} options={pays} />
                <FormField label="Ville" name="ville" value={formData.ville} error={errors.ville} onChange={handleChange} />
                <FormField label="Adresse" name="adresse" value={formData.adresse} error={errors.adresse} onChange={handleChange} />
                <FormField label="Code postal" name="codePostal" value={formData.codePostal} error={errors.codePostal} onChange={handleChange} />
              </div>
            </section>

            <section className="groupe">
              <h2>Mode de paiement (simulé)</h2>
              <label className={formData.paiement === 'livraison' ? 'option-paiement choisie' : 'option-paiement'}>
                <input
                  type="radio"
                  name="paiement"
                  value="livraison"
                  checked={formData.paiement === 'livraison'}
                  onChange={handleChange}
                />
                Paiement à la livraison
              </label>
              <label className={formData.paiement === 'carte' ? 'option-paiement choisie' : 'option-paiement'}>
                <input
                  type="radio"
                  name="paiement"
                  value="carte"
                  checked={formData.paiement === 'carte'}
                  onChange={handleChange}
                />
                Carte bancaire (simulée)
              </label>
            </section>
          </div>

          <OrderSummary
            titre="Votre commande"
            articles={panier}
            sousTotal={sousTotal}
            livraison={livraison}
            total={total}
          >
            <button type="submit" className="btn btn-primaire btn-plein">
              Confirmer la commande
            </button>
            <p className="note">Simulation uniquement. Aucun paiement réel n’est effectué.</p>
          </OrderSummary>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
