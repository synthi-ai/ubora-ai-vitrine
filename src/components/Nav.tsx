'use client';

import { useState } from 'react';
import { useLang, useSwitchLangHref } from '@/lib/lang';
import { useTheme } from '@/lib/theme';
import { useViewportWidth } from '@/lib/hooks';
import { href, img, type Lang } from '@/lib/site';
import { SUITE, SECT, IMG } from '@/data/ubora';

type Item = { n: string; t: string; d: string; h: string };
type Group = { t: string; cols: string; items: Item[] };
type Panel = { cols: string; groups: Group[]; feature?: { h: string; img: string; k: string; t: string } };

function buildPanels(lang: Lang): Record<string, Panel> {
  const en = lang === 'en';
  const suite = SUITE[lang];
  const sect = SECT[lang];
  const it = (n: string, t: string, d: string, h: string): Item => ({ n, t, d, h });

  return {
    platform: {
      cols: 'minmax(0,2fr) minmax(0,1fr) 260px',
      groups: [
        {
          t: 'Modules',
          cols: 'repeat(2,minmax(0,1fr))',
          items: suite.map((m, i) => it('0' + (i + 1), m.n, m.tag, href(lang, 'platform', m.k))),
        },
        {
          t: en ? 'Platform' : 'Plateforme',
          cols: '1fr',
          items: [
            it('◇', 'Architecture', en ? 'Six layers, one flow' : 'Six couches, un flux', href(lang, 'platform', 'archi')),
            it('▤', 'Interface', en ? 'Review, inbox, flows' : 'Revue, boîte, flux', href(lang, 'platform', 'ui')),
            it('$', en ? 'Pricing' : 'Tarifs', en ? 'Pay per page' : 'À la page', href(lang, 'pricing')),
          ],
        },
      ],
      feature: {
        h: href(lang, 'platform', 'llm'),
        img: img(IMG.team, 700),
        k: en ? 'New' : 'Nouveau',
        t: en ? 'Sovereign LLM, hosted on your infrastructure' : 'LLM souverain, hébergé sur votre infrastructure',
      },
    },
    solutions: {
      cols: 'minmax(0,1fr) minmax(0,1fr) 260px',
      groups: [
        {
          t: en ? 'End-to-end journeys' : 'Parcours de bout en bout',
          cols: '1fr',
          items: [
            it('§', 'Justice', en ? 'From complaint to archive' : "De la plainte à l’archive", href(lang, 'justice')),
            it('₣', en ? 'Banking & finance' : 'Banque et finance', en ? 'From KYC to regulatory archive' : "Du KYC à l’archive réglementaire", href(lang, 'finance')),
          ],
        },
        {
          t: en ? 'Industries' : 'Secteurs',
          cols: '1fr',
          items: sect.slice(0, 5).map((s, i) => it('0' + (i + 1), s.name, s.tag, href(lang, 'sectors', s.k))),
        },
      ],
      feature: {
        h: href(lang, 'justice'),
        img: img(IMG.justice[0], 700),
        k: en ? 'Use case' : "Cas d’usage",
        t: en ? 'How courts run every procedure on Ubora-AI' : 'Comment les juridictions gèrent chaque procédure avec Ubora-AI',
      },
    },
    dev: {
      cols: 'minmax(0,1fr) minmax(0,1fr) 260px',
      groups: [
        {
          t: en ? 'Build' : 'Construire',
          cols: '1fr',
          items: [
            it('{}', 'API REST', en ? 'One request, clean JSON' : 'Une requête, du JSON propre', href(lang, 'dev')),
            it('⌁', 'Webhooks', en ? 'Real-time events' : 'Événements temps réel', href(lang, 'dev', 'sdk')),
            it('▸', 'SDK', 'Python · Node', href(lang, 'dev', 'sdk')),
          ],
        },
        {
          t: en ? 'Trust' : 'Confiance',
          cols: '1fr',
          items: [
            it('◎', en ? 'Security' : 'Sécurité', en ? 'Encryption, isolation, audit' : 'Chiffrement, isolation, audit', href(lang, 'security')),
            it('⛁', en ? 'Database engines' : 'Moteurs de bases', 'PostgreSQL, Oracle, MongoDB…', href(lang, 'platform', 'store')),
          ],
        },
      ],
      feature: {
        h: href(lang, 'dev'),
        img: img(IMG.dev, 700),
        k: 'Sandbox',
        t: en ? 'Free API key and sample documents' : "Clé API gratuite et documents d’exemple",
      },
    },
  };
}

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16">
    <circle cx="8" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16">
    <path d="M13.5 9.6A6 6 0 0 1 6.4 2.5a6 6 0 1 0 7.1 7.1z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

