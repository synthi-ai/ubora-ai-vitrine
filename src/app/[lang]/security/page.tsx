import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/site';
import { buildMetadata, PAGE_SEO } from '@/lib/seo';
import { pageGraph } from '@/lib/geoLd';
import JsonLd from '@/components/JsonLd';
import SecurityClient from '@/components/security/SecurityClient';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const c = PAGE_SEO.security[lang];
  return buildMetadata({ lang, page: 'security', title: c.title, description: c.description });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = PAGE_SEO.security[lang];
  return (
    <>
      <JsonLd
        data={pageGraph(lang, 'security', {
          breadcrumbName: lang === 'fr' ? 'Sécurité' : 'Security',
          techArticle: { headline: c.title, description: c.description },
        })}
      />
      <SecurityClient lang={lang} />
    </>
  );
}
