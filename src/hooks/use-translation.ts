
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useLanguage } from '@/context/language-context';
import { translateText } from '@/ai/flows/ai-translate-text';

type TranslationCache = { [key: string]: string };

// This is a global cache for translations to avoid re-translating the same text.
const translationCache: TranslationCache = {};

// A set of listeners to trigger re-renders on components that use the hook.
const listeners = new Set<() => void>();

// A set to keep track of texts that are currently being translated.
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
      // When a translation is ready, notify all components to update.
      listeners.forEach((listener) => listener());
    }
  } catch (error) {
    console.error('Translation error:', error);
    // If translation fails, store the original text to prevent retrying.
    translationCache[cacheKey] = text;
  } finally {
    pendingTranslations.delete(cacheKey);
  }
};

export const useTranslation = () => {
  const { language } = useLanguage();
  const [, forceUpdate] = useState(0);

  // A ref to store all texts that this component instance needs to translate.
  const textsToTranslate = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Subscribe this component to the global listeners.
    const listener = () => forceUpdate((c) => c + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  useEffect(() => {
    // When the language changes, trigger translations for all texts
    // that have been requested by this component.
    if (language !== 'English') {
      textsToTranslate.current.forEach(text => {
        translateAndCache(text, language);
      });
    }
  }, [language]);


  const t = useCallback((text: string): string => {
    if (!text || language === 'English') {
      return text;
    }

    const cacheKey = `${language}:${text}`;
    if (translationCache[cacheKey]) {
      return translationCache[cacheKey];
    }
    
    // If the text is not in the cache, add it to this component's list of needed
    // translations and kick off the translation process.
    if (!textsToTranslate.current.has(text)) {
        textsToTranslate.current.add(text);
        if (typeof window !== 'undefined') {
            translateAndCache(text, language);
        }
    }

    // Return the original text for now. The component will re-render
    // with the translation once it's available.
    return text;
  }, [language]);

  return { t, language };
};
