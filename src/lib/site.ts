// Shared helpers ported from ubora-kit.js (routing, image loader, scrub math).

export type Lang = 'fr' | 'en';
export const LANGS: Lang[] = ['fr', 'en'];
export const isLang = (v: string): v is Lang => v === 'fr' || v === 'en';

// Template page key -> route segment under /[lang]/.
export const PAGE_SEGMENT = {
  home: '',
  platform: 'platform',
  justice: 'justice',
  finance: 'finance',
  sectors: 'sectors',
  dev: 'developers',
  security: 'security',
  pricing: 'pricing',
  contact: 'contact',
} as const;

export type PageKey = keyof typeof PAGE_SEGMENT;

/** Build a localized, trailing-slash URL for a template page key (+ optional hash). */
export function href(lang: Lang, page: PageKey, hash = ''): string {
  const seg = PAGE_SEGMENT[page];
  const base = seg ? `/${lang}/${seg}/` : `/${lang}/`;
  return hash ? `${base}#${hash}` : base;
}

/** Unsplash loader — identical formula to UboraKit.img. */
export const img = (id: string, w = 1600): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const clamp = (v: number): number => Math.max(0, Math.min(1, v));
export const seg = (p: number, a: number, b: number): number => clamp((p - a) / (b - a));
