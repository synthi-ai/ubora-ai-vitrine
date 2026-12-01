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
  const c = PAGE_SEO.justice[lang];
  return buildMetadata({ lang, page: 'justice', title: c.title, description: c.description });
}

export default async function JusticePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const j = CASES[lang][0];
  return (
    <>
      <JsonLd
        data={pageGraph(lang, 'justice', {
          breadcrumbName: 'Justice',
          howTo: { name: j.title, description: j.lead, steps: j.steps.map((s) => [s.t, s.d] as [string, string]) },
        })}
      />
      <CaseClient lang={lang} caseIndex={0} />
    </>
  );
}
