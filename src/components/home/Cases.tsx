'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { HOME, CASES, IMG } from '@/data/ubora';
import { EYEBROW, H2, SECTION_WRAP } from './_shared';
import { href, img, type Lang } from '@/lib/site';

export default function Cases({ lang, tick, w }: { lang: Lang; tick: number; w: number }) {
  const en = lang === 'en';
  const x = HOME[lang];
  const CA = CASES[lang];
  const wide = w >= 980;
  const [ui, setUi] = useState(0);
  const [ucStep, setUcStep] = useState(0);

  const cs = CA[ui];
  useEffect(() => {
    if (tick > 0 && tick % 3 === 0) setUcStep((s) => (s + 1) % cs.steps.length);
  }, [tick, cs.steps.length]);

  const uc = {
    img: img(ui === 0 ? IMG.justice[0] : IMG.finance[1], 1400),
    eyebrow: cs.eyebrow,
    title: cs.title,
    href: ui === 0 ? href(lang, 'justice') : href(lang, 'finance'),
    steps: cs.steps.map((s, i) => ({
      n: String(i + 1), t: s.t, d: s.d, db: s.db, active: i === ucStep,
      op: i === ucStep ? '1' : '.6',
      nb: i === ucStep ? 'var(--acc)' : i < ucStep ? 'var(--fg)' : 'var(--bg2)',
      nc: i === ucStep ? '#0A0A0B' : i < ucStep ? 'var(--bg)' : 'var(--mut)',
      on: () => setUcStep(i),
    })),
  };
  const ucTabs = [en ? 'Justice' : 'Justice', en ? 'Banking' : 'Banque'].map((tt, i) => ({
    t: tt, active: ui === i, on: () => { setUi(i); setUcStep(0); },
  }));
  const ucCols = wide ? 'minmax(0,1fr) minmax(0,1fr)' : 'minmax(0,1fr)';

  return (
    <section id="cases" className="border-t border-line py-[120px]">
      <div className={SECTION_WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div data-rv className={EYEBROW}>{x.ucK}</div>
            <h2 data-rv className={`${H2} max-w-[760px]`}>{x.ucT}</h2>
          </div>
          <div className="flex gap-1 rounded-[11px] border border-line2 bg-card p-1">
            {ucTabs.map((b, i) => (
              <button key={i} onClick={b.on} className="cursor-pointer rounded-lg border-0 p-[8px_16px] text-[14px] font-semibold transition-all" style={{ background: b.active ? 'var(--fg)' : 'transparent', color: b.active ? 'var(--bg)' : 'var(--mut)' }}>{b.t}</button>
            ))}
          </div>
        </div>
        <div data-rv className="mt-10 grid overflow-hidden rounded-[18px] border border-line2 bg-card" style={{ gridTemplateColumns: ucCols }}>
          <div className="relative min-h-[440px] bg-[#111]">
            <Image src={uc.img} alt="" fill unoptimized className="object-cover" sizes="(max-width:980px) 100vw, 620px" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_40%,rgba(0,0,0,.82))]" />
            <div className="absolute bottom-[22px] left-[22px] right-[22px] text-[#F4F4F5]">
              <div className="font-mono text-[11.5px] text-[#CBF23D]">{uc.eyebrow}</div>
              <div className="mt-2 text-[clamp(20px,2.2vw,26px)] font-bold leading-[1.2] tracking-[-.03em] [text-wrap:balance]">{uc.title}</div>
            </div>
          </div>
          <div className="flex flex-col p-7">
            {uc.steps.map((s, i) => (
              <button key={i} onClick={s.on} className="flex cursor-pointer items-start gap-3.5 border-0 border-b border-line bg-transparent py-[11px] text-left font-[inherit] text-fg">
                <span className="grid h-6 w-6 flex-none place-items-center rounded-[7px] font-mono text-[10.5px] font-semibold transition-all" style={{ background: s.nb, color: s.nc }}>{s.n}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold transition-opacity" style={{ opacity: s.op }}>{s.t}</span>
                  {s.active && (
                    <>
                      <span className="mt-1.5 block text-[13.5px] leading-[1.5] text-mut [animation:ub-in_.4s_ease_both]">{s.d}</span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded-md bg-[color-mix(in_srgb,var(--acc)_16%,var(--card))] p-[3px_8px] font-mono text-[11px] text-ink">→ {s.db}</span>
                      </span>
                    </>
                  )}
                </span>
              </button>
            ))}
            <a href={uc.href} className="mt-5 flex items-center gap-1.5 text-[14px] font-semibold">
              {x.ucMore} <span className="text-mut">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
