'use client';

import { useState } from 'react';
import { HOME, CODE, T } from '@/data/ubora';
import { EYEBROW, H2, SECTION_WRAP } from './_shared';
import { href, type Lang } from '@/lib/site';

export function Llm({ lang, tick }: { lang: Lang; tick: number }) {
  const en = lang === 'en';
  const x = HOME[lang];
  const ans = x.llmA || '';
  const typed = ans.slice(0, Math.min(ans.length, 24 + (tick % 14) * 18));
  const llmPts = (x.llmP || []).map(([a, b]) => ({ t: a, d: b }));
  const cites = ['TPI-DLA · p.4', 'CA-LT · p.2', 'Exéc. · p.1'];
  const agents = en ? ['Completeness agent', 'Compliance agent', 'Summary agent'] : ['Agent de complétude', 'Agent de conformité', 'Agent de synthèse'];
  const tp = en ? 'third party' : 'tiers';

  return (
    <section id="llm" className="border-t border-line bg-bg2 py-[120px]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))]">
        <div>
          <div data-rv className={EYEBROW}>{x.llmK}</div>
          <h2 data-rv className={H2}>{x.llmT}</h2>
          <p data-rv className="mt-4 text-[16.5px] leading-[1.55] text-mut">{x.llmL}</p>
          <div data-rv className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line2 bg-line2">
            {llmPts.map((p, i) => (
              <div key={i} className="bg-card p-[18px]">
                <div className="text-[14.5px] font-semibold">{p.t}</div>
                <div className="mt-[5px] text-[13px] leading-[1.5] text-mut">{p.d}</div>
              </div>
            ))}
          </div>
        </div>
        <div data-rv className="overflow-hidden rounded-[18px] border border-line2 bg-card shadow-[0_40px_80px_-40px_rgba(0,0,0,.3)]">
          <div className="flex h-[42px] items-center gap-2 border-b border-line px-4 font-mono text-[11.5px] text-mut">
            <span className="h-[7px] w-[7px] rounded-full bg-[#30D158]" />
            ubora-llm · on-premise · 0 {tp}
          </div>
          <div className="flex flex-col gap-3.5 p-5">
            <div className="max-w-[84%] self-end rounded-[14px_14px_4px_14px] bg-fg p-[12px_15px] text-[14.5px] leading-[1.45] text-bg">{x.llmQ}</div>
            <div className="max-w-[94%] rounded-[14px_14px_14px_4px] border border-line bg-bg2 p-[15px] text-[14.5px] leading-[1.55]">
              {typed}
              <span className="ml-0.5 inline-block h-[15px] w-[7px] align-[-2px] bg-ink [animation:ub-blink_1s_step-end_infinite]" />
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cites.map((c, i) => (
                  <span key={i} className="rounded-md border border-line2 p-[3px_8px] font-mono text-[11px] text-ink">{c}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 border-t border-line pt-1">
              {agents.map((a, i) => (
                <span key={i} className="mt-2.5 rounded-full border border-line2 p-[5px_10px] text-[12px] text-mut">{a}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Dev({ lang }: { lang: Lang }) {
  const x = HOME[lang];
  const [ct, setCt] = useState<'python' | 'node' | 'curl'>('python');
  const codeTabs: ('python' | 'node' | 'curl')[] = ['python', 'node', 'curl'];

  return (
    <section id="dev" className="border-t border-line py-[120px]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr))]">
        <div>
          <div data-rv className={EYEBROW}>{x.devK}</div>
          <h2 data-rv className={H2.replace(' [text-wrap:balance]', '')}>{x.devT}</h2>
          <p data-rv className="mt-4 max-w-[460px] text-[16.5px] leading-[1.55] text-mut">{x.devL}</p>
          <div data-rv className="mt-7 flex flex-wrap gap-3">
            <a href={href(lang, 'dev')} className="rounded-[10px] bg-fg p-[11px_18px] text-[14px] font-semibold text-bg">{x.devCta} →</a>
            <span className="rounded-[10px] border border-line2 p-[11px_16px] font-mono text-[13px] text-mut">pip install ubora</span>
          </div>
        </div>
        <div data-rv className="overflow-hidden rounded-[16px] border border-[rgba(255,255,255,.08)] bg-[#0B0B0D]">
          <div className="flex gap-1 border-b border-[rgba(255,255,255,.07)] p-[10px_12px]">
            {codeTabs.map((c) => (
              <button key={c} onClick={() => setCt(c)} className="cursor-pointer rounded-[7px] border-0 p-[5px_11px] font-mono text-[12px]" style={{ background: ct === c ? 'rgba(255,255,255,.1)' : 'transparent', color: ct === c ? '#F4F4F5' : '#8B8C93' }}>{c}</button>
            ))}
          </div>
          <pre className="m-0 min-h-[300px] overflow-auto p-[22px] font-mono text-[12.5px] leading-[1.7] text-[#D4D4D8]">{CODE[ct]}</pre>
        </div>
      </div>
    </section>
  );
}

export function Security({ lang }: { lang: Lang }) {
  const x = HOME[lang];
  const t = T[lang];
  const secu = t.secu.map((s, i) => ({ ...s, n: '0' + (i + 1) }));

  return (
    <section id="security" className="border-t border-line bg-bg2 py-[120px]">
      <div className={SECTION_WRAP}>
        <div data-rv className={EYEBROW}>{x.secK}</div>
        <h2 data-rv className={`${H2} max-w-[760px]`}>{x.secT}</h2>
        <div data-rv className="mt-12 grid gap-px overflow-hidden rounded-[18px] border border-line2 bg-line2 [grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))]">
          {secu.map((s, i) => (
            <div key={i} className="min-h-[170px] bg-card p-7">
              <div className="font-mono text-[11.5px] text-ink">{s.n}</div>
              <div className="mt-4 text-[18px] font-semibold tracking-[-.02em]">{s.t}</div>
              <div className="mt-1.5 text-[14px] leading-[1.5] text-mut">{s.d}</div>
            </div>
          ))}
        </div>
        <a href={href(lang, 'security')} className="mt-5 inline-flex gap-1.5 text-[14px] font-semibold">
          {t.secuNote} <span className="text-mut">→</span>
        </a>
      </div>
    </section>
  );
}

export function FinalCta({ lang }: { lang: Lang }) {
  const x = HOME[lang];
  return (
    <section className="relative overflow-hidden border-t border-line bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[length:64px_64px] [background-position:center] p-[140px_24px] text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,transparent,var(--bg)_80%)]" />
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
      <div className="relative">
        <h2 data-rv className="mx-auto max-w-[900px] text-[clamp(36px,5.4vw,68px)] font-bold leading-[1.02] tracking-[-.05em] [text-wrap:balance]">{x.ctaT}</h2>
        <p data-rv className="mx-auto mt-5 max-w-[540px] text-[17px] leading-[1.55] text-mut">{x.ctaL}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={href(lang, 'contact')} className="rounded-[10px] bg-fg p-[13px_22px] text-[15px] font-semibold text-bg">{x.ctaB} →</a>
          <a href={href(lang, 'pricing')} className="rounded-[10px] border border-line2 bg-card p-[13px_22px] text-[15px] font-semibold">{x.ctaS}</a>
        </div>
      </div>
    </section>
  );
}
