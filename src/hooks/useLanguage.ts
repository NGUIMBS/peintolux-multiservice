import { useState, useEffect } from 'react';

export type Language = 'fr' | 'en';

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('peintolux-language');
    return (saved as Language) || 'fr';
  });

  useEffect(() => {
    localStorage.setItem('peintolux-language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'fr' ? 'en' : 'fr');
  };

  return { language, setLanguage, toggleLanguage };
};