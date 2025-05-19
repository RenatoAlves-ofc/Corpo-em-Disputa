
"use client";

import type { Dispatch, SetStateAction, ReactNode } from 'react';
import React, { createContext, useContext, useState, useEffect } from 'react';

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
    console.log(`LanguageContext: Attempting to load /locales/${language}/home.json`);
    const response = await fetch(`/locales/${language}/home.json`);
    if (!response.ok) {
      console.error(`LanguageContext: Failed to load translations for ${language}: ${response.statusText}`);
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
      setTranslations(loadedTranslations);
    });
  }, [language]);

  // Log para verificar se o estado translations está sendo atualizado
  useEffect(() => {
    console.log("LanguageProvider: Translations state updated:", translations);
  }, [translations]);

  const t = (key: string, replacements?: Record<string, string>): any => {
    // console.log(`LanguageProvider t(): key="${key}", lang="${language}"`); // Pode ser muito verboso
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
      // Retorna a chave como fallback se não encontrada, para facilitar a identificação de chaves faltantes.
      if (replacements) { // Se houver replacements, tenta aplicá-los à chave (caso a chave em si contenha placeholders)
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

    if (typeof result !== 'undefined') {
        return result;
    }

    // console.warn(`Translation key resolved to undefined or unexpected type: "${key}" for language "${language}". Returning key as fallback.`);
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations, t }}>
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
