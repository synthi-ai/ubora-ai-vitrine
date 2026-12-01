'use client';

import { useRef } from 'react';
import { useScrollProgress } from '@/lib/hooks';
import type { Lang } from '@/lib/site';

type Block = {
  x: string; y: string; w: string; h: string; r: string; bg: string; bd: string; z: string;
  pad: string; jc: string; ai: string; ta: string; fs: string;
  hasIc: boolean; ic?: string; k: string; kc: string; t: string; tc: string; hasTags: boolean; tags: string[];
};

const DBI =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22"><ellipse cx="11" cy="5" rx="8" ry="3" fill="none" stroke="#0A0A0B" stroke-width="1.7"/><path d="M3 5v12c0 1.7 3.6 3 8 3s8-1.3 8-3V5M3 11c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="#0A0A0B" stroke-width="1.7"/></svg>'
  );
const DBL: [string, string][] = [
  ['PostgreSQL', 'postgresql'], ['Oracle', '@oracle'], ['SQL Server', '@mssql'], ['MySQL', 'mysql'],
  ['MongoDB', 'mongodb'], ['Elastic', 'elasticsearch'], ['OpenSearch', 'opensearch'], ['Qdrant', '@db'],
  ['Neo4j', 'neo4j'], ['ClickHouse', 'clickhouse'], ['Snowflake', 'snowflake'], ['MinIO', 'minio'],
];
const ico = (sl: string): string =>
  sl === '@oracle'
    ? 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg'
    : sl === '@mssql'
      ? 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg'
      : sl === '@db'
        ? DBI
        : 'https://cdn.simpleicons.org/' + sl;

const ZN: [number, number][] = [[20, 230], [270, 200], [490, 250], [760, 350], [1130, 260], [1410, 210]];

