import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang } from '@/lib/site';
import { buildMetadata, PAGE_SEO } from '@/lib/seo';
import { pageGraph } from '@/lib/geoLd';
import JsonLd from '@/components/JsonLd';
import { CASES } from '@/data/ubora';
import CaseClient from '@/components/cases/CaseClient';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const c = PAGE_SEO.finance[lang];
  return buildMetadata({ lang, page: 'finance', title: c.title, description: c.description });
}

export default async function FinancePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const f = CASES[lang][1];
  return (
    <>
      <JsonLd
        data={pageGraph(lang, 'finance', {
          breadcrumbName: lang === 'fr' ? 'Finance et banque' : 'Finance & banking',
          howTo: { name: f.title, description: f.lead, steps: f.steps.map((s) => [s.t, s.d] as [string, string]) },
        })}
      />
      <CaseClient lang={lang} caseIndex={1} />
    </>
  );
}
