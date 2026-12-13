import { useLanguage } from '../context/LanguageContext';

function QuantitySelector({ valeur, onIncrease, onDecrease }) {
  const { t } = useLanguage();

  return (
    <div className="quantite">
      <button type="button" onClick={onDecrease} disabled={valeur <= 1} aria-label={t.product.decreaseQty}>
        −
      </button>
      <span>{valeur}</span>
      <button type="button" onClick={onIncrease} aria-label={t.product.increaseQty}>
        +
      </button>
    </div>
  );
}

export default QuantitySelector;
