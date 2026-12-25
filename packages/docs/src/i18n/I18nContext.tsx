import React, { createContext, useContext, useState, useEffect } from 'react';
import { SupportedLang, TranslationDictionary, translations } from './translations';

interface I18nContextType {
  lang: SupportedLang;
  setLang: (lang: SupportedLang) => void;
  t: TranslationDictionary;
}

const I18nContext = createContext<I18nContextType>({
  lang: 'en',
  setLang: () => {},
  t: translations.en,
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<SupportedLang>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('asharyu-lang') as SupportedLang;
    if (savedLang && ['en', 'ko', 'zh-TW', 'ja'].includes(savedLang)) {
      setLangState(savedLang);
      document.documentElement.lang = savedLang;
    } else {
      // Default to English as requested
      setLangState('en');
      document.documentElement.lang = 'en';
    }
  }, []);

  const setLang = (newLang: SupportedLang) => {
    setLangState(newLang);
    localStorage.setItem('asharyu-lang', newLang);
    document.documentElement.lang = newLang;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang] || translations.en }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => useContext(I18nContext);
