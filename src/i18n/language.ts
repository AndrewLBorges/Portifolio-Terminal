import { Language, languages } from './messages';

const STORAGE_KEY = 'language';

/** Matches codes like "pt", "pt-BR" or "en_US" to a supported language. */
export const parseLanguage = (code: string): Language | undefined => {
  const base = code.toLowerCase().split(/[-_]/)[0];
  return languages.find((language) => language === base);
};

/** The visitor's saved choice, then their browser's languages, then English. */
export const detectLanguage = (): Language => {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked; the browser's languages still work
  }

  for (const code of [saved ?? '', ...navigator.languages]) {
    const language = parseLanguage(code);
    if (language) return language;
  }
  return 'en';
};

export const saveLanguage = (language: Language) => {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The choice just won't be remembered
  }
};
