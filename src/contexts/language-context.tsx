
"use client";

import type { Dispatch, SetStateAction, ReactNode } from 'react';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type Language = 'pt' | 'en';

interface Translations {
  [key: string]: string | Translations | string[] | Translations[];
}

interface LanguageContextType {
  language: Language;
  setLanguage: Dispatch<SetStateAction<Language>>;
  translations: Translations;
  t: (key: string, replacements?: Record<string, string>) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

async function loadTranslations(language: Language): Promise<Translations> {
  try {
    // Corrected path: Removed /public, it's implicit for static assets
    const fetchPath = `/locales/${language}/home.json?v=${new Date().getTime()}`;
    console.log(`LanguageContext: Attempting to load ${fetchPath}`);
    const response = await fetch(fetchPath);
    if (!response.ok) {
      console.error(`LanguageContext: Failed to load translations for ${language} from ${fetchPath}: ${response.statusText}`);
      return {};
    }
    const loadedData = await response.json();
    console.log(`LanguageContext: Successfully loaded translations for ${language}`, loadedData);
    return loadedData;
  } catch (error) {
    console.error(`LanguageContext: Error loading translations for ${language}:`, error);
    return {};
  }
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');
  const [translations, setTranslations] = useState<Translations>({});

  useEffect(() => {
    console.log(`LanguageProvider: Language state changed to "${language}". Fetching translations...`);
    loadTranslations(language).then(loadedTranslations => {
      console.log(`LanguageProvider: Setting translations for ${language}`, loadedTranslations);
      setTranslations(loadedTranslations);
    });
  }, [language]);

  useEffect(() => {
    console.log("LanguageProvider: Translations state updated:", translations);
  }, [translations]);

  const t = useCallback((key: string, replacements?: Record<string, string>): any => {
    const keys = key.split('.');
    let result: any = translations;
    let found = true;

    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = result[k];
      } else {
        found = false;
        break;
      }
    }
    
    if (!found) {
      // console.warn(`Translation key not found: "${key}" for language "${language}". Current translations:`, translations);
      if (replacements) {
          return Object.entries(replacements).reduce((acc, [placeholder, value]) => {
              return acc.replace(new RegExp(`{{${placeholder}}}`, 'g'), value);
          }, key);
      }
      return key;
    }

    if (typeof result === 'string') {
        if (replacements) {
            return Object.entries(replacements).reduce((acc, [placeholder, value]) => {
                return acc.replace(new RegExp(`{{${placeholder}}}`, 'g'), value);
            }, result);
        }
        return result;
    }

    if (Array.isArray(result) || (typeof result === 'object' && result !== null)) {
        return result;
    }

    // console.warn(`Translation key resolved to unexpected type or undefined: "${key}" for language "${language}". Returning key as fallback.`);
    return key;
  }, [translations, language]); // Added language to dependencies of t

  const contextValue = React.useMemo(() => ({
    language,
    setLanguage,
    translations,
    t
  }), [language, translations, t]);

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
