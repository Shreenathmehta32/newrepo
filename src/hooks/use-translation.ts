
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useLanguage } from '@/context/language-context';
import { translateText, TranslateTextInput, TranslateTextOutput } from '@/ai/flows/ai-translate-text';

type TranslationCache = { [key: string]: string };

const translationCache: TranslationCache = {};
const listeners = new Set<() => void>();

let translationQueue = new Set<string>();
let debounceTimer: NodeJS.Timeout | null = null;

const processTranslationQueue = async (language: string) => {
  if (translationQueue.size === 0) return;

  const textsToTranslate = Array.from(translationQueue);
  translationQueue.clear();

  try {
    const result = await translateText({
      texts: textsToTranslate,
      targetLanguage: language,
    });
    
    if (result.translations) {
      Object.entries(result.translations).forEach(([original, translated]) => {
        const cacheKey = `${language}:${original}`;
        translationCache[cacheKey] = translated;
      });
      
      // Notify all components to re-render with the new translations
      listeners.forEach((listener) => listener());
    }
  } catch (error) {
    console.error('Translation batch error:', error);
    // On error, use original text to prevent constant retries
    textsToTranslate.forEach(text => {
        const cacheKey = `${language}:${text}`;
        if (!translationCache[cacheKey]) {
            translationCache[cacheKey] = text;
        }
    });
    listeners.forEach((listener) => listener());
  }
};

export const useTranslation = () => {
  const { language } = useLanguage();
  const [, forceUpdate] = useState(0);

  // A ref to store the texts this component instance needs.
  const requiredTexts = useRef<Set<string>>(new Set());

  useEffect(() => {
    const listener = () => {
      // Re-render the component if it uses any of the newly available translations
      let shouldUpdate = false;
      for (const text of requiredTexts.current) {
        const cacheKey = `${language}:${text}`;
        if (translationCache[cacheKey]) {
          shouldUpdate = true;
          break;
        }
      }
      if (shouldUpdate) {
        forceUpdate((c) => c + 1);
      }
    };

    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, [language]);


  const t = useCallback(
    (text: string): string => {
      if (!text || typeof text !== 'string') {
        return '';
      }
      if (language === 'English') {
        return text;
      }

      requiredTexts.current.add(text);

      const cacheKey = `${language}:${text}`;
      if (translationCache[cacheKey]) {
        return translationCache[cacheKey];
      }

      // If not in cache, add to queue for the next batch
      translationQueue.add(text);

      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
      debounceTimer = setTimeout(() => {
        processTranslationQueue(language);
      }, 100); // Wait 100ms to collect more texts

      // Return original text for now
      return text;
    },
    [language]
  );
  
  return { t, language };
};
