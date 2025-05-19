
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
  t: (key: string, replacements?: Record<string, string>) => any; // Changed to any for flexibility
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

async function loadTranslations(language: Language): Promise<Translations> {
  try {
    const response = await fetch(`/locales/${language}/home.json`);
    if (!response.ok) {
      console.error(`Failed to load translations for ${language}: ${response.statusText}`);
      return {};
    }
    return await response.json();
  } catch (error) {
    console.error(`Error loading translations for ${language}:`, error);
    return {};
  }
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');
  const [translations, setTranslations] = useState<Translations>({});

  useEffect(() => {
    loadTranslations(language).then(setTranslations);
  }, [language]);

  const t = useCallback((key: string, replacements?: Record<string, string>): any => {
    const keys = key.split('.');
    let result: any = translations; // Start with 'any' type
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
      console.warn(`Translation key not found: "${key}" for language "${language}"`);
      return key; // Return key if not found
    }

    if (typeof result === 'string') {
        if (replacements) {
            return Object.entries(replacements).reduce((acc, [placeholder, value]) => {
                return acc.replace(new RegExp(`{{${placeholder}}}`, 'g'), value);
            }, result);
        }
        return result;
    }

    // If the result is not a string (e.g., an array or object from JSON), return it directly
    if (typeof result !== 'undefined') {
        return result;
    }

    console.warn(`Translation key resolved to undefined or unexpected type: "${key}" for language "${language}". Returning key as fallback.`);
    return key;
  }, [translations, language]);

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

