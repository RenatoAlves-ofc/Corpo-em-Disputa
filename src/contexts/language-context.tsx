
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
  isLoadingTranslations: boolean; // Novo estado
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

async function loadTranslations(language: Language): Promise<Translations> {
  try {
    const fetchPath = `/locales/${language}/home.json?v=${new Date().getTime()}`;
    // console.log(`[LanguageContext] Attempting to load ${fetchPath}`);
    const response = await fetch(fetchPath);
    if (!response.ok) {
      console.error(`[LanguageContext] Failed to load translations for ${language} from ${fetchPath}: ${response.statusText}`);
      return {};
    }
    const loadedData = await response.json();
    // console.log(`[LanguageContext] Successfully loaded translations for ${language}:`, JSON.stringify(loadedData).substring(0,200));
    return loadedData;
  } catch (error) {
    console.error(`[LanguageContext] Error loading translations for ${language}:`, error);
    return {};
  }
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');
  const [translations, setTranslations] = useState<Translations>({});
  const [isLoadingTranslations, setIsLoadingTranslations] = useState<boolean>(true); // Novo estado

  useEffect(() => {
    // console.log(`LanguageProvider: Language state changed to "${language}". Fetching translations...`);
    setIsLoadingTranslations(true); // Inicia o carregamento
    loadTranslations(language).then(loadedTranslations => {
      // console.log(`LanguageProvider: Setting translations for ${language}`);
      setTranslations(loadedTranslations);
      setIsLoadingTranslations(false); // Finaliza o carregamento
    }).catch(() => {
      setIsLoadingTranslations(false); // Finaliza o carregamento mesmo em caso de erro
    });
  }, [language]);

  // useEffect(() => {
  //   console.log("[LanguageProvider] Translations state updated:", JSON.stringify(translations).substring(0, 500));
  //   console.log("[LanguageProvider] isLoadingTranslations state updated:", isLoadingTranslations);
  // }, [translations, isLoadingTranslations]);

  const t = useCallback((key: string, replacements?: Record<string, string>): any => {
    // console.log(`[LanguageContext] t() called with key: "${key}", current language: "${language}"`);
    // console.log("[LanguageContext] Current translations object keys:", Object.keys(translations));

    if (typeof key !== 'string' || !key) {
      // console.warn(`[LanguageContext] t() called with invalid key (not a string or empty): Received - ${typeof key} - "${key}". Returning empty string.`);
      return '';
    }

    const keys = key.split('.');
    let result: any = translations;
    let found = true;

    for (const k of keys) {
      if (result && typeof result === 'object' && Object.prototype.hasOwnProperty.call(result, k)) {
        result = result[k];
      } else {
        // console.warn(`[LanguageContext] Key segment NOT FOUND: "${k}" in key path "${key}" for language "${language}". Current traversal object keys: ${result && typeof result === 'object' ? Object.keys(result) : 'Not an object or null'}`);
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
            // console.log(`[LanguageContext] Returning non-string for key "${key}":`, result);
            return result;
        }
    }

    // console.warn(`[LanguageContext] Translation key NOT FOUND or resolved to unexpected type: "${key}" for language "${language}". Type: ${typeof result}. Value: ${result}. Returning key as fallback.`);
    // Se a chave não foi encontrada E ela tinha replacements, não retorne a chave com os placeholders não resolvidos.
    // Apenas retorne a chave pura.
    return key; 

  }, [translations, language]); 

  const contextValue = useMemo(() => ({
    language,
    setLanguage,
    translations,
    t,
    isLoadingTranslations // Expor o novo estado
  }), [language, setLanguage, translations, t, isLoadingTranslations]);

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
