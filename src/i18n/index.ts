import es from './es.json';
import en from './en.json';

export type Lang = 'es' | 'en';
export type Copy = typeof es;

// en.json must mirror es.json: this line fails the type check if a key is missing.
const copies: Record<Lang, Copy> = { es, en };

export const getCopy = (lang: Lang): Copy => copies[lang];

// Route map. Spanish is the default locale at the root; English lives under /en/.
export const homePath = (lang: Lang) => (lang === 'es' ? '/' : '/en/');
export const casePath = (lang: Lang, slug: string) =>
  lang === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`;
export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');
