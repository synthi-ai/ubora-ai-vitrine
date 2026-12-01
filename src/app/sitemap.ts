import type { MetadataRoute } from 'next';
import { LANGS, PAGE_SEGMENT, type PageKey } from '@/lib/site';
import { pageUrl } from '@/lib/seo';

export const dynamic = 'force-static';

const PAGES = Object.keys(PAGE_SEGMENT) as PageKey[];

// Home highest; core product/pricing/contact high; case/sector pages slightly lower.
const PRIORITY: Record<PageKey, number> = {
  home: 1.0,
  platform: 0.9,
  pricing: 0.9,
  contact: 0.8,
  sectors: 0.8,
  justice: 0.7,
  finance: 0.7,
  dev: 0.7,
  security: 0.7,
};

const CHANGE_FREQ: Record<PageKey, MetadataRoute.Sitemap[number]['changeFrequency']> = {
  home: 'weekly',
  platform: 'monthly',
  pricing: 'monthly',
  contact: 'yearly',
  sectors: 'monthly',
  justice: 'monthly',
  finance: 'monthly',
  dev: 'monthly',
  security: 'monthly',
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return LANGS.flatMap((lang) =>
    PAGES.map((page) => ({
      url: pageUrl(lang, page),
      lastModified,
      changeFrequency: CHANGE_FREQ[page],
      priority: PRIORITY[page],
      alternates: {
        languages: {
          fr: pageUrl('fr', page),
          en: pageUrl('en', page),
          'x-default': pageUrl('fr', page),
        },
      },
    })),
  );
}
