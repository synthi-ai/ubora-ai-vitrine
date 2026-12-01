'use client';

import { HOME } from '@/data/ubora';
import { EYEBROW, H2, SECTION_WRAP } from './_shared';
import type { Lang } from '@/lib/site';

const EV: [string, string, string][] = [
  ['document.captured', '#64D2FF', 'PV_audition_0412.pdf · 6 pages · scanner greffe'],
  ['archive.sealed', '#BF5AF2', 'sha256:9f2c…a41 · plan 3.2.1 · conservation 30 ans'],
  ['idp.classified', '#CBF23D', 'type=pv_audition · conf 0.98'],
  ['idp.extracted', '#CBF23D', '14 champs · 1 en revue (num_dossier 0.82)'],
  ['review.confirmed', '#30D158', 'a.fotso · num_dossier=TGI-MFOUNDI/2026/04812'],
  ['kb.indexed', '#FF9F0A', '3 entités liées · 2 dossiers connexes'],
  ['agent.checked', '#FF9F0A', 'complétude 7/8 · pièce manquante : certificat médical'],
  ['db.written', '#30D158', 'postgres.registre_plaintes · id 88412'],
  ['db.written', '#30D158', 'elastic.idx_dossiers · 1 doc'],
];

export default function Stream({ lang, tick, w }: { lang: Lang; tick: number; w: number }) {
  const en = lang === 'en';
  const x = HOME[lang];
  const wide = w >= 980;
  const stage = tick % EV.length;

  const events: { time: string; type: string; c: string; p: string; anim: string; bg: string }[] = [];
  for (let k = 0; k < 9; k++) {
    const j = tick - k;
    if (j < 0) break;
    const e = EV[j % EV.length];
    const sec = 12 + j * 2;
    events.push({
      time: '09:' + String(14 + Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'),
      type: e[0], c: e[1], p: e[2],
      anim: k === 0 ? 'ub-in .45s ease both' : 'none',
      bg: k === 0 ? 'rgba(203,242,61,.06)' : 'transparent',
    });
  }

  const REC: [string, string, number][] = [
    ['dossier', 'TGI-MFOUNDI/2026/04812', 3],
    ['nature', en ? 'Breach of trust' : 'Abus de confiance', 2],
    ['plaignant', 'M. Essomba J.', 3],
    ['mis_en_cause', 'Ets Nkotto SARL', 3],
    ['date_faits', '2026-09-14', 3],
    ['source', 'PV_audition_0412.pdf · p.2', 3],
    ['statut', en ? 'Complete 7/8' : 'Complet 7/8', 6],
  ];
  const record = REC.map(([k, v, s]) => ({ k, v, op: stage >= s ? '1' : '.18' }));
  const recDbs = ['postgres', 'elastic', 'qdrant', 'archive'].map((b, i) => {
    const on = stage >= 7 - (i === 3 ? 6 : 0) || (i === 2 && stage >= 5);
    return { t: b, bg: on ? 'color-mix(in srgb,var(--acc) 18%,var(--card))' : 'var(--bg2)', c: on ? 'var(--ink)' : 'var(--mut)' };
  });
  const streamCols = wide ? 'minmax(0,1.35fr) minmax(0,1fr)' : 'minmax(0,1fr)';

  return (
    <section id="stream" className="border-t border-line py-[120px]">
      <div className={SECTION_WRAP}>
        <div className="grid items-end gap-[24px_64px] [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
          <div>
            <div data-rv className={EYEBROW}>{x.strK}</div>
            <h2 data-rv className={H2}>{x.strT}</h2>
          </div>
          <p data-rv className="m-0 max-w-[520px] text-[16.5px] leading-[1.55] text-mut">{x.strL}</p>
        </div>
        <div data-rv className="mt-12 grid gap-4" style={{ gridTemplateColumns: streamCols }}>
          <div className="overflow-hidden rounded-[16px] border border-[rgba(255,255,255,.08)] bg-[#0B0B0D] text-[#E4E4E7]">
            <div className="flex h-[42px] items-center gap-2.5 border-b border-[rgba(255,255,255,.07)] px-4 font-mono text-[11.5px] text-[#8B8C93]">
              <span className="h-[7px] w-[7px] rounded-full bg-[#30D158] [animation:ub-pulse_2s_infinite]" />
              {x.logT}
              <span className="ml-auto">wss://events.ubora-ai</span>
            </div>
            <div className="min-h-[360px] py-2.5 font-mono text-[12px] leading-[1.5]">
              {events.map((e, i) => (
                <div key={i} className="grid gap-3 px-4 py-1.5 [grid-template-columns:70px_168px_minmax(0,1fr)]" style={{ animation: e.anim, background: e.bg }}>
                  <span className="text-[#6B6C73]">{e.time}</span>
                  <span style={{ color: e.c }}>{e.type}</span>
                  <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[#A1A1AA]">{e.p}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-[16px] border border-line2 bg-card">
            <div className="flex h-[42px] items-center justify-between border-b border-line px-4 font-mono text-[11.5px] text-mut">
              <span>{x.recT}</span>
              <span>decision · v1</span>
            </div>
            <div className="px-4 pb-4 pt-2">
              {record.map((r, i) => (
                <div key={i} className="flex justify-between gap-3 border-b border-line py-2.5 transition-opacity" style={{ opacity: r.op }}>
                  <span className="font-mono text-[12px] text-mut">{r.k}</span>
                  <span className="text-right text-[13px] font-semibold">{r.v}</span>
                </div>
              ))}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {recDbs.map((b, i) => (
                  <span key={i} className="rounded-md border border-line p-[4px_9px] font-mono text-[11px] transition-all" style={{ background: b.bg, color: b.c }}>{b.t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
