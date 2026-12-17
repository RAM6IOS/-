import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'ar' | 'fr';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (ar: string, fr: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'atelier_lang';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'fr' || saved === 'ar') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'ar';
  });

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const setLang = (nextLang: Lang) => {
    setLangState(nextLang);
  };

  const t = (ar: string, fr: string) => (lang === 'ar' ? ar : fr);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
