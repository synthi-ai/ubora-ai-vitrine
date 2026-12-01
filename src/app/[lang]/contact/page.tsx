import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/site';
import { buildMetadata, PAGE_SEO } from '@/lib/seo';
import { pageGraph } from '@/lib/geoLd';
import JsonLd from '@/components/JsonLd';
import ContactClient from '@/components/contact/ContactClient';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const c = PAGE_SEO.contact[lang];
  return buildMetadata({ lang, page: 'contact', title: c.title, description: c.description });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <JsonLd data={pageGraph(lang, 'contact', { breadcrumbName: 'Contact' })} />
      <ContactClient lang={lang} />
    </>
  );
}
