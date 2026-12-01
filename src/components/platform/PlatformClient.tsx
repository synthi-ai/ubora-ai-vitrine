'use client';

import { useRef } from 'react';
import { HOME, T, SUITE, LAYERS, ENGINES } from '@/data/ubora';
import { useTick, useViewportWidth, useReveal, useScrollProgress } from '@/lib/hooks';
import { href, type Lang } from '@/lib/site';

const ORDER = ['archive', 'ged', 'idp', 'kb', 'agents', 'llm', 'store'];
const WIN: Record<string, string> = {
  archive: 'archive · fonds TGI-Mfoundi', ged: 'ged · versions', idp: 'idp · cni_ngono.jpg', kb: 'kb · graphe d’entités', agents: 'agent · complétude', llm: 'ubora-llm · on-premise',
};

export default function PlatformClient({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const tick = useTick(1400);
  const w = useViewportWidth();
  useReveal();
  const archRef = useRef<HTMLElement>(null);
  const apRaw = useScrollProgress(archRef);
  const ap = Math.round(apRaw * 60) / 60;

  const t = T[lang];
  const h = HOME[lang];
  const SM = SUITE[lang];
  const wide = w >= 900;
  const big = w >= 860;

  const c = en
    ? { eyebrow: 'Platform', title: 'Seven modules. One document infrastructure.', lead: 'Intelligent archiving, document management, IDP, knowledge base, AI agents, a sovereign LLM and structured storage in the engines you choose. Deployed as a whole or module by module.', demo: 'Book a demo', seeArch: 'See the architecture', status: 'platform status', online: 'online', cta: 'Start with one module. Grow into the platform.', ctaL: 'Most institutions begin with archiving or IDP, then connect the knowledge base and agents.', stK: 'Structured storage · 3D flow', stT: 'From the page to your databases, in one flow.', stL: 'Each document is sealed in the archive, then its data is structured by Ubora-AI and written in parallel to every engine you connect.', srcs: 'Sources', core: 'Ubora-AI core', dests: 'Your engines' }
    : { eyebrow: 'Plateforme', title: 'Sept modules. Une seule infrastructure documentaire.', lead: "Archivage intelligent, GED, IDP, base de connaissances, agents IA, LLM souverain et stockage structuré dans les moteurs de votre choix. Déployé en bloc ou module par module.", demo: 'Demander une démo', seeArch: "Voir l'architecture", status: 'état de la plateforme', online: 'en ligne', cta: 'Commencez par un module. Grandissez avec la plateforme.', ctaL: "La plupart des institutions démarrent par l'archivage ou l'IDP, puis connectent la base de connaissances et les agents.", stK: 'Stockage structuré · flux 3D', stT: 'De la page à vos bases de données, en un seul flux.', stL: "Chaque document est scellé dans l'archive, puis ses données sont structurées par Ubora-AI et écrites en parallèle dans chaque moteur connecté.", srcs: 'Sources', core: 'Cœur Ubora-AI', dests: 'Vos moteurs' };

  const MET: Record<string, (n: number) => string> = {
    archive: (n) => (1284100 + n * 13).toLocaleString('fr-FR') + ' pages',
    ged: (n) => 'v' + (3 + (n % 4)) + ' · ' + (en ? 'signed' : 'signé'),
    idp: (n) => 'conf 0.9' + (4 + (n % 5)),
    kb: (n) => (41200 + n * 3).toLocaleString('fr-FR') + (en ? ' entities' : ' entités'),
    agents: (n) => (n % 8) + '/8 ' + (en ? 'checks' : 'contrôles'),
    llm: (n) => (210 + (n % 40)) + ' ms · on-prem',
    store: (n) => (12 + (n % 3)) + (en ? ' engines' : ' moteurs'),
  };
  const act = tick % 7;
  const heroMods = ORDER.map((k, i) => {
    const m = SM.find((z) => z.k === k)!;
    const on = i === act;
    return { i: '0' + (i + 1), n: m.n, href: '#' + k, metric: MET[k](tick), span: i === 6 ? '1 / -1' : 'auto', bg: on ? 'color-mix(in srgb,var(--acc) 12%,var(--card))' : 'var(--card)', dot: on ? 'var(--acc)' : '#30D158', mc: on ? 'var(--ink)' : 'var(--mut)' };
  });

  const subnav = ([['#archi', 'Architecture']] as [string, string][])
    .concat(ORDER.map((k) => ['#' + k, SM.find((z) => z.k === k)!.n] as [string, string]))
    .concat([['#ui', 'Interface']]);

  const layers = LAYERS[lang];
  const NL = layers.length;
  const aact = Math.min(NL - 1, Math.floor(ap * NL * 1.02));
  const archLayers = layers.map((l, i) => {
    const on = i === aact;
    return { n: '0' + (i + 1), t: l.t, d: l.d, tags: l.tags, on, op: on ? '1' : '.42', bar: on ? 'var(--ink)' : 'transparent', z: (i * (16 + ap * 62)).toFixed(0) + 'px', bg: on ? 'color-mix(in srgb,var(--acc) 22%,var(--card))' : 'var(--card)', bd: on ? 'var(--ink)' : 'var(--line2)', fc: on ? 'var(--ink)' : 'var(--mut)', sh: on ? '0 30px 60px -20px var(--glow)' : '0 18px 40px -18px rgba(0,0,0,.28)' };
  });

  // --- module demo data ---
  const AF = ['jugement_2021_0512.pdf', 'PV_audition_0412.pdf', 'assignation_SCI.tiff', 'titre_foncier_8841.jpg', 'registre_role_27.pdf', 'arret_CA_2023_03.pdf', 'convention_kamga.pdf'];
  const hx = (n: number) => ((n * 2654435761) >>> 0).toString(16).slice(0, 4) + '…' + ((n * 40503) >>> 0).toString(16).slice(0, 3);
  const arch = [0, 1, 2, 3, 4, 5].map((k) => { const j = tick + 6 - k; return { f: AF[j % AF.length], h: hx(j + 7), r: ['30 ans', '10 ans', '∞', '30 ans'][j % 4], s: en ? 'sealed' : 'scellé', an: k === 0 ? 'ub-in .45s ease both' : 'none' }; });
  const GV: [string, string, string][] = en
    ? [['v1', 'Draft · a.fotso', '02/03'], ['v2', 'Legal review · m.ekane', '05/03'], ['v3', 'Approved · credit committee', '09/03'], ['v4', 'E-signed · 2 signatories', '11/03']]
    : [['v1', 'Brouillon · a.fotso', '02/03'], ['v2', 'Revue juridique · m.ekane', '05/03'], ['v3', 'Validé · comité de crédit', '09/03'], ['v4', 'Signé électroniquement · 2 signataires', '11/03']];
  const gs = tick % 5;
  const ged = GV.map(([v, n, d], i) => ({ v, n, d, dot: i < gs ? 'var(--ink)' : 'var(--line2)' }));
  const rs = tick % 7;
  const idp = t.review.map(([k, v, cf], i) => { const low = parseFloat(String(cf).replace(',', '.')) < 0.9; const show = i < rs; return { k, v: show ? v : '—', c: show ? cf : '', bd: show && low ? 'rgba(255,159,10,.5)' : 'var(--line)', bg: show && low ? 'rgba(255,159,10,.08)' : 'var(--card)', fc: low ? '#C77700' : 'var(--ink)' }; });
  const KN: [number, number, string, string][] = [[80, 60, en ? 'person' : 'personne', 'M. Essomba J.'], [420, 55, en ? 'company' : 'société', 'Ets Nkotto'], [440, 230, en ? 'parcel' : 'parcelle', 'TF 48 213'], [250, 270, en ? 'ruling' : 'décision', 'TPI-DLA 2021'], [70, 230, en ? 'appeal' : 'appel', 'CA-LT 2023']];
  const kbNodes = KN.map(([x, y, k, tt], i) => ({ x, y, l: x / 5 + '%', tp: y / 3 + '%', k, t: tt, bd: i === tick % 5 ? 'var(--ink)' : 'var(--line2)' }));
  const CK = en
    ? ['Complaint registered', 'Hearing report', 'Defendant ID', 'Medical certificate', 'Lawyer appointment', 'Bail receipt', 'Expert report', 'Prosecutor opinion']
    : ['Plainte enregistrée', "PV d'audition", 'Pièce d’identité du mis en cause', 'Certificat médical', "Constitution d'avocat", 'Quittance de consignation', "Rapport d'expertise", 'Réquisitoire du parquet'];
  const cks = tick % 9;
  const checks = CK.map((tt, i) => { const done = i < cks, miss = i === 3 && done; return { t: tt, op: i <= cks ? '1' : '.35', ic: miss ? '!' : done ? '✓' : '', bg: miss ? 'rgba(255,159,10,.16)' : done ? 'color-mix(in srgb,var(--acc) 25%,var(--card))' : 'var(--bg2)', c: miss ? '#C77700' : 'var(--ink)' }; });
  const doneN = Math.max(0, Math.min(8, cks) - (cks > 3 ? 1 : 0));
  const ans = h.llmA || '';
  const llmTyped = ans.slice(0, Math.min(ans.length, 20 + (tick % 12) * 22));

  const mods = ORDER.filter((k) => k !== 'store').map((k, i) => {
    const m = SM.find((z) => z.k === k)!;
    return { ...m, i: '0' + (i + 1), win: WIN[k], sbg: i % 2 ? 'var(--bg2)' : 'var(--bg)', ord: wide && i % 2 ? 2 : 0, cols: en ? { a: 'file', b: 'retention', c: 'status' } : { a: 'fichier', b: 'conserv.', c: 'statut' } };
  });

  // store flow board
  const SR: [string, string][] = en
    ? [['scanner', 'Registry scanner'], ['mobile', 'Branch mobile'], ['email', 'factures@'], ['api', 'Core banking API']]
    : [['scanner', 'Scanner du greffe'], ['mobile', 'Mobile en agence'], ['e-mail', 'factures@'], ['api', 'API core banking']];
  const srcs = SR.map(([k, tt], i) => { const y = 60 + i * 110; return { k, t: tt, y: y + 'px', ly: y + 42 + 'px', py: y + 37 + 'px', dl: -i * 0.55 + 's', bd: i === tick % 4 ? 'var(--ink)' : 'var(--line2)' }; });
  const SL = en ? ['Archive · sealed', 'IDP + sovereign LLM', 'Structure · schema'] : ['Archive · scellée', 'IDP + LLM souverain', 'Structure · schéma'];
  const sa = tick % 3;
  const slabs = SL.map((tt, i) => ({ t: tt, z: i * 40 + 10 + 'px', bg: i === sa ? 'color-mix(in srgb,var(--acc) 20%,var(--panel))' : 'var(--panel)', bd: i === sa ? 'var(--ink)' : 'var(--line2)', fc: i === sa ? 'var(--ink)' : 'var(--mut)' }));
  const busY = [0, 1, 2].map((r) => ({ ly: 108 + r * 150 + 'px', py: 103 + r * 150 + 'px', dl: -r * 0.5 + 's' }));
  const DBS: [string, string][] = [['postgresql', 'PostgreSQL'], ['oracle', 'Oracle'], ['mysql', 'MySQL'], ['mariadb', 'MariaDB'], ['mongodb', 'MongoDB'], ['elasticsearch', 'Elastic'], ['opensearch', 'OpenSearch'], ['clickhouse', 'ClickHouse'], ['snowflake', 'Snowflake'], ['googlebigquery', 'BigQuery'], ['neo4j', 'Neo4j'], ['minio', 'MinIO']];
  const hot = tick % 12;
  const dbs = DBS.map(([slug, n], i) => ({ n, ic: slug === 'oracle' ? 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg' : 'https://cdn.simpleicons.org/' + slug, x: 770 + (i % 4) * 82 + 'px', y: 60 + Math.floor(i / 4) * 150 + 'px', z: i === hot ? '34px' : '14px', bd: i === hot ? 'var(--ink)' : 'rgba(10,10,11,.12)' }));
  const engines = ENGINES.map((g) => ({ t: (en ? g[1] : g[0]) as string, l: g[2] as string[] }));
  const flowScale = Math.min(1, (w - 24) / 1480);
  const flowH = Math.round(700 * flowScale) + 'px';
  const rowCols = wide ? 'minmax(0,1fr) minmax(0,1.1fr)' : 'minmax(0,1fr)';
  const heroCols = wide ? 'minmax(0,1fr) minmax(0,1fr)' : 'minmax(0,1fr)';
  const archCols = big ? 'minmax(0,.9fr) minmax(0,1.1fr)' : 'minmax(0,1fr)';

  return (
    <>
      {/* Hero */}
      <section className="relative bg-[radial-gradient(ellipse_75%_85%_at_50%_0%,transparent_0%,var(--bg)_85%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px] [background-position:center_top] pb-24 pt-20">
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-6" style={{ gridTemplateColumns: heroCols }}>
          <div>
            <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.eyebrow}</div>
            <h1 className="mt-4 text-[clamp(40px,5.4vw,68px)] font-bold leading-[1.02] tracking-[-.05em] [text-wrap:balance]">{c.title}</h1>
            <p className="mt-5 max-w-[520px] text-[17px] leading-[1.6] text-mut">{c.lead}</p>
            <div className="mt-[30px] flex flex-wrap gap-3">
              <a href={href(lang, 'contact')} className="rounded-[10px] bg-fg p-[12px_20px] text-[15px] font-semibold text-bg">{c.demo} →</a>
              <a href="#archi" className="rounded-[10px] border border-line2 bg-card p-[12px_20px] text-[15px] font-semibold">{c.seeArch}</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[18px] border border-line2 bg-panel shadow-[0_40px_90px_-36px_rgba(0,0,0,.3)]">
            <div className="flex h-[42px] items-center gap-2.5 border-b border-line bg-bg2 px-4 font-mono text-[11.5px] text-mut">
              <span className="h-[7px] w-[7px] rounded-full bg-[#30D158] [animation:ub-pulse_2s_infinite]" />
              ubora-ai · {c.status}
              <span className="ml-auto">7/7 {c.online}</span>
            </div>
            <div className="grid grid-cols-2 gap-px bg-line">
              {heroMods.map((m, i) => (
                <a key={i} href={m.href} className="flex flex-col gap-2 p-[16px_18px] transition-colors" style={{ gridColumn: m.span, background: m.bg }}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] text-mut">{m.i}</span>
                    <span className="h-[7px] w-[7px] rounded-full transition-colors" style={{ background: m.dot }} />
                  </div>
                  <div className="text-[14.5px] font-semibold">{m.n}</div>
                  <div className="font-mono text-[11px] transition-colors" style={{ color: m.mc }}>{m.metric}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky subnav */}
      <div className="sticky top-16 z-40 border-y border-line bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] [backdrop-filter:blur(14px)]">
        <div className="mx-auto flex h-[46px] max-w-[1240px] items-center gap-1 overflow-x-auto px-6 [scrollbar-width:none]">
          {subnav.map(([hh, tt], i) => (
            <a key={i} href={hh} className="flex-none rounded-[7px] p-[6px_11px] text-[13px] font-medium text-mut">{tt}</a>
          ))}
        </div>
      </div>

      {/* Architecture scroll */}
      <section ref={archRef} id="archi" data-scrub="arch" style={{ height: big ? '340vh' : 'auto' }}>
        <div className="overflow-hidden bg-[radial-gradient(var(--grid)_1px,transparent_1px)] bg-[length:22px_22px]" style={{ position: big ? 'sticky' : 'relative', top: 110, height: big ? 'calc(100vh - 110px)' : 'auto', padding: big ? 0 : '80px 0' }}>
          <div className="mx-auto grid h-full max-w-[1240px] items-center gap-10 px-6" style={{ gridTemplateColumns: archCols }}>
            <div>
              <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{h.archK}</div>
              <h2 className="mt-3 text-[clamp(32px,4vw,52px)] font-bold leading-[1.04] tracking-[-.045em] [text-wrap:balance]">{h.archT}</h2>
              <div className="mt-7 flex flex-col border-l border-line2">
                {archLayers.map((l, i) => (
                  <div key={i} className="relative py-2.5 pl-5 transition-opacity" style={{ opacity: l.op }}>
                    <span className="absolute -left-px bottom-0 top-0 w-0.5" style={{ background: l.bar }} />
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-mut">{l.n}</span>
                      <span className="text-[17px] font-semibold tracking-[-.02em]">{l.t}</span>
                    </div>
                    {l.on && <div className="ml-[30px] mt-1.5 max-w-[400px] text-[14px] leading-[1.5] text-mut">{l.d}</div>}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid h-[min(74vh,600px)] place-items-center" style={{ perspective: '1800px' }}>
              <div className="relative h-[250px] w-[min(380px,62vw)]" style={{ transformStyle: 'preserve-3d', transform: `rotateX(58deg) rotateZ(${(-42 + apRaw * 12).toFixed(2)}deg) translateZ(-120px)` }}>
                {archLayers.map((l, i) => (
                  <div key={i} className="absolute inset-0 rounded-[18px] bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[length:20px_20px] transition-all" style={{ transform: `translateZ(${l.z})`, background: l.bg, border: `1.5px solid ${l.bd}`, boxShadow: l.sh }}>
                    <div className="absolute left-4 top-3.5 font-mono text-[12px] font-semibold" style={{ color: l.fc }}>{l.n} · {l.t}</div>
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                      {l.tags.map((g, gi) => (
                        <span key={gi} className="rounded-[5px] border border-line2 bg-card p-[3px_7px] font-mono text-[10px] text-mut">{g}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Module sections */}
      {mods.map((m, i) => (
        <section key={i} id={m.k} className="border-t border-line py-[110px]" style={{ background: m.sbg }}>
          <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6" style={{ gridTemplateColumns: rowCols }}>
            <div style={{ order: m.ord }}>
              <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{m.i} · {m.n}</div>
              <h2 data-rv className="mt-3 text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.05] tracking-[-.045em] [text-wrap:balance]">{m.tag}</h2>
              <p data-rv className="mt-4 max-w-[500px] text-[16.5px] leading-[1.6] text-mut">{m.d}</p>
              <div data-rv className="mt-[26px] grid max-w-[500px] grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-line2 bg-line2">
                {m.pts.map((p, pi) => (
                  <div key={pi} className="flex items-center gap-[9px] bg-card p-[13px_14px] text-[13.5px] font-semibold">
                    <span className="h-1.5 w-1.5 flex-none rounded-[2px] bg-ink" />{p}
                  </div>
                ))}
              </div>
            </div>
            <div data-rv className="min-h-[340px] overflow-hidden rounded-[16px] border border-line2 bg-panel shadow-[0_30px_70px_-36px_rgba(0,0,0,.3)]">
              <div className="flex h-10 items-center gap-2 border-b border-line bg-bg2 px-3.5 font-mono text-[11px] text-mut">
                <span className="h-[7px] w-[7px] rounded-full bg-[#30D158]" />{m.win}
              </div>
              {m.k === 'archive' && (
                <div className="p-[8px_14px_14px] font-mono text-[11.5px]">
                  <div className="grid gap-2.5 border-b border-line py-[9px] text-mut [grid-template-columns:minmax(0,1.6fr)_minmax(0,1fr)_70px_70px]"><span>{m.cols.a}</span><span>sha256</span><span>{m.cols.b}</span><span>{m.cols.c}</span></div>
                  {arch.map((r, ri) => (
                    <div key={ri} className="grid gap-2.5 border-b border-line py-[11px] [grid-template-columns:minmax(0,1.6fr)_minmax(0,1fr)_70px_70px]" style={{ animation: r.an }}>
                      <span className="overflow-hidden text-ellipsis whitespace-nowrap">{r.f}</span><span className="text-mut">{r.h}</span><span>{r.r}</span><span className="text-ink">● {r.s}</span>
                    </div>
                  ))}
                </div>
              )}
              {m.k === 'ged' && (
                <div className="p-[20px_22px]">
                  <div className="text-[15px] font-semibold">convention_credit_kamga.pdf</div>
                  <div className="mt-[18px] flex flex-col">
                    {ged.map((v, vi) => (
                      <div key={vi} className="flex gap-3.5">
                        <div className="flex flex-col items-center">
                          <span className="mt-1 h-3 w-3 rounded-full border-2 border-card shadow-[0_0_0_1px_var(--line2)]" style={{ background: v.dot }} />
                          <span className="w-px flex-1 bg-line2" />
                        </div>
                        <div className="flex-1 pb-[18px]">
                          <div className="flex justify-between gap-2.5"><span className="font-mono text-[12px] font-semibold">{v.v}</span><span className="text-[11.5px] text-mut">{v.d}</span></div>
                          <div className="mt-[3px] text-[13px] text-mut">{v.n}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {m.k === 'idp' && (
                <div className="grid [grid-template-columns:minmax(0,.8fr)_minmax(0,1.2fr)]">
                  <div className="grid place-items-center border-r border-line bg-bg2 p-5">
                    <div className="w-full max-w-[200px] rounded-[10px] bg-[linear-gradient(135deg,#E9E4D4,#D8D2BE)] p-3 shadow-[0_14px_30px_rgba(0,0,0,.25)]" style={{ aspectRatio: '1.58' }}>
                      <div className="text-[7px] font-bold tracking-[.08em] text-[#2B2A26]">{t.mockDocTitle}</div>
                      <div className="mt-2 flex gap-2">
                        <div className="h-[50px] w-10 rounded-[4px] bg-[#B9B19A]" />
                        <div className="flex flex-1 flex-col gap-[5px]">
                          <div className="h-1 w-4/5 rounded-[2px] bg-[#9C9480]" /><div className="h-1 w-3/5 rounded-[2px] bg-[#9C9480]" /><div className="h-1 w-[70%] rounded-[2px] bg-[#9C9480]" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[5px] p-[12px_14px]">
                    {idp.map((r, ri) => (
                      <div key={ri} className="flex justify-between gap-2 rounded-lg border p-[8px_10px]" style={{ borderColor: r.bd, background: r.bg }}>
                        <span className="text-[11.5px] text-mut">{r.k}</span>
                        <span className="flex gap-2"><span className="text-[12px] font-semibold">{r.v}</span><span className="font-mono text-[10.5px]" style={{ color: r.fc }}>{r.c}</span></span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {m.k === 'kb' && (
                <div className="relative h-[300px] bg-[radial-gradient(var(--grid)_1px,transparent_1px)] bg-[length:16px_16px]">
                  <svg width="100%" height="100%" viewBox="0 0 500 300" preserveAspectRatio="none" className="absolute inset-0">
                    {kbNodes.map((n, ni) => (<line key={ni} x1="250" y1="150" x2={n.x} y2={n.y} stroke="var(--line2)" strokeWidth="1.2" strokeDasharray="4 4" />))}
                  </svg>
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[10px] bg-fg p-[10px_14px] text-[13px] font-bold text-bg [animation:ub-pulse_2.4s_infinite]">SCI Mbanga</div>
                  {kbNodes.map((n, ni) => (
                    <div key={ni} className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border bg-card p-[7px_10px] text-[11.5px] transition-colors" style={{ left: n.l, top: n.tp, borderColor: n.bd }}>
                      <span className="block font-mono text-[9.5px] text-mut">{n.k}</span>{n.t}
                    </div>
                  ))}
                </div>
              )}
              {m.k === 'agents' && (
                <div className="p-[16px_18px]">
                  <div className="flex justify-between text-[13px] font-semibold"><span>TGI-MFOUNDI/2026/04812</span><span className="font-mono text-ink">{doneN}/8</span></div>
                  <div className="my-[10px] mb-3 h-1 overflow-hidden rounded-[2px] bg-bg2"><div className="h-full bg-acc transition-[width] duration-500" style={{ width: (doneN / 8) * 100 + '%' }} /></div>
                  {checks.map((k, ki) => (
                    <div key={ki} className="flex items-center gap-2.5 border-b border-line py-2 text-[13px] transition-opacity" style={{ opacity: k.op }}>
                      <span className="grid h-[18px] w-[18px] place-items-center rounded-[5px] text-[11px] font-bold" style={{ background: k.bg, color: k.c }}>{k.ic}</span>{k.t}
                    </div>
                  ))}
                </div>
              )}
              {m.k === 'llm' && (
                <div className="flex flex-col gap-3 p-[18px]">
                  <div className="max-w-[84%] self-end rounded-[13px_13px_4px_13px] bg-fg p-[11px_14px] text-[13.5px] leading-[1.45] text-bg">{h.llmQ}</div>
                  <div className="max-w-[94%] rounded-[13px_13px_13px_4px] border border-line bg-bg2 p-3.5 text-[13.5px] leading-[1.55]">{llmTyped}<span className="ml-0.5 inline-block h-3.5 w-1.5 align-[-2px] bg-ink [animation:ub-blink_1s_step-end_infinite]" /></div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-md border border-line2 p-[3px_8px] font-mono text-[10.5px] text-ink">TPI-DLA · p.4</span>
                    <span className="rounded-md border border-line2 p-[3px_8px] font-mono text-[10.5px] text-ink">CA-LT · p.2</span>
                    <span className="rounded-md border border-line2 p-[3px_8px] font-mono text-[10.5px] text-mut">0 {en ? 'third party' : 'tiers'}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* Structured storage flow */}
      <section id="store" className="overflow-hidden border-t border-line bg-bg2 pb-[60px] pt-[110px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid items-end gap-[24px_64px] [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
            <div>
              <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">07 · {c.stK}</div>
              <h2 data-rv className="mt-3 text-[clamp(30px,3.8vw,50px)] font-bold leading-[1.05] tracking-[-.045em] [text-wrap:balance]">{c.stT}</h2>
            </div>
            <p data-rv className="m-0 max-w-[520px] text-[16.5px] leading-[1.6] text-mut">{c.stL}</p>
          </div>
        </div>
        <div className="mt-5 grid place-items-center" style={{ height: flowH }}>
          <div style={{ transform: `scale(${flowScale.toFixed(3)})`, transformOrigin: '50% 50%' }}>
            <div style={{ perspective: '2200px' }}>
              <div className="relative rounded-[28px] border border-line2 bg-card bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[length:40px_40px] shadow-[0_80px_120px_-60px_rgba(0,0,0,.35)]" style={{ width: 1100, height: 520, transformStyle: 'preserve-3d', transform: 'rotateX(52deg) rotateZ(-30deg)' }}>
                <div className="absolute left-[30px] top-3.5 font-mono text-[13px] text-mut" style={{ transform: 'translateZ(2px)' }}>{c.srcs}</div>
                <div className="absolute left-[400px] top-3.5 font-mono text-[13px] text-mut">{c.core}</div>
                <div className="absolute left-[770px] top-3.5 font-mono text-[13px] text-mut">{c.dests}</div>
                {srcs.map((s, i) => (
                  <div key={'s' + i}>
                    <div className="absolute left-[30px] h-[84px] w-[190px] rounded-[14px] border-[1.5px] bg-panel p-[14px_16px] shadow-[0_24px_30px_-18px_rgba(0,0,0,.4)] transition-colors" style={{ top: s.y, borderColor: s.bd, transform: 'translateZ(18px)' }}>
                      <div className="font-mono text-[11px] text-mut">{s.k}</div>
                      <div className="mt-1 text-[15px] font-semibold">{s.t}</div>
                    </div>
                    <div className="absolute left-[220px] h-0.5 w-[170px] bg-[repeating-linear-gradient(90deg,var(--line2)_0_6px,transparent_6px_12px)]" style={{ top: s.ly }} />
                    <div className="absolute left-[220px] h-2.5 w-2.5 rounded-full bg-acc shadow-[0_0_12px_var(--acc)]" style={{ top: s.py, ['--d' as string]: '160px', animation: 'ub-pkt 2.2s linear infinite', animationDelay: s.dl }} />
                  </div>
                ))}
                {slabs.map((b, i) => (
                  <div key={'sl' + i} className="absolute flex h-[300px] w-[260px] items-end rounded-[20px] border-[1.5px] p-[18px] shadow-[0_30px_50px_-24px_rgba(0,0,0,.45)]" style={{ left: 390, top: 110, background: b.bg, borderColor: b.bd, transform: `translateZ(${b.z})` }}>
                    <span className="font-mono text-[13px] font-semibold" style={{ color: b.fc }}>{b.t}</span>
                  </div>
                ))}
                <div className="absolute grid h-[300px] w-[260px] place-items-center" style={{ left: 390, top: 110, transform: 'translateZ(130px)' }}>
                  <span className="grid h-16 w-16 place-items-center rounded-[16px] bg-[#0A0A0B] shadow-[0_0_0_1px_rgba(255,255,255,.12),0_20px_40px_-10px_var(--glow)] [animation:ub-pulse_2.4s_infinite]">
                    <svg width="30" height="30" viewBox="0 0 14 14"><path d="M2 1.5v6a5 5 0 0 0 10 0v-6" fill="none" stroke="#CBF23D" strokeWidth="2.4" strokeLinecap="round" /></svg>
                  </span>
                </div>
                {busY.map((y, i) => (
                  <div key={'by' + i}>
                    <div className="absolute left-[650px] h-0.5 w-[110px] bg-[repeating-linear-gradient(90deg,var(--line2)_0_6px,transparent_6px_12px)]" style={{ top: y.ly }} />
                    <div className="absolute left-[650px] h-2.5 w-2.5 rounded-full bg-acc shadow-[0_0_12px_var(--acc)]" style={{ top: y.py, ['--d' as string]: '100px', animation: 'ub-pkt 1.6s linear infinite', animationDelay: y.dl }} />
                  </div>
                ))}
                {dbs.map((d, i) => (
                  <div key={'db' + i} className="absolute flex h-24 w-[72px] flex-col items-center justify-center gap-2 rounded-[14px] border-[1.5px] bg-white shadow-[0_22px_26px_-16px_rgba(0,0,0,.45)] transition-all" style={{ left: d.x, top: d.y, borderColor: d.bd, transform: `translateZ(${d.z})` }}>
                    <span className="block h-[30px] w-[30px] bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${d.ic})` }} />
                    <span className="px-1 text-center text-[9.5px] font-semibold leading-[1.1] text-[#0A0A0B]">{d.n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1240px] px-6">
          <div data-rv className="grid gap-px overflow-hidden rounded-[14px] border border-line2 bg-line2 [grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))]">
            {engines.map((g, i) => (
              <div key={i} className="bg-card p-[18px]">
                <div className="font-mono text-[11px] uppercase tracking-[.06em] text-mut">{g.t}</div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {g.l.map((e, ei) => (<span key={ei} className="rounded-[7px] border border-line bg-bg2 p-[5px_9px] text-[12.5px] font-semibold">{e}</span>))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-line bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,transparent,var(--bg)_80%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px] [background-position:center] p-[130px_24px] text-center">
        <div className="relative">
          <h2 data-rv className="mx-auto max-w-[860px] text-[clamp(34px,4.8vw,60px)] font-bold leading-[1.02] tracking-[-.05em] [text-wrap:balance]">{c.cta}</h2>
          <p data-rv className="mx-auto mt-[18px] max-w-[540px] text-[16.5px] leading-[1.55] text-mut">{c.ctaL}</p>
          <div className="mt-[30px] flex flex-wrap justify-center gap-3">
            <a href={href(lang, 'contact')} className="rounded-[10px] bg-fg p-[12px_20px] text-[15px] font-semibold text-bg">{c.demo} →</a>
            <a href={href(lang, 'dev')} className="rounded-[10px] border border-line2 bg-card p-[12px_20px] text-[15px] font-semibold">API</a>
          </div>
        </div>
      </section>
    </>
  );
}
