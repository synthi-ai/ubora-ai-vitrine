import { notFound } from 'next/navigation';
import { LangProvider } from '@/lib/lang';
import { LANGS, isLang } from '@/lib/site';
import { geoGraph } from '@/lib/geoLd';
import JsonLd from '@/components/JsonLd';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <LangProvider lang={lang}>
      <JsonLd data={geoGraph(lang)} />
      <div className="flex min-h-screen flex-col overflow-x-clip bg-bg text-fg antialiased">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </LangProvider>
  );
}
