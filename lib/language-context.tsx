'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, languages, translations, Translations } from './i18n';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLang = localStorage.getItem('afghan-cuisine-lang') as Language;
    if (savedLang && languages.some(l => l.code === savedLang)) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('afghan-cuisine-lang', lang);
  };

  const currentLang = languages.find(l => l.code === language) || languages[0];
  const t = translations[language];

  useEffect(() => {
    if (mounted) {
      document.documentElement.dir = currentLang.dir;
      document.documentElement.lang = language;
    }
  }, [language, currentLang.dir, mounted]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir: currentLang.dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
