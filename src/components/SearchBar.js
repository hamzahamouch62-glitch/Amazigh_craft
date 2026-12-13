import { useLanguage } from '../context/LanguageContext';

function SearchBar({ valeur, onChange }) {
  const { t } = useLanguage();

  return (
    <div className="recherche">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </svg>
      <input
        type="text"
        value={valeur}
        onChange={onChange}
        placeholder={t.shop.searchPlaceholder}
        aria-label={t.shop.searchAria}
      />
    </div>
  );
}

export default SearchBar;
