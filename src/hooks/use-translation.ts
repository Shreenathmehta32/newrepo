
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '@/context/language-context';
import { translateText } from '@/ai/flows/ai-translate-text';

// In-memory cache for translations
const translationCache = new Map<string, string>();
// Queue for pending translations
const translationQueue = new Set<string>();
// Component rerender callbacks
const rerenderListeners = new Set<() => void>();

const processQueue = async (text: string, targetLanguage: string) => {
  const cacheKey = `${targetLanguage}:${text}`;
  if (translationQueue.has(cacheKey) || translationCache.has(cacheKey)) {
    return;
  }

  translationQueue.add(cacheKey);

  try {
    const result = await translateText({ text, targetLanguage });
    if (result.translation) {
      translationCache.set(cacheKey, result.translation);
      // Notify all subscribed components to rerender
      rerenderListeners.forEach(listener => listener());
    }
  } catch (error) {
    console.error('Translation error:', error);
    // Optionally, handle error, e.g., by caching the original text
    translationCache.set(cacheKey, text);
  } finally {
    translationQueue.delete(cacheKey);
  }
};

export const useTranslation = () => {
  const { language } = useLanguage();
  // A simple state to trigger rerender
  const [, setForceRerender] = useState(0);

  useEffect(() => {
    const onRerender = () => setForceRerender(c => c + 1);
    rerenderListeners.add(onRerender);
    return () => {
      rerenderListeners.delete(onRerender);
    };
  }, []);

  const t = useCallback((text: string): string => {
    if (language === 'English' || !text) {
      return text;
    }

    const cacheKey = `${language}:${text}`;
    const translatedText = translationCache.get(cacheKey);

    if (translatedText) {
      return translatedText;
    }

    // If not in cache, trigger translation but return original text for now.
    // The component will re-render once the translation is available via the listener.
    if (typeof window !== 'undefined') {
      processQueue(text, language);
    }

    // Return original text while translation is in progress
    return text;
  }, [language]);

  return { t, language };
};

    