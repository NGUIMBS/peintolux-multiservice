import React, { createContext, useState, useMemo, useContext, ReactNode, useCallback } from 'react';

// 1. Définir la "forme" des données du contexte
interface LanguageContextType {
  language: 'fr' | 'en';
  toggleLanguage: () => void;
  setLanguage: (language: 'fr' | 'en') => void;
}

// 2. Créer le contexte
// La valeur par défaut `undefined` est utile pour s'assurer que le hook est utilisé
// à l'intérieur du Provider.
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// 3. Créer le composant Provider
interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguage] = useState<'fr' | 'en'>(() => {
    const storedLang = localStorage.getItem('peintolux-language');
    // S'assure que la langue stockée est valide, sinon utilise 'fr' par défaut
    return (storedLang === 'fr' || storedLang === 'en') ? storedLang : 'fr';
  });

  // useCallback pour que la fonction ne soit pas recréée à chaque rendu
  const toggleLanguage = useCallback(() => {
    setLanguage(prevLang => {
      const newLang = prevLang === 'fr' ? 'en' : 'fr';
      localStorage.setItem('peintolux-language', newLang);
      return newLang;
    });
  }, []);

  // useMemo pour optimiser: le contexte ne sera recréé que si `language` ou `toggleLanguage` change.
  const value = useMemo(() => ({ language, toggleLanguage, setLanguage }), [language, toggleLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

// 4. Créer le hook personnalisé pour consommer le contexte
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};