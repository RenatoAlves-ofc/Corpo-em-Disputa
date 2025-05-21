
"use client";

import type { Dispatch, SetStateAction, ReactNode } from 'react';
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

type Language = 'pt' | 'en';

interface Translations {
  [key: string]: string | Translations | string[] | Translations[];
}

interface LanguageContextType {
  language: Language;
  setLanguage: Dispatch<SetStateAction<Language>>;
  translations: Translations; 
  t: (key: string, replacements?: Record<string, string>) => any;
  isLoadingTranslations: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

async function loadTranslations(language: Language): Promise<Translations> {
  try {
    const fetchPath = `/locales/${language}/home.json?v=${new Date().getTime()}`; // Cache-busting
    // console.log(`[LanguageContext] Attempting to load ${fetchPath}`);
    const response = await fetch(fetchPath);
    if (!response.ok) {
      console.error(`[LanguageContext] Failed to load translations for ${language} from ${fetchPath}: ${response.statusText}`);
      return {};
    }
    const loadedData = await response.json();
    // console.log(`[LanguageContext] Successfully loaded translations for ${language}`);
    return loadedData;
  } catch (error) {
    console.error(`[LanguageContext] Error loading translations for ${language}:`, error);
    return {};
  }
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');
  const [translations, setTranslations] = useState<Translations>({});
  const [isLoadingExplicit, setIsLoadingExplicit] = useState<boolean>(true);

  useEffect(() => {
    // console.log(`[LanguageProvider] Language state changed to "${language}". Fetching translations...`);
    setIsLoadingExplicit(true);
    loadTranslations(language).then(loadedTranslations => {
      setTranslations(loadedTranslations);
      // console.log(`[LanguageProvider] Translations set for ${language}`);
    }).catch((error) => {
      console.error(`[LanguageContext] Final error loading translations for ${language}:`, error);
      setTranslations({}); 
    }).finally(() => {
      setIsLoadingExplicit(false);
      // console.log(`[LanguageContext] setIsLoadingExplicit(false) for ${language}`);
    });
  }, [language]);

  const t = useCallback((key: string, replacements?: Record<string, string>): any => {
    if (typeof key !== 'string' || !key) {
      // console.warn(`[LanguageContext] t() called with invalid key: Received - ${typeof key} - "${key}".`);
      return ''; 
    }
    
    const keys = key.split('.');
    let result: any = translations;
    let found = true;

    for (const k of keys) {
      if (result && typeof result === 'object' && Object.prototype.hasOwnProperty.call(result, k)) {
        result = result[k];
      } else {
        found = false;
        break;
      }
    }
    
    if (found) {
        if (typeof result === 'string') {
            if (replacements) {
                return Object.entries(replacements).reduce((acc, [placeholder, value]) => {
                    const replacementValue = typeof value === 'string' ? value : (value !== undefined && value !== null ? String(value) : '');
                    return acc.replace(new RegExp(`{{${placeholder}}}`, 'g'), replacementValue);
                }, result);
            }
            return result;
        }
        if (Array.isArray(result) || (typeof result === 'object' && result !== null)) {
            return result;
        }
    }
    return key; 
  }, [translations, language]);

  const contextValue = useMemo(() => ({
    language,
    setLanguage,
    translations,
    t,
    isLoadingTranslations: isLoadingExplicit
  }), [language, translations, t, isLoadingExplicit]);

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

