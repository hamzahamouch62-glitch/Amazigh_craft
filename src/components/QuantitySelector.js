function QuantitySelector({ valeur, onIncrease, onDecrease }) {
  return (
    <div className="quantite">
      <button type="button" onClick={onDecrease} disabled={valeur <= 1} aria-label="Diminuer la quantité">
        −
      </button>
      <span>{valeur}</span>
      <button type="button" onClick={onIncrease} aria-label="Augmenter la quantité">
        +
      </button>
    </div>
  );
}

export default QuantitySelector;
