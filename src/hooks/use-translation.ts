
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useLanguage } from '@/context/language-context';
import { translateText } from '@/ai/flows/ai-translate-text';

type TranslationCache = { [key: string]: string };

const translationCache: TranslationCache = {};
const listeners = new Set<() => void>();
const pendingTranslations = new Set<string>();

const translateAndCache = async (text: string, language: string) => {
  const cacheKey = `${language}:${text}`;
  if (translationCache[cacheKey] || pendingTranslations.has(cacheKey)) {
    return;
  }

  pendingTranslations.add(cacheKey);

  try {
    const result = await translateText({ text, targetLanguage: language });
    if (result.translation) {
      translationCache[cacheKey] = result.translation;
      listeners.forEach((listener) => listener());
    } else {
      // Cache the original text if translation fails to prevent retries
      translationCache[cacheKey] = text;
    }
  } catch (error) {
    console.error('Translation error:', error);
    translationCache[cacheKey] = text; // Cache original on error
  } finally {
    pendingTranslations.delete(cacheKey);
  }
};

export const useTranslation = () => {
  const { language } = useLanguage();
  const [, forceUpdate] = useState(0);

  const textsToTranslate = useRef<Set<string>>(new Set());

  useEffect(() => {
    const listener = () => {
      forceUpdate((c) => c + 1);
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const t = useCallback(
    (text: string): string => {
      if (!text || typeof text !== 'string' || language === 'English') {
        return text;
      }

      // Add text to the set of required translations for this component instance
      if (!textsToTranslate.current.has(text)) {
          textsToTranslate.current.add(text);
      }

      const cacheKey = `${language}:${text}`;
      if (translationCache[cacheKey]) {
        return translationCache[cacheKey];
      }
      
      // If not in cache, return original text. The effect below will handle fetching.
      return text;
    },
    [language]
  );
  
  // This effect will run after render and will trigger translations
  useEffect(() => {
    if (language !== 'English') {
        textsToTranslate.current.forEach(text => {
            const cacheKey = `${language}:${text}`;
            if (!translationCache[cacheKey]) {
                translateAndCache(text, language);
            }
        });
    }
  }, [language, textsToTranslate.current]);


  return { t, language };
};
