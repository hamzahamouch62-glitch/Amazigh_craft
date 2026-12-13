function CategoryChips({ categories, active, onSelect }) {
  return (
    <div className="chips">
      {['Tous', ...categories].map((categorie) => (
        <button
          key={categorie}
          type="button"
          className={active === categorie ? 'chip actif' : 'chip'}
          onClick={() => onSelect(categorie)}
        >
          {categorie}
        </button>
      ))}
    </div>
  );
}

export default CategoryChips;
