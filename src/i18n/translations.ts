export type Lang = 'es' | 'en';

export const translations = {
  es: {
    skipToContent: 'Saltar al contenido',
    aboutBeforeCV: 'Sobre mí y ',
    tagline: 'Senior Backend Engineer · Sistemas LLM en producción',
    writing: 'Artículos',
    featured: 'Destacado',
    minRead: 'min de lectura',
    tableTitle: 'título',
    tableSubtitle: 'subtítulo',
    tableTag: 'tag',
    lastUpdatedOn: 'Actualizado el',
  },
  en: {
    skipToContent: 'Skip to content',
    aboutBeforeCV: 'About & ',
    tagline: 'Senior Backend Engineer · LLM systems in production',
    writing: 'Articles',
    featured: 'Featured',
    minRead: 'min read',
    tableTitle: 'title',
    tableSubtitle: 'subtitle',
    tableTag: 'tag',
    lastUpdatedOn: 'Last updated on',
  },
} as const;

export type TranslationKey = keyof (typeof translations)['es'];

export function t(lang: Lang, key: TranslationKey): string {
  return translations[lang][key];
}

export function useTranslations(lang: Lang) {
  return (key: TranslationKey) => t(lang, key);
}
