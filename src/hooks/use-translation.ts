
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useLanguage } from '@/context/language-context';
import { translateText } from '@/ai/flows/ai-translate-text';

// In-memory cache for translations
const translationCache = new Map<string, string>();

export const useTranslation = () => {
  const { language } = useLanguage();
  const [translations, setTranslations] = useState<Record<string, string>>({});
  const [isTranslating, setIsTranslating] = useState<Record<string, boolean>>({});

  const translateAndCache = useCallback(async (text: string, targetLanguage: string) => {
    if (targetLanguage === 'English') {
      return text;
    }

    const cacheKey = `${targetLanguage}:${text}`;
    if (translationCache.has(cacheKey)) {
      return translationCache.get(cacheKey)!;
    }

    if (isTranslating[cacheKey]) {
        return text; // or a loading state
    }

    setIsTranslating(prev => ({...prev, [cacheKey]: true}));

    try {
      const result = await translateText({ text, targetLanguage });
      if (result.translation) {
        translationCache.set(cacheKey, result.translation);
        setTranslations(prev => ({ ...prev, [cacheKey]: result.translation }));
        return result.translation;
      }
      return text; // Return original text on failure
    } catch (error) {
      console.error('Translation error:', error);
      return text; // Return original text on error
    } finally {
        setIsTranslating(prev => ({...prev, [cacheKey]: false}));
    }
  }, [isTranslating]);
  
  const t = useCallback((text: string): string => {
      if (language === 'English') {
          return text;
      }
      const cacheKey = `${language}:${text}`;
      
      const translatedText = translations[cacheKey] || translationCache.get(cacheKey);

      if (translatedText) {
          return translatedText;
      }

      // If not in cache, trigger translation but return original text for now.
      // The component will re-render once the translation is available.
      if (typeof window !== 'undefined') { // Ensure this runs only on the client
          translateAndCache(text, language);
      }

      return text;
  }, [language, translations, translateAndCache]);

  return { t, language };
};
