'use client';

import Image from 'next/image';
import { T, SECT, CASES, IMG } from '@/data/ubora';
import { useTick, useViewportWidth, useReveal } from '@/lib/hooks';
import { href, img, type Lang } from '@/lib/site';

const DBS = ['PostgreSQL', 'Oracle', 'MongoDB', 'Elasticsearch', 'SQL Server', 'Qdrant', 'Snowflake', 'MinIO'];

export default function SectorsClient({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const t = T[lang];
  const tick = useTick(1500);
  const w = useViewportWidth();
  useReveal();
  const wide = w >= 900;

  const c = en
    ? { lead: 'Seven industries, one platform. The same engine adapts to each set of documents, rules and systems.', more: 'Follow the full journey', cta: 'Your documents are not like anyone else’s. Let’s look at them together.', demo: 'Book a demo' }
    : { lead: 'Sept secteurs, une seule plateforme. Le même moteur s’adapte à chaque famille de documents, de règles et de systèmes.', more: 'Suivre le parcours complet', cta: 'Vos documents ne ressemblent à aucun autre. Regardons-les ensemble.', demo: 'Demander une démo' };

  const sectList = SECT[lang];
  const sectors = sectList.map((s, i) => {
    const docs = s.docs || [];
    const fl = s.flows || [];
    const fa = tick % Math.max(1, fl.length);
    const live = [0, 1, 2, 3].map((k) => { const j = tick + 4 - k; return { t: docs[(j + i) % Math.max(1, docs.length)] || '', c: 'conf 0.9' + ((j + i) % 9), db: DBS[(j + i * 3) % DBS.length], an: k === 0 ? 'ub-in .45s ease both' : 'none' }; });
    return { ...s, i: String(i + 1).padStart(2, '0'), n: String(i + 1).padStart(2, '0') + ' / ' + String(sectList.length).padStart(2, '0'), anchor: '#' + s.k, img1: img((IMG[s.k as keyof typeof IMG] as string[])[0], 1400), bg: i % 2 ? 'var(--bg2)' : 'var(--bg)', ord: wide && i % 2 ? 2 : 0, live, count: (12400 + i * 2310 + tick * (5 + i)).toLocaleString('fr-FR') + (en ? ' docs today' : ' docs aujourd’hui'), flowItems: fl.map((f, k) => ({ t: f, op: k === fa ? '1' : '.5', bar: k === fa ? 'var(--ink)' : 'transparent' })) };
  });

  const CA = CASES[lang];
  const deep = [
    { href: href(lang, 'justice'), img: img(IMG.justice[0], 1400), eyebrow: CA[0].eyebrow, title: CA[0].title },
    { href: href(lang, 'finance'), img: img(IMG.finance[1], 1400), eyebrow: CA[1].eyebrow, title: CA[1].title },
  ];
  const rowCols = wide ? 'minmax(0,1fr) minmax(0,1.05fr)' : 'minmax(0,1fr)';

  return (
    <>
      <section className="bg-[radial-gradient(ellipse_75%_85%_at_50%_0%,transparent_0%,var(--bg)_85%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px] [background-position:center_top] p-[96px_24px_60px] text-center">
        <div data-rv className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{t.indEyebrow}</div>
        <h1 data-rv className="mx-auto mt-2.5 max-w-[1000px] text-[clamp(40px,5.6vw,72px)] font-bold leading-[1.02] tracking-[-.05em] [text-wrap:balance]">{t.indTitle}</h1>
        <p data-rv className="mx-auto mt-[22px] max-w-[640px] text-[clamp(17px,1.6vw,20px)] leading-[1.55] text-mut">{c.lead}</p>
        <div data-rv className="mt-9 flex flex-wrap justify-center gap-2">
          {sectors.map((s, i) => (<a key={i} href={s.anchor} className="rounded-lg border border-line2 bg-card p-[8px_14px] text-[14px] font-semibold text-fg">{s.name}</a>))}
        </div>
      </section>

      <section className="bg-bg p-[20px_22px_100px]">
        <div className="mx-auto grid max-w-[1240px] gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))]">
          {deep.map((k, i) => (
            <a key={i} href={k.href} data-rv className="relative flex items-end overflow-hidden rounded-[18px] bg-[#111] text-[#F5F5F7]" style={{ aspectRatio: '16/11' }}>
              <Image src={k.img} alt="" fill unoptimized className="object-cover" sizes="(max-width:900px) 100vw, 600px" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_30%,rgba(0,0,0,.9))]" />
              <div className="relative p-[30px]">
                <div className="font-mono text-[11.5px] uppercase tracking-[.06em] text-[#CBF23D]">{k.eyebrow}</div>
                <div className="mt-1.5 text-[clamp(22px,2.4vw,30px)] font-bold leading-[1.12] tracking-[-.035em]">{k.title}</div>
                <div className="mt-3 text-[16px] text-[#CBF23D]">{c.more} ›</div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <div className="sticky top-16 z-40 border-y border-line bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] [backdrop-filter:blur(14px)]">
        <div className="mx-auto flex h-[46px] max-w-[1240px] items-center gap-1 overflow-x-auto px-6 [scrollbar-width:none]">
          {sectors.map((s, i) => (
            <a key={i} href={s.anchor} className="flex flex-none items-center gap-[7px] rounded-[7px] p-[6px_11px] text-[13px] font-medium text-mut">
              <span className="font-mono text-[10.5px] opacity-70">{s.i}</span>{s.name}
            </a>
          ))}
        </div>
      </div>

      {sectors.map((s, si) => (
        <section key={si} id={s.k} className="scroll-mt-[110px] border-t border-line p-[110px_0]" style={{ background: s.bg }}>
          <div className="mx-auto grid max-w-[1240px] items-start gap-14 px-6" style={{ gridTemplateColumns: rowCols }}>
            <div style={{ order: s.ord }}>
              <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{s.n}</div>
              <h2 data-rv className="mt-3 text-[clamp(32px,4vw,50px)] font-bold leading-[1.04] tracking-[-.045em]">{s.name}</h2>
              <p data-rv className="mt-3.5 max-w-[520px] text-[17px] leading-[1.55] text-mut">{s.tag}</p>
              <div data-rv className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line2 bg-line2">
                <div className="bg-card p-5">
                  <div className="font-mono text-[11px] uppercase tracking-[.06em] text-mut">{t.before}</div>
                  <div className="mt-2.5 text-[14.5px] leading-[1.5]">{s.pain}</div>
                </div>
                <div className="bg-[color-mix(in_srgb,var(--acc)_9%,var(--card))] p-5">
                  <div className="font-mono text-[11px] uppercase tracking-[.06em] text-ink">{t.after}</div>
                  <div className="mt-2.5 text-[14.5px] leading-[1.5]">{s.gain}</div>
                </div>
              </div>
              <div data-rv className="mt-6">
                <div className="font-mono text-[11px] uppercase tracking-[.06em] text-mut">{t.flowsLabel}</div>
                <div className="mt-2.5 border-l border-line2">
                  {s.flowItems.map((f, fi) => (
                    <div key={fi} className="relative py-2 pl-[18px] text-[15px] font-semibold transition-opacity" style={{ opacity: f.op }}>
                      <span className="absolute -left-px bottom-0 top-0 w-0.5" style={{ background: f.bar }} />{f.t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div data-rv className="relative">
              <div className="overflow-hidden rounded-[18px] bg-[#111]" style={{ aspectRatio: '4/3' }}>
                <Image src={s.img1} alt="" width={720} height={540} unoptimized className="block h-full w-full object-cover" />
              </div>
              <div className="relative mx-5 -mt-[90px] overflow-hidden rounded-[14px] border border-line2 bg-[color-mix(in_srgb,var(--card)_94%,transparent)] shadow-[0_30px_60px_-30px_rgba(0,0,0,.4)] [backdrop-filter:blur(16px)]">
                <div className="flex h-[38px] items-center gap-2 border-b border-line px-3.5 font-mono text-[11px] text-mut">
                  <span className="h-[7px] w-[7px] rounded-full bg-[#30D158] [animation:ub-pulse_2s_infinite]" />
                  ubora-ai · {s.k}
                  <span className="ml-auto">{s.count}</span>
                </div>
                <div className="p-[6px_14px_12px]">
                  {s.live.map((d, di) => (
                    <div key={di} className="grid items-center gap-3 border-b border-line py-2 text-[13px] [grid-template-columns:minmax(0,1fr)_auto_auto]" style={{ animation: d.an }}>
                      <span className="overflow-hidden text-ellipsis whitespace-nowrap font-medium">{d.t}</span>
                      <span className="font-mono text-[10.5px] text-mut">{d.c}</span>
                      <span className="rounded-[5px] bg-[color-mix(in_srgb,var(--acc)_16%,var(--card))] p-[2px_7px] font-mono text-[10.5px] text-ink">→ {d.db}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-line bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,transparent,var(--bg)_80%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px] [background-position:center] p-[130px_24px] text-center">
        <h2 data-rv className="mx-auto max-w-[860px] text-[clamp(34px,4.6vw,60px)] font-bold leading-[1.02] tracking-[-.05em] [text-wrap:balance]">{c.cta}</h2>
        <div className="mt-8 flex justify-center gap-3.5">
          <a href={href(lang, 'contact')} className="rounded-[10px] bg-fg p-[12px_20px] text-[15px] font-semibold text-bg">{c.demo} →</a>
        </div>
      </section>
    </>
  );
}
