import { useLanguage } from '../context/LanguageContext';

function CategoryChips({ categories, active, onSelect }) {
  const { trCategory } = useLanguage();

  return (
    <div className="chips">
      {['Tous', ...categories].map((categorie) => (
        <button
          key={categorie}
          type="button"
          className={active === categorie ? 'chip actif' : 'chip'}
          onClick={() => onSelect(categorie)}
        >
          {trCategory(categorie)}
        </button>
      ))}
    </div>
  );
}

export default CategoryChips;
