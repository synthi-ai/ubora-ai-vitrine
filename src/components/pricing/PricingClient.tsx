'use client';

import { useState } from 'react';
import { T, PRICING_FAQ } from '@/data/ubora';
import { useViewportWidth, useReveal } from '@/lib/hooks';
import { href, type Lang } from '@/lib/site';

type Cell = { s: string; c: string; w: number };

export default function PricingClient({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const t = T[lang];
  const w = useViewportWidth();
  useReveal();
  const [open, setOpen] = useState(0);

  const tiers = t.tiers.map((p, i) => {
    const hi = i === 1;
    return { ...p, hi, sh: hi ? '0 40px 80px -40px var(--glow)' : 'none', bg: hi ? 'color-mix(in srgb,var(--acc) 7%,var(--card))' : 'var(--card)', fg: 'var(--fg)', bd: hi ? 'var(--ink)' : 'var(--line)', acc: hi ? 'var(--ink)' : 'var(--fg)', btnBg: hi ? '#CBF23D' : 'var(--fg)', btnFg: hi ? '#0A0A0B' : 'var(--bg)' };
  });

  const Q: [string, string][] = PRICING_FAQ[lang];
  const faq = Q.map(([q, a], i) => ({ q, a, open: open === i, rot: open === i ? '45deg' : '0deg', on: () => setOpen((o) => (o === i ? -1 : i)) }));

  const Y: Cell = { s: '✓', c: 'var(--ink)', w: 700 };
  const N: Cell = { s: '—', c: 'var(--mut)', w: 400 };
  const TX = (s: string): Cell => ({ s, c: 'var(--fg)', w: 500 });
  const G: [string, [string, Cell[]][]][] = en
    ? [
        ['Modules', [['Intelligent archiving', [Y, Y, Y]], ['Document management (GED)', [N, Y, Y]], ['IDP · OCR + vision', [Y, Y, Y]], ['Knowledge base', [N, Y, Y]], ['AI agents', [N, TX('Standard'), TX('Custom')]], ['Sovereign LLM', [TX('Shared'), TX('Shared'), TX('Dedicated')]], ['Structured storage', [TX('1 engine'), TX('3 engines'), TX('Unlimited')]]]],
        ['Deployment', [['Ubora-AI cloud', [Y, Y, Y]], ['Sovereign cloud', [N, N, Y]], ['On-premise / offline', [N, N, Y]]]],
        ['Security & support', [['SSO and MFA', [N, Y, Y]], ['Audit log export (SIEM)', [N, N, Y]], ['Service commitment (SLA)', [N, N, Y]], ['Support', [TX('Docs'), TX('E-mail'), TX('Dedicated team')]]]],
      ]
    : [
        ['Modules', [['Archivage intelligent', [Y, Y, Y]], ['GED', [N, Y, Y]], ['IDP · OCR + vision', [Y, Y, Y]], ['Base de connaissances', [N, Y, Y]], ['Agents IA', [N, TX('Standards'), TX('Sur mesure')]], ['LLM souverain', [TX('Partagé'), TX('Partagé'), TX('Dédié')]], ['Stockage structuré', [TX('1 moteur'), TX('3 moteurs'), TX('Illimité')]]]],
        ['Déploiement', [['Cloud Ubora-AI', [Y, Y, Y]], ['Cloud souverain', [N, N, Y]], ['Sur site / hors ligne', [N, N, Y]]]],
        ['Sécurité et support', [['SSO et MFA', [N, Y, Y]], ['Export du journal d’audit (SIEM)', [N, N, Y]], ['Engagement de service (SLA)', [N, N, Y]], ['Support', [TX('Documentation'), TX('E-mail'), TX('Équipe dédiée')]]]],
      ];
  const cmp = G.map(([gt, rows]) => ({ t: gt, rows: rows.map(([rt, v]) => ({ t: rt, v })) }));

  const c = en ? { k: 'Pricing', faqTitle: 'Questions', pop: 'Most chosen', cmpK: 'Compare', cmpT: 'What each plan includes.', feat: 'Feature' } : { k: 'Tarifs', faqTitle: 'Questions fréquentes', pop: 'Le plus choisi', cmpK: 'Comparer', cmpT: 'Ce que comprend chaque offre.', feat: 'Fonction' };
  const tierNames = tiers.map((p) => p.name);
  const cmpCols = w >= 760 ? 'minmax(0,1.6fr) repeat(3,minmax(0,1fr))' : 'minmax(0,1.3fr) repeat(3,minmax(0,1fr))';

  return (
    <>
      <section className="bg-[radial-gradient(ellipse_75%_85%_at_50%_0%,transparent_0%,var(--bg)_85%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px] [background-position:center_top] p-[96px_24px_60px] text-center">
        <div className="mb-4 font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.k}</div>
        <h1 data-rv className="mx-auto max-w-[960px] text-[clamp(40px,5.6vw,72px)] font-bold leading-[1.02] tracking-[-.05em] [text-wrap:balance]">{t.priceTitle}</h1>
        <p data-rv className="mx-auto mt-[22px] max-w-[600px] text-[clamp(17px,1.6vw,20px)] leading-[1.55] text-mut">{t.priceLead}</p>
      </section>

      <section className="bg-bg p-[20px_0_120px]">
        <div className="mx-auto grid max-w-[1240px] items-stretch gap-4 px-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
          {tiers.map((p, i) => (
            <div key={i} data-rv className="relative flex flex-col rounded-[18px] border p-[32px_28px]" style={{ background: p.bg, color: p.fg, borderColor: p.bd, boxShadow: p.sh }}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] uppercase tracking-[.06em]" style={{ color: p.acc }}>{p.name}</span>
                {p.hi && <span className="rounded-md bg-acc p-[3px_9px] text-[11.5px] font-semibold text-[#0A0A0B]">{c.pop}</span>}
              </div>
              <div className="mt-3.5 text-[40px] font-bold tracking-[-.045em]">{p.price}</div>
              <div className="mt-2 min-h-[46px] text-[15px] leading-[1.5] text-mut">{p.d}</div>
              <a href={href(lang, 'contact')} className="mt-[22px] rounded-[10px] border border-line2 p-3 text-center text-[15px] font-semibold" style={{ background: p.btnBg, color: p.btnFg }}>{p.cta}</a>
              <div className="mt-6 flex flex-1 flex-col gap-[11px] border-t border-line pt-[22px]">
                {p.items.map((it, ii) => (
                  <div key={ii} className="flex gap-2.5 text-[14.5px] leading-[1.4]">
                    <svg width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 flex-none"><path d="M3 8.5l3 3 7-7" fill="none" stroke={p.acc} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>{it}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-bg p-[40px_0_120px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.cmpK}</div>
          <h2 data-rv className="mt-3 text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.05] tracking-[-.045em]">{c.cmpT}</h2>
          <div data-rv className="mt-9 overflow-hidden rounded-[16px] border border-line2 bg-card">
            <div className="sticky top-16 z-[2] grid border-b border-line2 bg-bg2" style={{ gridTemplateColumns: cmpCols }}>
              <span className="p-[14px_20px] font-mono text-[12px] uppercase tracking-[.06em] text-mut">{c.feat}</span>
              {tierNames.map((n, i) => (<span key={i} className="p-[14px_12px] text-center text-[13.5px] font-semibold">{n}</span>))}
            </div>
            {cmp.map((g, gi) => (
              <div key={gi}>
                <div className="border-b border-line bg-bg2 p-[12px_20px] font-mono text-[11px] uppercase tracking-[.06em] text-ink">{g.t}</div>
                {g.rows.map((r, ri) => (
                  <div key={ri} className="grid items-center border-b border-line transition-colors hover:bg-bg2" style={{ gridTemplateColumns: cmpCols }}>
                    <span className="p-[13px_20px] text-[14px]">{r.t}</span>
                    {r.v.map((x, xi) => (<span key={xi} className="p-[13px_12px] text-center text-[13px]" style={{ color: x.c, fontWeight: x.w }}>{x.s}</span>))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-bg2 py-[120px]">
        <div className="mx-auto max-w-[820px] px-6">
          <div className="mb-3 font-mono text-[12px] uppercase tracking-[.08em] text-ink">FAQ</div>
          <h2 data-rv className="m-0 text-[clamp(32px,4vw,52px)] font-bold leading-[1.05] tracking-[-.045em]">{c.faqTitle}</h2>
          <div className="mt-10">
            {faq.map((q, i) => (
              <div key={i} className="border-t border-line">
                <button onClick={q.on} className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent p-[24px_0] text-left text-[20px] font-semibold tracking-[-.02em] text-fg">
                  {q.q}<span className="text-[24px] font-light transition-transform" style={{ transform: `rotate(${q.rot})` }}>+</span>
                </button>
                {q.open && <div className="max-w-[680px] p-[0_0_24px] text-[17px] leading-[1.55] text-mut">{q.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
