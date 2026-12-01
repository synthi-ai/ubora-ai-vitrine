'use client';

import { HOME, LAYERS } from '@/data/ubora';
import { href, type Lang } from '@/lib/site';

const DOCS: [string, string, string][] = [
  ['PV_audition_0412.pdf', 'PDF', 'Greffe · scanner'],
  ['cni_ngono.jpg', 'JPG', 'Mobile · agence'],
  ['releve_oct_2026.pdf', 'PDF', 'E-mail · banque'],
  ['assignation_SCI.tiff', 'TIF', 'Scanner · TGI'],
  ['bilan_kamga_2025.pdf', 'PDF', 'API · core banking'],
  ['jugement_2021_0512.pdf', 'PDF', 'Archive · versement'],
  ['titre_foncier_8841.jpg', 'JPG', 'WhatsApp · notaire'],
  ['facture_sodecam.pdf', 'PDF', 'E-mail · factures@'],
];
const DB: [string, string][] = [
  ['PostgreSQL', 'registre_plaintes'],
  ['Oracle', 'core_banking.kyc'],
  ['MongoDB', 'dossiers.pieces'],
  ['Elasticsearch', 'idx_decisions'],
  ['Qdrant', 'kb_vectors'],
];

export default function Hero({ lang, tick, w }: { lang: Lang; tick: number; w: number }) {
  const en = lang === 'en';
  const x = HOME[lang];
  const layers = LAYERS[lang];
  const NL = layers.length;
  const act = tick % NL;

  const inDocs = [0, 1, 2, 3, 4].map((k) => {
    const d = DOCS[(tick + 4 - k) % DOCS.length];
    const cur = k === 0;
    return {
      name: d[0],
      ext: d[1],
      src: d[2],
      st: cur ? (en ? 'processing' : 'en cours') : '✓',
      sc: cur ? 'var(--ink)' : 'var(--mut)',
      bd: cur ? 'var(--ink)' : 'var(--line)',
      bg: cur ? 'color-mix(in srgb,var(--acc) 10%,var(--card))' : 'var(--card)',
    };
  });

  const coreLayers = layers.map((l, i) => {
    const on = i === act;
    const done = i < act;
    return {
      n: '0' + (i + 1),
      t: l.t,
      notLast: i < NL - 1,
      bd: on ? 'var(--ink)' : 'var(--line)',
      bg: on ? 'color-mix(in srgb,var(--acc) 14%,var(--card))' : 'var(--card)',
      sh: on ? '0 8px 24px -8px var(--glow)' : 'none',
      dot: on ? 'var(--acc)' : done ? '#30D158' : 'var(--line2)',
    };
  });

  const outDbs = DB.map(([t2, d], i) => ({
    t: t2,
    d,
    n: '+' + (1200 + i * 317 + tick * (3 + i)).toLocaleString('fr-FR'),
    bd: act === NL - 1 && i === tick % DB.length ? 'var(--ink)' : 'var(--line)',
  }));

  const docsCount = (48210 + tick * 7).toLocaleString('fr-FR');
  const pipeCols = w >= 860 ? 'minmax(0,1fr) minmax(0,1.05fr) minmax(0,1fr)' : 'minmax(0,1fr)';

  return (
    <section className="relative bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[length:64px_64px] [background-position:center_top] pt-[88px]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,transparent_0%,var(--bg)_78%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-180px] h-[520px] w-[900px] -translate-x-1/2 bg-[radial-gradient(closest-side,var(--glow),transparent)]" />

      <div className="relative mx-auto max-w-[1240px] px-6 text-center">
        <a href={href(lang, 'platform', 'llm')} className="inline-flex items-center gap-2.5 rounded-full border border-line2 bg-card p-[5px_6px] text-[13px] font-medium">
          <span className="rounded-full bg-acc px-[9px] py-[3px] text-[11.5px] font-bold text-[#0A0A0B]">{x.badgeK}</span>
          {x.badge}
          <span className="pr-1.5 text-mut">→</span>
        </a>
        <h1 className="mx-auto mt-[26px] max-w-[1000px] text-[clamp(42px,6.6vw,84px)] font-bold leading-none tracking-[-.05em] [text-wrap:balance]">
          {x.h1a} <span className="text-mut">{x.h1b}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[700px] text-[clamp(17px,1.6vw,20px)] leading-[1.55] text-mut [text-wrap:pretty]">{x.lead}</p>
        <div className="mt-[34px] flex flex-wrap justify-center gap-3">
          <a href={href(lang, 'contact')} className="flex items-center gap-2 rounded-[10px] bg-fg px-[22px] py-[13px] text-[15px] font-semibold text-bg">
            {x.cta1} <span className="opacity-60">→</span>
          </a>
          <a href={href(lang, 'dev')} className="flex items-center gap-2 rounded-[10px] border border-line2 bg-card px-[22px] py-[13px] text-[15px] font-semibold">
            <span className="font-mono text-mut">&gt;_</span> {x.cta2}
          </a>
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-[1240px] px-6">
        <div className="overflow-hidden rounded-[20px] border border-line2 bg-panel shadow-[0_40px_100px_-30px_rgba(0,0,0,.28)]">
          <div className="flex h-11 items-center gap-3.5 border-b border-line bg-bg2 px-4">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-line2" />
              <span className="h-2.5 w-2.5 rounded-full bg-line2" />
              <span className="h-2.5 w-2.5 rounded-full bg-line2" />
            </div>
            <span className="font-mono text-[12px] text-mut">ubora-ai · pipeline / tgi-mfoundi</span>
            <span className="ml-auto flex items-center gap-[7px] font-mono text-[11.5px] text-mut">
              <span className="h-[7px] w-[7px] rounded-full bg-[#30D158] [animation:ub-pulse_2s_infinite]" />
              live · {docsCount} docs
            </span>
          </div>
          <div className="grid min-h-[440px]" style={{ gridTemplateColumns: pipeCols }}>
            {/* Incoming */}
            <div className="flex flex-col gap-2 border-r border-line p-5">
              <div className="mb-1 font-mono text-[11px] uppercase tracking-[.06em] text-mut">{x.colIn}</div>
              {inDocs.map((d, i) => (
                <div key={i} className="flex items-center gap-[11px] rounded-[11px] border p-[10px_11px] [animation:ub-in_.5s_ease_both] transition-all" style={{ borderColor: d.bd, background: d.bg }}>
                  <span className="grid h-9 w-[30px] flex-none place-items-center rounded-[5px] border border-line bg-panel2 font-mono text-[8.5px] font-semibold text-mut">{d.ext}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block overflow-hidden text-ellipsis whitespace-nowrap text-[12.5px] font-semibold">{d.name}</span>
                    <span className="block text-[11.5px] text-mut">{d.src}</span>
                  </span>
                  <span className="font-mono text-[10.5px]" style={{ color: d.sc }}>{d.st}</span>
                </div>
              ))}
            </div>
            {/* Core */}
            <div className="relative flex flex-col items-center justify-center bg-[radial-gradient(var(--grid)_1px,transparent_1px)] bg-[length:16px_16px] p-5">
              <div className="mb-3.5 font-mono text-[11px] uppercase tracking-[.06em] text-mut">Ubora-AI core</div>
              {coreLayers.map((l, i) => (
                <div key={i} className="flex w-[min(300px,100%)] flex-col items-center">
                  <div className="flex w-full items-center gap-3 rounded-[12px] border p-[11px_14px] transition-all" style={{ borderColor: l.bd, background: l.bg, boxShadow: l.sh }}>
                    <span className="font-mono text-[10.5px] text-mut">{l.n}</span>
                    <span className="flex-1 text-[13.5px] font-semibold">{l.t}</span>
                    <span className="h-[7px] w-[7px] rounded-full transition-colors" style={{ background: l.dot }} />
                  </div>
                  {l.notLast && (
                    <svg width="2" height="14" className="block">
                      <line x1="1" y1="0" x2="1" y2="14" stroke="var(--line2)" strokeWidth="2" strokeDasharray="3 3" className="[animation:ub-dash_1s_linear_infinite]" />
                    </svg>
                  )}
                </div>
              ))}
            </div>
            {/* Outgoing */}
            <div className="flex flex-col gap-2 border-l border-line p-5">
              <div className="mb-1 font-mono text-[11px] uppercase tracking-[.06em] text-mut">{x.colOut}</div>
              {outDbs.map((o, i) => (
                <div key={i} className="flex items-center gap-[11px] rounded-[11px] border bg-card p-[10px_11px] transition-colors" style={{ borderColor: o.bd }}>
                  <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-lg bg-panel2">
                    <svg width="15" height="15" viewBox="0 0 22 22">
                      <ellipse cx="11" cy="5" rx="8" ry="3" fill="none" stroke="currentColor" strokeWidth="1.7" />
                      <path d="M3 5v12c0 1.7 3.6 3 8 3s8-1.3 8-3V5M3 11c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="currentColor" strokeWidth="1.7" />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold">{o.t}</span>
                    <span className="block font-mono text-[11.5px] text-mut">{o.d}</span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-ink">{o.n}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
