'use client';

import { useLang } from '@/lib/lang';
import { href } from '@/lib/site';

export default function Footer() {
  const lang = useLang();
  const en = lang === 'en';

  const cols: { t: string; l: { t: string; h: string }[] }[] = en
    ? [
        { t: 'Product', l: [['Platform', href(lang, 'platform')], ['Architecture', href(lang, 'platform', 'archi')], ['Interface', href(lang, 'platform', 'ui')], ['Pricing', href(lang, 'pricing')]].map(([t, h]) => ({ t, h })) },
        { t: 'Use cases', l: [['Justice', href(lang, 'justice')], ['Finance & banking', href(lang, 'finance')], ['All industries', href(lang, 'sectors')]].map(([t, h]) => ({ t, h })) },
        { t: 'Developers', l: [['API', href(lang, 'dev')], ['SDKs', href(lang, 'dev', 'sdk')], ['Security', href(lang, 'security')]].map(([t, h]) => ({ t, h })) },
        { t: 'Company', l: [['Book a demo', href(lang, 'contact')], ['Synthi-AI', 'https://synthi-ai.com']].map(([t, h]) => ({ t, h })) },
      ]
    : [
        { t: 'Produit', l: [['Plateforme', href(lang, 'platform')], ['Architecture', href(lang, 'platform', 'archi')], ['Interface', href(lang, 'platform', 'ui')], ['Tarifs', href(lang, 'pricing')]].map(([t, h]) => ({ t, h })) },
        { t: "Cas d'usage", l: [['Justice', href(lang, 'justice')], ['Finance et banque', href(lang, 'finance')], ['Tous les secteurs', href(lang, 'sectors')]].map(([t, h]) => ({ t, h })) },
        { t: 'Développeurs', l: [['API', href(lang, 'dev')], ['SDK', href(lang, 'dev', 'sdk')], ['Sécurité', href(lang, 'security')]].map(([t, h]) => ({ t, h })) },
        { t: 'Entreprise', l: [['Demander une démo', href(lang, 'contact')], ['Synthi-AI', 'https://synthi-ai.com']].map(([t, h]) => ({ t, h })) },
      ];

  const by = en ? 'A Synthi-AI product.' : 'Un produit Synthi-AI.';

  return (
    <footer className="bg-soft font-sans text-[12px] leading-[1.5] text-mut">
      <div className="mx-auto max-w-[1120px] px-[22px] pb-7 pt-12">
        <div className="grid gap-8 border-b border-line pb-7 [grid-template-columns:repeat(auto-fit,minmax(160px,1fr))]">
          {cols.map((c, ci) => (
            <div key={ci} className="flex flex-col gap-[9px]">
              <div className="font-semibold text-fg">{c.t}</div>
              {c.l.map((l, li) => (
                <a key={li} href={l.h} className="text-mut no-underline transition-colors hover:text-fg">
                  {l.t}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-4 pt-5">
          <div className="flex items-center gap-2">
            <span className="grid h-[18px] w-[18px] place-items-center rounded-[5px] bg-[#CBF23D] text-[10px] font-extrabold text-[#0A0A0B]">U</span>
            © 2026 Ubora-AI · {by}
          </div>
          <a href="https://synthi-ai.com" className="text-mut no-underline">
            synthi-ai.com
          </a>
        </div>
      </div>
    </footer>
  );
}
