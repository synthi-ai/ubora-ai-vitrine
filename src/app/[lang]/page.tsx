import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/site';
import { buildMetadata, HOME_SEO } from '@/lib/seo';
import { pageGraph } from '@/lib/geoLd';
import JsonLd from '@/components/JsonLd';
import { HOME } from '@/data/ubora';
import HomeClient from '@/components/home/HomeClient';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const c = HOME_SEO[lang];
  return buildMetadata({ lang, page: 'home', title: c.title, description: c.description, absoluteTitle: true });
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <JsonLd data={pageGraph(lang, 'home', { qa: { question: HOME[lang].llmQ, answer: HOME[lang].llmA } })} />
      <HomeClient lang={lang} />
    </>
  );
}
