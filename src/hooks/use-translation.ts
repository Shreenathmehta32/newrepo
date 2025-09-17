
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '@/context/language-context';
import { translateText } from '@/ai/flows/ai-translate-text';

// Simple in-memory cache
const translationCache = new Map<string, string>();

export const useTranslation = () => {
  const { language } = useLanguage();
  const [translations, setTranslations] = useState<Record<string, string>>({});

  const t = useCallback((text: string): string => {
    if (language === 'English') {
      return text;
    }
    const cacheKey = `${language}:${text}`;
    return translations[cacheKey] || text;
  }, [language, translations]);

  const translateAndCache = useCallback(async (text: string) => {
    if (language === 'English') return;
    
    const cacheKey = `${language}:${text}`;
    if (translationCache.has(cacheKey)) {
        setTranslations(prev => ({...prev, [cacheKey]: translationCache.get(cacheKey)!}));
        return;
    }

    try {
      const result = await translateText({ text, targetLanguage: language });
      if (result.translation) {
        translationCache.set(cacheKey, result.translation);
        setTranslations(prev => ({...prev, [cacheKey]: result.translation}));
      }
    } catch (error) {
      console.error('Translation error:', error);
    }
  }, [language]);

  // This effect will run on the client-side to "prime" the cache with translations
  // for any text that a component needs.
  const primeTranslations = useCallback((texts: string[]) => {
    if (language !== 'English') {
        texts.forEach(text => {
            const cacheKey = `${language}:${text}`;
            if (!translationCache.has(cacheKey) && !translations[cacheKey]) {
                 translateAndCache(text);
            }
        });
    }
  }, [language, translateAndCache, translations]);


  useEffect(() => {
    // This hook is designed to be used in components,
    // which will call `primeTranslations` with the texts they need.
    // We can pre-fetch common translations here if needed in the future.
  }, [language]);


  // A custom wrapper for the `t` function that also primes the cache
  const translate = (text: string) => {
    if (typeof window !== 'undefined') {
        // Only run `primeTranslations` on the client
        primeTranslations([text]);
    }
    return t(text);
  }

  return { t: translate, language };
};