export default function Nav() {
  const lang = useLang();
  const en = lang === 'en';
  const { theme, toggle } = useTheme();
  const w = useViewportWidth();
  const [open, setOpen] = useState<string | null>(null);
  const [mob, setMob] = useState(false);
  const otherHref = useSwitchLangHref(en ? 'fr' : 'en');

  const panels = buildPanels(lang);
  const wide = w >= 1000;

  const defs: [string, string, string][] = [
    ['platform', en ? 'Platform' : 'Plateforme', href(lang, 'platform')],
    ['solutions', 'Solutions', href(lang, 'sectors')],
    ['dev', en ? 'Developers' : 'Développeurs', href(lang, 'dev')],
    ['pricing', en ? 'Pricing' : 'Tarifs', href(lang, 'pricing')],
    ['contact', en ? 'Company' : 'Entreprise', href(lang, 'contact')],
  ];

  const mobG: { t: string; items: { t: string; h: string }[] }[] = Object.keys(panels).map((k) => ({
    t: defs.find((d) => d[0] === k)![1],
    items: panels[k].groups.reduce<{ t: string; h: string }[]>((a, g) => a.concat(g.items.map((i) => ({ t: i.t, h: i.h }))), []),
  }));
  mobG.push({ t: en ? 'More' : 'Plus', items: [{ t: en ? 'Pricing' : 'Tarifs', h: href(lang, 'pricing') }, { t: en ? 'Book a demo' : 'Demander une démo', h: href(lang, 'contact') }] });

  const panel = open ? panels[open] : null;

  return (
    <div
      onMouseLeave={() => setOpen(null)}
      className="sticky top-0 z-[60] block font-sans"
      style={{ position: 'sticky' }}
    >
      <nav className="border-b border-line bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] text-fg [backdrop-filter:saturate(180%)_blur(18px)]">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-7 px-6">
          <a href={href(lang, 'home')} className="flex flex-none items-center gap-2.5 text-fg">
            <span className="grid h-[26px] w-[26px] place-items-center rounded-[7px] bg-[#0A0A0B] shadow-[inset_0_0_0_1px_rgba(255,255,255,.12)]">
              <svg width="14" height="14" viewBox="0 0 14 14">
                <path d="M2 1.5v6a5 5 0 0 0 10 0v-6" fill="none" stroke="#CBF23D" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="whitespace-nowrap text-[17px] font-bold tracking-[-.03em]">
              Ubora<span className="font-medium text-mut">-AI</span>
            </span>
          </a>

          {wide && (
            <div className="flex items-center gap-0.5 text-sm font-medium">
              {defs.map(([k, t, h]) => {
                const hasPanel = !!panels[k];
                return (
                  <a
                    key={k}
                    href={h}
                    onMouseEnter={() => setOpen(panels[k] ? k : null)}
                    className="flex items-center gap-[5px] rounded-lg px-3 py-2 text-fg transition-colors"
                    style={{ background: open === k ? 'var(--bg2)' : 'transparent' }}
                  >
                    {t}
                    {hasPanel && (
                      <svg width="9" height="9" viewBox="0 0 10 10" className="opacity-50 transition-transform" style={{ transform: `rotate(${open === k ? '180deg' : '0deg'})` }}>
                        <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    )}
                  </a>
                );
              })}
            </div>
          )}

          <div className="ml-auto flex items-center gap-2">
            <div className="flex gap-0.5 rounded-[9px] border border-line p-[3px] text-[11.5px] font-semibold">
              <a href={en ? otherHref : '#'} onClick={(e) => en || e.preventDefault()} className="rounded-md px-2 py-1" style={{ background: en ? 'transparent' : 'var(--fg)', color: en ? 'var(--mut)' : 'var(--bg)' }}>FR</a>
              <a href={en ? '#' : otherHref} onClick={(e) => en && e.preventDefault()} className="rounded-md px-2 py-1" style={{ background: en ? 'var(--fg)' : 'transparent', color: en ? 'var(--bg)' : 'var(--mut)' }}>EN</a>
            </div>
            <button
              onClick={toggle}
              title={theme === 'dark' ? (en ? 'Light mode' : 'Mode clair') : en ? 'Dark mode' : 'Mode sombre'}
              className="grid h-[34px] w-[34px] place-items-center rounded-[9px] border border-line bg-transparent p-0 text-fg"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            {wide && (
              <a href={href(lang, 'contact')} className="px-3 py-2 text-sm font-medium text-fg">
                {en ? 'Sign in' : 'Connexion'}
              </a>
            )}
            <a href={href(lang, 'contact')} className="flex items-center gap-1.5 whitespace-nowrap rounded-[9px] bg-fg px-[15px] py-[9px] text-sm font-semibold text-bg">
              {en ? 'Book a demo' : 'Demander une démo'}
              <span className="opacity-60">→</span>
            </a>
            {!wide && (
              <button onClick={() => setMob((m) => !m)} className="grid h-[34px] w-[34px] place-items-center rounded-[9px] border border-line bg-transparent p-0 text-fg">
                <svg width="16" height="12" viewBox="0 0 16 12">
                  <path d="M1 1h14M1 6h14M1 11h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </nav>

      {wide && panel && (
        <div className="absolute left-0 right-0 top-16 border-b border-line bg-bg text-fg shadow-[0_24px_48px_-12px_rgba(0,0,0,.18)]">
          <div className="mx-auto grid max-w-[1240px] gap-8 px-6 pb-8 pt-7" style={{ gridTemplateColumns: panel.cols }}>
            {panel.groups.map((g, gi) => (
              <div key={gi}>
                <div className="mb-3 font-mono text-[11.5px] font-semibold uppercase tracking-[.06em] text-mut">{g.t}</div>
                <div className="grid gap-1" style={{ gridTemplateColumns: g.cols }}>
                  {g.items.map((i, ii) => (
                    <a key={ii} href={i.h} className="flex gap-3 rounded-[10px] p-2.5 text-fg transition-colors hover:bg-bg2">
                      <span className="grid h-8 w-8 flex-none place-items-center rounded-lg border border-line font-mono text-[11px] text-mut">{i.n}</span>
                      <span>
                        <span className="block text-sm font-semibold">{i.t}</span>
                        <span className="mt-0.5 block text-[12.5px] leading-[1.4] text-mut">{i.d}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
            {panel.feature && (
              <a href={panel.feature.h} className="flex min-h-[220px] flex-col overflow-hidden rounded-[14px] bg-[#0A0A0B] text-[#F4F4F5]">
                <div className="flex-1 bg-cover bg-center opacity-85" style={{ backgroundImage: `url(${panel.feature.img})` }} />
                <div className="p-4">
                  <div className="font-mono text-[11px] uppercase tracking-[.06em] text-[#CBF23D]">{panel.feature.k}</div>
                  <div className="mt-1.5 text-[15px] font-semibold leading-[1.3]">{panel.feature.t}</div>
                </div>
              </a>
            )}
          </div>
        </div>
      )}

      {!wide && mob && (
        <div className="absolute left-0 right-0 top-16 h-[calc(100vh-64px)] overflow-auto bg-bg px-6 pb-10 pt-4 text-fg">
          {mobG.map((g, gi) => (
            <div key={gi} className="border-b border-line py-4">
              <div className="mb-2 font-mono text-[11.5px] uppercase tracking-[.06em] text-mut">{g.t}</div>
              {g.items.map((i, ii) => (
                <a key={ii} href={i.h} className="block py-2 text-[17px] font-semibold text-fg">{i.t}</a>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
