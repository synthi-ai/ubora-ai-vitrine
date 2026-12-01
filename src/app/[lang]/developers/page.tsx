import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/site';
import { buildMetadata, PAGE_SEO } from '@/lib/seo';
import { pageGraph } from '@/lib/geoLd';
import JsonLd from '@/components/JsonLd';
import DevClient from '@/components/dev/DevClient';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const c = PAGE_SEO.dev[lang];
  return buildMetadata({ lang, page: 'dev', title: c.title, description: c.description });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = PAGE_SEO.dev[lang];
  return (
    <>
      <JsonLd
        data={pageGraph(lang, 'dev', {
          breadcrumbName: lang === 'fr' ? 'Développeurs' : 'Developers',
          techArticle: { headline: c.title, description: c.description },
        })}
      />
      <DevClient lang={lang} />
    </>
  );
}
