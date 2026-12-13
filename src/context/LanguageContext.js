import { createContext, useContext } from 'react';
import { translations, categoryLabels, productTranslations } from '../data/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ langue, setLangue, children }) {
  const t = translations[langue] || translations.FR;

  const trCategory = (categorie) => {
    const map = categoryLabels[langue] || categoryLabels.FR;
    return map[categorie] || categorie;
  };

  const trProduct = (produit) => {
    if (!produit || langue === 'FR') return produit;
    const translated = productTranslations[langue]?.[produit.id];
    if (!translated) return produit;
    return {
      ...produit,
      ...translated
    };
  };

  return (
    <LanguageContext.Provider value={{ langue, setLangue, t, trCategory, trProduct }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
