'use client';

import { HOME, SUITE } from '@/data/ubora';
import { EYEBROW, H2, SECTION_WRAP } from './_shared';
import { href, type Lang } from '@/lib/site';

const CHIP: Record<string, string> = {
  archive: 'sha256 · 30 ans', ged: 'v3 · signé', idp: 'conf 0.98', kb: '3 entités liées', agents: '7/8 pièces', llm: 'on-prem · 0 tiers', store: '15 moteurs',
};
const ORDER = ['archive', 'ged', 'idp', 'kb', 'agents', 'store', 'llm'];

export default function Suite({ lang, w }: { lang: Lang; w: number }) {
  const x = HOME[lang];
  const wide = w >= 980;
  const SM = SUITE[lang];

  const mods = ORDER.map((k, i) => {
    const m = SM.find((z) => z.k === k)!;
    const big = k === 'llm';
    return {
      i: '0' + (i + 1), n: m.n, desc: m.d, pts: m.pts.slice(0, big ? 4 : 3), chip: CHIP[k],
      href: href(lang, 'platform', k),
      span: wide && big ? '1 / -1' : 'auto',
      mw: big ? '720px' : 'none',
      bg: big ? 'color-mix(in srgb,var(--acc) 9%,var(--bg))' : 'var(--bg)',
    };
  });
  const modCols = wide ? 'repeat(3,minmax(0,1fr))' : 'minmax(0,1fr)';

  return (
    <section id="suite" className="border-t border-line bg-bg2 py-[120px]">
      <div className={SECTION_WRAP}>
        <div className="grid items-end gap-[24px_64px] [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
          <div>
            <div data-rv className={EYEBROW}>{x.modK}</div>
            <h2 data-rv className={H2.replace(' [text-wrap:balance]', '')}>{x.modT}</h2>
          </div>
          <p data-rv className="m-0 max-w-[520px] text-[16.5px] leading-[1.55] text-mut">{x.modL}</p>
        </div>
        <div data-rv className="mt-12 grid gap-px overflow-hidden rounded-[18px] border border-line2 bg-line2" style={{ gridTemplateColumns: modCols }}>
          {mods.map((m, i) => (
            <a key={i} href={m.href} className="relative flex min-h-[250px] flex-col gap-3.5 p-[30px_28px] text-fg transition-colors hover:!bg-card" style={{ gridColumn: m.span, background: m.bg }}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11.5px] text-mut">{m.i}</span>
                <span className="rounded-md border border-line2 p-[3px_8px] font-mono text-[11px] text-ink">{m.chip}</span>
              </div>
              <div className="mt-2.5 text-[21px] font-bold tracking-[-.03em]">{m.n}</div>
              <div className="text-[15px] leading-[1.5] text-mut" style={{ maxWidth: m.mw }}>{m.desc}</div>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {m.pts.map((p, pi) => (
                  <span key={pi} className="rounded-[7px] border border-line bg-bg2 p-[5px_9px] text-[12px]">{p}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