export default function Architecture({ lang, tick, w }: { lang: Lang; tick: number; w: number }) {
  const en = lang === 'en';
  const ref = useRef<HTMLElement>(null);
  const apRaw = useScrollProgress(ref);
  const ap = Math.round(apRaw * 60) / 60;
  const big2 = w >= 860;
  const stg = big2 ? Math.min(5, Math.floor(ap * 6 * 1.01)) : tick % 6;

  const AF = en
    ? { k: 'Architecture · end-to-end flow', t: 'From the first page to every system that uses it.' }
    : { k: 'Architecture · flux de bout en bout', t: 'De la première page à chaque système qui l’utilise.' };

  const ST: [string, string][] = en
    ? [
        ['Capture', 'Scanners, branch mobiles, e-mail, WhatsApp and APIs. Batches are split, each page is deskewed, denoised and given a quality score.'],
        ['Document vision', 'A vision transformer maps the layout, OCR and vision-language engines (Chandra OCR 2, PaddleOCR-VL…) read each block, and a vision agent rereads uncertain regions.'],
        ['Archive & GED', 'The original is sealed with its hash and retention rule, then versioned, classified and shared in the document management space.'],
        ['Knowledge & agents', 'Entities are linked in the knowledge base. Agents check completeness and compliance, and the sovereign LLM answers with cited sources.'],
        ['Structured storage', 'Each field is mapped to a schema and written in parallel to the engines you choose: relational, document, search, vector, graph or object.'],
        ['Usage', 'Unified search, business applications, portals and dashboards read the same structured data, linked back to the source page.'],
      ]
    : [
        ['Capture', 'Scanners, mobiles en agence, e-mail, WhatsApp et API. Les lots sont séparés, chaque page est redressée, débruitée et reçoit un score de qualité.'],
        ['Vision documentaire', 'Un transformer de vision cartographie la mise en page, des moteurs OCR et vision-langage (Chandra OCR 2, PaddleOCR-VL…) lisent chaque bloc, et un agent de vision relit les zones incertaines.'],
        ['Archive et GED', "L'original est scellé avec son empreinte et sa règle de conservation, puis versionné, classé et partagé dans l'espace GED."],
        ['Connaissance et agents', "Les entités sont reliées dans la base de connaissances. Les agents contrôlent complétude et conformité, et le LLM souverain répond avec ses sources."],
        ['Stockage structuré', 'Chaque champ est mappé sur un schéma et écrit en parallèle dans les moteurs choisis : relationnel, document, recherche, vectoriel, graphe ou objet.'],
        ['Usages', 'Recherche unifiée, applications métiers, portails et tableaux de bord lisent les mêmes données structurées, reliées à la page source.'],
      ];

  const ON = (i: number) => i === stg;
  const Z = (i: number, base: number) => (ON(i) ? base + 30 : base) + 'px';
  const card = (i: number, o: Partial<Block>): Block => ({
    r: '14px', pad: '12px 14px', jc: 'center', ai: 'flex-start', ta: 'left', fs: '16px',
    hasIc: false, hasTags: false, tags: [], k: '', kc: 'var(--mut)', tc: 'var(--fg)',
    bg: ON(i) ? 'color-mix(in srgb,var(--acc) 16%,var(--panel))' : 'var(--panel)',
    bd: ON(i) ? 'var(--ink)' : 'var(--line2)', z: Z(i, 16), x: '', y: '', w: '', h: '', t: '',
    ...o,
  });

  const blocks: Block[] = [];
  (en
    ? [['scanner', 'Registry scanner'], ['mobile', 'Branch mobile'], ['e-mail', 'Inboxes'], ['whatsapp', 'Messaging'], ['api', 'Core systems']]
    : [['scanner', 'Scanner du greffe'], ['mobile', 'Mobile en agence'], ['e-mail', 'Boîtes e-mail'], ['whatsapp', 'Messageries'], ['api', 'Systèmes métiers']]
  ).forEach(([k2, tt], j) => blocks.push(card(0, { x: '36px', y: 80 + j * 116 + 'px', w: '198px', h: '92px', k: k2, t: tt })));
  blocks.push(card(1, { x: '286px', y: '150px', w: '168px', h: '420px', k: en ? 'prep' : 'préparation', t: en ? 'Split, deskew, quality' : 'Séparation, redressement, qualité', hasTags: true, tags: en ? ['Deskew', 'Denoise', 'Score'] : ['Redressement', 'Débruitage', 'Score'], jc: 'flex-end', fs: '15px' }));
  ([['ViT', en ? 'Layout transformer' : 'Transformer de mise en page', ['15+ blocks', 'reading order']], ['OCR · VLM', 'Chandra OCR 2 · PaddleOCR-VL', ['DeepSeek-OCR 2', 'MinerU', 'Tesseract']], ['agent', en ? 'Agentic vision' : 'Vision agentique', ['crop & zoom', 'vote']]] as [string, string, string[]][]).forEach(([k2, tt, tg], j) =>
    blocks.push(card(2, { x: '506px', y: '150px', w: '218px', h: '420px', k: k2, t: tt, hasTags: true, tags: tg, jc: 'flex-end', fs: '15px', z: (ON(2) ? 40 : 14) + j * (ON(2) ? 56 : 30) + 'px' }))
  );
  const CORE: [string, string, number][] = en
    ? [['archive', 'Archive · sealed', 2], ['ged', 'GED · versions', 2], ['kb', 'Knowledge base', 3], ['agents', 'AI agents', 3], ['llm', 'Sovereign LLM', 3], ['schema', 'Structuring', 4]]
    : [['archive', 'Archive · scellée', 2], ['ged', 'GED · versions', 2], ['kb', 'Base de connaissances', 3], ['agents', 'Agents IA', 3], ['llm', 'LLM souverain', 3], ['schéma', 'Structuration', 4]];
  CORE.forEach(([k2, tt, st2], j) => {
    const cx = 776 + (j % 2) * 172;
    const cy = 80 + Math.floor(j / 2) * 186;
    const on = st2 === stg;
    blocks.push(card(st2, { x: cx + 'px', y: cy + 'px', w: '150px', h: '160px', k: k2, t: tt, jc: 'flex-end', fs: '15px', bg: on ? 'color-mix(in srgb,var(--acc) 18%,var(--panel))' : 'var(--panel)', bd: on ? 'var(--ink)' : 'var(--line2)', z: (on ? 46 : 16) + 'px' }));
  });
  const hotDb = tick % 12;
  DBL.forEach(([nm, sl], j) => {
    const on = ON(4) && j === hotDb;
    blocks.push({ x: 1146 + (j % 3) * 80 + 'px', y: 80 + Math.floor(j / 3) * 140 + 'px', w: '70px', h: '112px', r: '12px', pad: '8px 4px', jc: 'center', ai: 'center', ta: 'center', fs: '11px', hasIc: true, ic: ico(sl), hasTags: false, tags: [], k: '', kc: 'transparent', t: nm, tc: '#0A0A0B', bg: '#FFFFFF', bd: on || (ON(4) && j % 4 === tick % 4) ? 'var(--ink)' : 'rgba(10,10,11,.12)', z: (on ? 54 : ON(4) ? 26 : 14) + 'px' });
  });
  (en
    ? [['search', 'Unified search'], ['apps', 'Business apps'], ['portal', 'Citizen portals'], ['bi', 'Dashboards']]
    : [['recherche', 'Recherche unifiée'], ['apps', 'Applications métiers'], ['portail', 'Portails usagers'], ['bi', 'Tableaux de bord']]
  ).forEach(([k2, tt], j) => blocks.push(card(5, { x: '1426px', y: 110 + j * 132 + 'px', w: '178px', h: '100px', k: k2, t: tt })));

  const LK: [number, number, number, number][] = [];
  [0, 1, 2, 3, 4].forEach((j) => LK.push([234, 126 + j * 116, 52, 0]));
  [230, 360, 490].forEach((y) => LK.push([454, y, 52, 1]));
  [160, 346, 532].forEach((y) => LK.push([724, y, 52, 2]));
  [160, 346, 532].forEach((y) => LK.push([1098, y, 48, 3]));
  [160, 300, 440, 580].forEach((y) => LK.push([1376, y, 50, 4]));
  const links = LK.map(([lx, ly, lw, li], j) => ({ x: lx + 'px', y: ly + 'px', py: ly - 5 + 'px', w: lw + 'px', dur: 1.4 + (j % 3) * 0.3 + 's', dl: -j * 0.37 + 's', op: li <= stg || !big2 ? '1' : '.25' }));

  const bh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const bScale = Math.max(0.3, Math.min(1, (w - 24) / 1800, (bh - 64 - 230) / 920));
  const bW = Math.round(1800 * bScale) + 'px';
  const bH = Math.round(920 * bScale) + 'px';
  const boardMin = big2 ? '0px' : Math.round(920 * bScale) + 'px';
  const capCols = w >= 860 ? 'minmax(0,.6fr) minmax(0,1.4fr)' : 'minmax(0,1fr)';
  const aCur = { n: '0' + (stg + 1), t: ST[stg][0], d: ST[stg][1] };

  const zones = ZN.map(([zx, zw], i) => {
    const on = i === stg;
    return { x: zx + 'px', w: zw + 'px', lx: zx + 16 + 'px', n: '0' + (i + 1), t: ST[i][0], bd: on ? 'var(--ink)' : 'transparent', bg: on ? 'color-mix(in srgb,var(--acc) 7%,transparent)' : 'transparent', fc: on ? 'var(--ink)' : 'var(--mut)' };
  });

  const aSteps = ST.map(([tt], i) => ({
    n: '0' + (i + 1), t: tt, active: i === stg,
    go: () => {
      const el = ref.current;
      if (!el || !big2) return;
      window.scrollTo({ top: el.offsetTop + ((i + 0.5) / 6) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' });
    },
  }));

  return (
    <section
      ref={ref}
      id="archi"
      className="mt-20 border-t border-line"
      style={{ height: big2 ? '460vh' : 'auto' }}
    >
      <div
        className="flex flex-col overflow-hidden bg-[radial-gradient(var(--grid)_1px,transparent_1px)] bg-[length:22px_22px]"
        style={{ position: big2 ? 'sticky' : 'relative', top: 64, height: big2 ? 'calc(100vh - 64px)' : 'auto', padding: big2 ? 0 : '80px 0' }}
      >
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-end justify-between gap-[16px_40px] px-6 pt-7">
          <div>
            <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{AF.k}</div>
            <h2 className="mt-2.5 max-w-[640px] text-[clamp(28px,3.4vw,44px)] font-bold leading-[1.04] tracking-[-.045em] [text-wrap:balance]">{AF.t}</h2>
          </div>
          <div className="flex flex-wrap gap-1 rounded-[11px] border border-line2 bg-card p-1">
            {aSteps.map((s, i) => (
              <button key={i} onClick={s.go} className="flex cursor-pointer items-center gap-[7px] rounded-lg border-0 p-[7px_11px] text-[12.5px] font-semibold transition-all" style={{ background: s.active ? 'var(--fg)' : 'transparent', color: s.active ? 'var(--bg)' : 'var(--mut)' }}>
                <span className="font-mono text-[10.5px] opacity-65">{s.n}</span>
                {s.t}
              </button>
            ))}
          </div>
        </div>

        <div className="relative grid flex-1 place-items-center" style={{ minHeight: boardMin }}>
          <div className="relative" style={{ width: bW, height: bH }}>
            <div className="absolute left-1/2 top-1/2" style={{ transform: `translate(-50%,-50%) scale(${bScale.toFixed(3)})` }}>
              <div style={{ perspective: '2600px' }}>
                <div className="relative rounded-[30px] border border-line2 bg-card bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[length:40px_40px] shadow-[0_90px_140px_-70px_rgba(0,0,0,.4)]" style={{ width: 1640, height: 680, transformStyle: 'preserve-3d', transform: 'rotateX(48deg) rotateZ(-22deg)' }}>
                  {zones.map((z, i) => (
                    <div key={'z' + i}>
                      <div className="absolute top-3.5 bottom-3.5 rounded-[20px] border-[1.5px] border-dashed transition-all" style={{ left: z.x, width: z.w, borderColor: z.bd, background: z.bg }} />
                      <div className="absolute top-[30px] whitespace-nowrap font-mono text-[15px] font-semibold transition-colors" style={{ left: z.lx, color: z.fc }}>{z.n} · {z.t}</div>
                    </div>
                  ))}
                  {links.map((l, i) => (
                    <div key={'l' + i}>
                      <div className="absolute h-0.5 bg-[repeating-linear-gradient(90deg,var(--line2)_0_6px,transparent_6px_12px)]" style={{ left: l.x, top: l.y, width: l.w }} />
                      <div className="absolute h-3 w-3 rounded-full bg-acc shadow-[0_0_14px_var(--acc)]" style={{ left: l.x, top: l.py, ['--d' as string]: l.w, animation: `ub-pkt ${l.dur} linear infinite`, animationDelay: l.dl, opacity: l.op }} />
                    </div>
                  ))}
                  {blocks.map((b, i) => (
                    <div key={'b' + i} className="absolute flex flex-col gap-1.5 shadow-[0_26px_34px_-20px_rgba(0,0,0,.45)] transition-all" style={{ left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: b.r, background: b.bg, border: `1.5px solid ${b.bd}`, transform: `translateZ(${b.z})`, padding: b.pad, justifyContent: b.jc, alignItems: b.ai }}>
                      {b.hasIc && <span className="block h-[34px] w-[34px] bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${b.ic})` }} />}
                      <span className="font-mono text-[12px]" style={{ color: b.kc }}>{b.k}</span>
                      <span className="font-[650] leading-[1.15] tracking-[-.01em]" style={{ fontSize: b.fs, color: b.tc, textAlign: b.ta as 'left' | 'center' }}>{b.t}</span>
                      {b.hasTags && (
                        <span className="mt-1 flex flex-wrap gap-[5px]">
                          {b.tags.map((g, gi) => (
                            <span key={gi} className="rounded-[5px] border border-line2 bg-card p-[3px_7px] font-mono text-[11px] text-mut">{g}</span>
                          ))}
                        </span>
                      )}
                    </div>
                  ))}
                  <div className="absolute grid h-16 w-16 place-items-center rounded-[16px] bg-[#0A0A0B] shadow-[0_0_0_1px_rgba(255,255,255,.12),0_20px_40px_-10px_var(--glow)] [animation:ub-pulse_2.4s_infinite]" style={{ left: 868, top: 310, transform: 'translateZ(70px)' }}>
                    <svg width="30" height="30" viewBox="0 0 14 14"><path d="M2 1.5v6a5 5 0 0 0 10 0v-6" fill="none" stroke="#CBF23D" strokeWidth="2.4" strokeLinecap="round" /></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-[1240px] items-start gap-[12px_40px] px-6 pb-[26px]" style={{ gridTemplateColumns: capCols }}>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[12px] text-ink">{aCur.n} / 06</span>
            <span className="text-[19px] font-bold tracking-[-.02em]">{aCur.t}</span>
          </div>
          <div className="max-w-[720px] text-[14.5px] leading-[1.55] text-mut">{aCur.d}</div>
        </div>
      </div>
    </section>
  );
}
