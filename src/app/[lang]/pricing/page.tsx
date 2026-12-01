import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/site';
import { PRICING_FAQ } from '@/data/ubora';
import { buildMetadata, PAGE_SEO } from '@/lib/seo';
import { pageGraph } from '@/lib/geoLd';
import JsonLd from '@/components/JsonLd';
import PricingClient from '@/components/pricing/PricingClient';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const c = PAGE_SEO.pricing[lang];
  return buildMetadata({ lang, page: 'pricing', title: c.title, description: c.description });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <JsonLd
        data={pageGraph(lang, 'pricing', {
          breadcrumbName: lang === 'fr' ? 'Tarifs' : 'Pricing',
          faq: PRICING_FAQ[lang],
        })}
      />
      <PricingClient lang={lang} />
    </>
  );
}
