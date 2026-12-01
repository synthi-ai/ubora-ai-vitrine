import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/site';
import { buildMetadata, PAGE_SEO } from '@/lib/seo';
import { pageGraph } from '@/lib/geoLd';
import JsonLd from '@/components/JsonLd';
import PlatformClient from '@/components/platform/PlatformClient';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const c = PAGE_SEO.platform[lang];
  return buildMetadata({ lang, page: 'platform', title: c.title, description: c.description });
}

export default async function PlatformPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = PAGE_SEO.platform[lang];
  return (
    <>
      <JsonLd
        data={pageGraph(lang, 'platform', {
          breadcrumbName: lang === 'fr' ? 'Plateforme' : 'Platform',
          techArticle: { headline: c.title, description: c.description },
        })}
      />
      <PlatformClient lang={lang} />
    </>
  );
}
