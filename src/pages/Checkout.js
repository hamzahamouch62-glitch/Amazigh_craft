import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField';
import OrderSummary from '../components/OrderSummary';
import { useLanguage } from '../context/LanguageContext';
import { countryLabels } from '../data/translations';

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

const validateForm = (data, err) => {
  const tempErrors = {};

  if (!data.prenom.trim()) tempErrors.prenom = err.firstName;
  if (!data.nom.trim()) tempErrors.nom = err.lastName;

  if (!data.email.trim()) {
    tempErrors.email = err.emailReq;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    tempErrors.email = err.emailInvalid;
  }

  if (!data.telephone.trim()) {
    tempErrors.telephone = err.phoneReq;
  } else if (!/^\+?[0-9\s]{8,15}$/.test(data.telephone)) {
    tempErrors.telephone = err.phoneInvalid;
  }

  if (!data.ville.trim()) tempErrors.ville = err.city;
  if (!data.adresse.trim()) tempErrors.adresse = err.address;

  if (!data.codePostal.trim()) {
    tempErrors.codePostal = err.postalReq;
  } else if (!/^[0-9]{4,6}$/.test(data.codePostal)) {
    tempErrors.codePostal = err.postalInvalid;
  }

  return tempErrors;
};

function Checkout({ panier, sousTotal, livraison, total, viderPanier }) {
  const { langue, t } = useLanguage();
  const pays = countryLabels[langue] || countryLabels.FR;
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
    const validationResults = validateForm(formData, t.checkout.errors);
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
        <h1>{t.checkout.thankYou}</h1>
        <p>{t.checkout.demoEmailSent} {commande.email}.</p>
        <p className="numero-commande">{t.checkout.orderNumber} {commande.numero}</p>
        <p className="note">{t.checkout.simulationNote}</p>
        <Link to="/boutique" className="btn btn-primaire">
          {t.cart.continueShopping}
        </Link>
      </div>
    );
  }

  if (panier.length === 0) {
    return (
      <div className="conteneur vide">
        <h1>{t.checkout.title}</h1>
        <p>{t.checkout.emptyDesc}</p>
        <Link to="/boutique" className="btn btn-primaire">
          {t.cart.continueShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className="page-commande">
      <div className="conteneur">
        <div className="titre-page">
          <h1>{t.checkout.title}</h1>
        </div>

        <form className="commande-grille" onSubmit={handleSubmit} noValidate>
          <div className="commande-champs">
            <section className="groupe">
              <h2>{t.checkout.personalInfo}</h2>
              <div className="champs-2">
                <FormField label={t.checkout.firstName} name="prenom" value={formData.prenom} error={errors.prenom} onChange={handleChange} />
                <FormField label={t.checkout.lastName} name="nom" value={formData.nom} error={errors.nom} onChange={handleChange} />
                <FormField label={t.checkout.email} name="email" type="email" value={formData.email} error={errors.email} onChange={handleChange} />
                <FormField label={t.checkout.phone} name="telephone" type="tel" value={formData.telephone} error={errors.telephone} onChange={handleChange} />
              </div>
            </section>

            <section className="groupe">
              <h2>{t.checkout.shippingAddress}</h2>
              <div className="champs-2">
                <FormField label={t.checkout.country} name="pays" value={formData.pays} onChange={handleChange} options={pays} />
                <FormField label={t.checkout.city} name="ville" value={formData.ville} error={errors.ville} onChange={handleChange} />
                <FormField label={t.checkout.address} name="adresse" value={formData.adresse} error={errors.adresse} onChange={handleChange} />
                <FormField label={t.checkout.postalCode} name="codePostal" value={formData.codePostal} error={errors.codePostal} onChange={handleChange} />
              </div>
            </section>

            <section className="groupe">
              <h2>{t.checkout.paymentMethod}</h2>
              <label className={formData.paiement === 'livraison' ? 'option-paiement choisie' : 'option-paiement'}>
                <input
                  type="radio"
                  name="paiement"
                  value="livraison"
                  checked={formData.paiement === 'livraison'}
                  onChange={handleChange}
                />
                {t.checkout.cashOnDelivery}
              </label>
              <label className={formData.paiement === 'carte' ? 'option-paiement choisie' : 'option-paiement'}>
                <input
                  type="radio"
                  name="paiement"
                  value="carte"
                  checked={formData.paiement === 'carte'}
                  onChange={handleChange}
                />
                {t.checkout.cardSimulated}
              </label>
            </section>
          </div>

          <OrderSummary
            titre={t.checkout.orderSummary}
            articles={panier}
            sousTotal={sousTotal}
            livraison={livraison}
            total={total}
          >
            <button type="submit" className="btn btn-primaire btn-plein">
              {t.checkout.confirmOrder}
            </button>
            <p className="note">{t.checkout.simulationNote}</p>
          </OrderSummary>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
