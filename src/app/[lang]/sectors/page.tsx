import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/site';
import { buildMetadata, PAGE_SEO } from '@/lib/seo';
import { pageGraph } from '@/lib/geoLd';
import JsonLd from '@/components/JsonLd';
import SectorsClient from '@/components/sectors/SectorsClient';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const c = PAGE_SEO.sectors[lang];
  return buildMetadata({ lang, page: 'sectors', title: c.title, description: c.description });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <JsonLd data={pageGraph(lang, 'sectors', { breadcrumbName: lang === 'fr' ? 'Secteurs' : 'Industries' })} />
      <SectorsClient lang={lang} />
    </>
  );
}
