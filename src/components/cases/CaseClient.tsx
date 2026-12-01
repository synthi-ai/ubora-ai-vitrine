'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { CASES, T, CAPS, IMG, SUITE } from '@/data/ubora';
import { useViewportWidth } from '@/lib/hooks';
import { href, img, type Lang } from '@/lib/site';

const LG: [string, string][] = [
  ['postgres', 'postgresql'], ['mongo', 'mongodb'], ['elastic', 'elasticsearch'], ['opensearch', 'opensearch'], ['mysql', 'mysql'], ['maria', 'mariadb'], ['neo4j', 'neo4j'], ['minio', 'minio'], ['s3', 'amazons3'], ['snowflake', 'snowflake'], ['clickhouse', 'clickhouse'], ['bigquery', 'googlebigquery'], ['kafka', 'apachekafka'], ['redis', 'redis'],
];
const DBI = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22"><ellipse cx="11" cy="5" rx="8" ry="3" fill="none" stroke="#0A0A0B" stroke-width="1.7"/><path d="M3 5v12c0 1.7 3.6 3 8 3s8-1.3 8-3V5M3 11c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="#0A0A0B" stroke-width="1.7"/></svg>');
const icon = (nm: string): string => {
  const lo = nm.toLowerCase();
  if (lo.includes('oracle')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg';
  if (lo.includes('sql server')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg';
  const m = LG.find((z) => lo.includes(z[0]));
  return m ? 'https://cdn.simpleicons.org/' + m[1] : DBI;
};
const ENG = ['PostgreSQL', 'Oracle', 'Elasticsearch', 'MongoDB', 'Snowflake', 'ClickHouse', 'Neo4j', 'MinIO'];

export default function CaseClient({ lang, caseIndex }: { lang: Lang; caseIndex: 0 | 1 }) {
  const en = lang === 'en';
  const J = caseIndex === 0;
  const IKEY = J ? 'justice' : 'finance';
  const w = useViewportWidth(1200);
  const [cur, setCur] = useState(0);
  const [typed, setTyped] = useState(0);
  const stepsRef = useRef<HTMLDivElement>(null);

  const cs = CASES[lang][caseIndex];
  const t = T[lang];
  const caps = CAPS[lang];
  const imgs = (IMG[IKEY] as string[]).map((id) => img(id, 1600));

  useEffect(() => {
    const id = setInterval(() => setTyped((p) => (p > 40 ? 0 : p + 1)), 120);
    return () => clearInterval(id);
  }, []);

  // nearest [data-step] to viewport middle, mirroring UboraKit.nearest
  useEffect(() => {
    const onScroll = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-step]'));
      const mid = window.innerHeight / 2;
      let best = 0, bd = 1e9;
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bd) { bd = d; best = i; }
      });
      setCur((c) => (c === best ? c : best));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  const c = en
    ? { modTitle: 'Seven Ubora-AI modules, working together on every file.', flowK: 'Structured storage · 3D flow', seeJ: 'See the journey', journey: 'The journey', journeyTitle: J ? 'Eight steps. One case file that builds itself.' : 'Eight steps. One client file that stays complete.', docsIn: 'Documents at this step', extracted: 'Extracted by Ubora-AI', written: 'Written to', dbsLead: J ? 'Every value Ubora extracts lands in the register it belongs to, with a link back to the source page.' : 'Every value lands in the system it belongs to: core banking, credit, compliance and archive, with a link back to the source page.', ctaTitle: J ? 'Give every court a case file that is always complete.' : 'Give every analyst a file that is already checked.', demo: 'Book a demo', other: J ? 'See the banking journey' : 'See the justice journey' }
    : { modTitle: 'Les sept modules Ubora-AI, réunis sur chaque dossier.', flowK: 'Stockage structuré · flux 3D', seeJ: 'Voir le parcours', journey: 'Le parcours', journeyTitle: J ? 'Huit étapes. Un dossier qui se constitue tout seul.' : 'Huit étapes. Un dossier client toujours complet.', docsIn: 'Documents à cette étape', extracted: 'Extrait par Ubora-AI', written: 'Enregistré dans', dbsLead: J ? 'Chaque valeur extraite rejoint le registre auquel elle appartient, avec un lien vers la page source.' : 'Chaque valeur rejoint le système auquel elle appartient : core banking, crédit, conformité et archive, avec un lien vers la page source.', ctaTitle: J ? 'Offrez à chaque juridiction un dossier toujours complet.' : 'Offrez à chaque analyste un dossier déjà vérifié.', demo: 'Demander une démo', other: J ? 'Voir le parcours bancaire' : 'Voir le parcours justice' };

  const n = cs.steps.length;
  const wide = w >= 900;
  const mapOut = (o: readonly (readonly [string, string])[]) => (o || []).map(([k, v]) => ({ k, v }));
  const steps = cs.steps.map((s, i) => ({
    n: String(i + 1).padStart(2, '0'), t: s.t, d: s.d, docs: s.docs,
    caps: (s.c || []).map((x: number) => caps[x]).filter(Boolean),
    out: mapOut(s.out as [string, string][]), db: s.db, op: wide ? (i === cur ? '1' : '.32') : '1',
    hasImg: (i === 1 || i === 4) && !!imgs[i === 1 ? 1 : 2], img: imgs[i === 1 ? 1 : 2],
  }));
  const st = steps[Math.min(cur, n - 1)];
  const rail = steps.map((s, i) => ({ n: s.n, t: s.t, bg: i === cur ? 'var(--fg)' : 'var(--soft)', fc: i === cur ? 'var(--bg)' : 'var(--mut)' }));
  const total = String(n).padStart(2, '0');
  const progress = (((cur + 1) / n) * 100).toFixed(1) + '%';

  const q = cs.query || '';
  const ft = Math.floor(typed / 8);
  const typedQ = q.slice(0, Math.min(q.length, typed));

  const fSrc = cs.steps.slice(0, 4).map((s2, i) => { const y = 60 + i * 110; return { k: '0' + (i + 1) + ' · ' + s2.t, t: (s2.docs || [])[0] || s2.t, y: y + 'px', ly: y + 42 + 'px', py: y + 37 + 'px', dl: -i * 0.55 + 's', bd: i === ft % 4 ? 'var(--ink)' : 'var(--line2)' }; });
  const fSlabs = (en ? ['Archive · sealed', 'IDP + sovereign LLM', 'Structure · schema'] : ['Archive · scellée', 'IDP + LLM souverain', 'Structure · schéma']).map((tt, i) => { const on = i === ft % 3; return { t: tt, z: i * 40 + 10 + 'px', bg: on ? 'color-mix(in srgb,var(--acc) 20%,var(--panel))' : 'var(--panel)', bd: on ? 'var(--ink)' : 'var(--line2)', fc: on ? 'var(--ink)' : 'var(--mut)' }; });
  const fBus = [0, 1, 2].map((r) => ({ ly: 108 + r * 150 + 'px', py: 103 + r * 150 + 'px', dl: -r * 0.5 + 's' }));
  const DL = (cs.dbs || []).slice(0, 8);
  const hot = ft % Math.max(1, DL.length);
  const fDb = DL.map((nm, i) => ({ n: ENG[i % ENG.length] + ' · ' + nm, ic: icon(ENG[i % ENG.length]), x: 770 + (i % 2) * 162 + 'px', y: 30 + Math.floor(i / 2) * 122 + 'px', z: i === hot ? '34px' : '14px', bd: i === hot ? 'var(--ink)' : 'rgba(10,10,11,.12)' }));
  const fsc = Math.min(1, (w - 24) / 1480);
  const flowH = Math.round(700 * fsc) + 'px';

  const suite = SUITE[lang].map((m, i) => { const dk = m.k === 'llm'; return { ...m, i: '0' + (i + 1), href: href(lang, 'platform', m.k), bg: dk ? 'color-mix(in srgb,var(--acc) 10%,var(--bg))' : 'var(--soft)', fg: 'var(--fg)', acc: dk ? 'var(--ink)' : 'var(--fg)' }; });

  const heroImg = imgs[0];
  const band = imgs.slice(-2);
  const cols = wide ? 'minmax(0,1.05fr) minmax(0,.95fr)' : 'minmax(0,1fr)';
  const otherHref = J ? href(lang, 'finance') : href(lang, 'justice');

  return (
    <>
      {/* Hero */}
      <section className="relative h-[150vh] bg-black text-[#F5F5F7]">
        <div className="sticky top-16 flex h-[calc(100vh-64px)] items-end overflow-hidden">
          <Image src={heroImg} alt="" fill unoptimized priority className="absolute inset-0 h-full w-full object-cover opacity-60" sizes="100vw" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.15)_40%,rgba(0,0,0,.92))]" />
          <div className="relative mx-auto w-full max-w-[1240px] px-6 pb-[9vh]">
            <div className="font-mono text-[12px] uppercase tracking-[.08em] text-[#CBF23D]">{cs.eyebrow}</div>
            <h1 className="mt-2.5 max-w-[980px] text-[clamp(38px,5.6vw,72px)] font-bold leading-[1.03] tracking-[-.045em] [text-wrap:balance]">{cs.title}</h1>
            <p className="mt-[22px] max-w-[680px] text-[clamp(17px,1.7vw,21px)] leading-[1.5] text-[#D4D4D8] [text-wrap:pretty]">{cs.lead}</p>
            <div className="mt-[30px] flex flex-wrap gap-3">
              <a href={href(lang, 'contact')} className="rounded-[10px] bg-[#F4F4F5] p-[12px_20px] text-[15px] font-semibold text-[#0A0A0B]">{c.demo} →</a>
              <a href="#parcours" className="rounded-[10px] border border-[rgba(255,255,255,.25)] bg-[rgba(255,255,255,.06)] p-[12px_20px] text-[15px] font-semibold text-[#F4F4F5]">{c.seeJ}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Journey rail */}
      <section id="parcours" className="bg-bg pb-10 pt-[110px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div data-rv className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.journey}</div>
          <h2 data-rv className="mt-2 max-w-[820px] text-[clamp(32px,4vw,52px)] font-bold leading-[1.05] tracking-[-.045em] [text-wrap:balance]">{c.journeyTitle}</h2>
          <div className="sticky top-[76px] z-30 mt-9 flex flex-wrap gap-1.5 rounded-[12px] border border-line bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] p-2 [backdrop-filter:blur(14px)]">
            {rail.map((r, i) => (
              <span key={i} className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-line p-[7px_12px] text-[13px] font-semibold transition-all" style={{ background: r.bg, color: r.fc }}>
                <span className="font-mono text-[11px] opacity-60">{r.n}</span>{r.t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-bg pb-[120px]">
        <div ref={stepsRef} className="mx-auto grid max-w-[1240px] gap-14 px-6" style={{ gridTemplateColumns: cols }}>
          <div className="flex flex-col">
            {steps.map((s, i) => (
              <div key={i} data-step className="flex min-h-[78vh] flex-col justify-center border-t border-line py-12 transition-opacity" style={{ opacity: s.op }}>
                <div className="font-mono text-[13px] text-mut">{s.n} / {total}</div>
                <div className="mt-2.5 text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.06] tracking-[-.04em]">{s.t}</div>
                <p className="mt-4 text-[18px] leading-[1.55] text-mut [text-wrap:pretty]">{s.d}</p>
                <div className="mt-[22px] text-[12px] font-semibold uppercase tracking-[.08em] text-mut">{c.docsIn}</div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {s.docs.map((d, di) => (<span key={di} className="rounded-[9px] bg-soft p-[6px_12px] text-[14px]">{d}</span>))}
                </div>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {s.caps.map((k, ki) => (<span key={ki} className="rounded-[10px] bg-fg p-[5px_11px] text-[12.5px] font-semibold text-bg">{k}</span>))}
                </div>
                {!wide && (
                  <div className="mt-[22px] rounded-[18px] bg-panel p-[18px] font-mono text-[12.5px] leading-[1.8] text-fg">
                    {s.out.map((o, oi) => (<div key={oi} className="flex justify-between gap-3"><span className="text-mut">{o.k}</span><span className="text-right">{o.v}</span></div>))}
                    <div className="mt-2 text-ink">→ {s.db}</div>
                  </div>
                )}
                {s.hasImg && (
                  <div className="mt-[34px] overflow-hidden rounded-[16px] bg-[#222]" style={{ aspectRatio: '16/10' }}>
                    <Image src={s.img} alt="" width={720} height={450} unoptimized className="h-full w-full object-cover" />
                  </div>
                )}
              </div>
            ))}
          </div>
          {wide && (
            <div className="relative">
              <div className="sticky top-[150px] overflow-hidden rounded-[18px] border border-line2 bg-panel text-fg shadow-[0_30px_80px_rgba(0,0,0,.25)]">
                <div className="flex items-center justify-between border-b border-line p-[16px_20px]">
                  <span className="flex items-center gap-2 text-[13px] font-semibold">
                    <span className="grid h-[18px] w-[18px] place-items-center rounded-[5px] bg-[#CBF23D] text-[10px] font-extrabold text-[#0A0A0B]">U</span>{st.t}
                  </span>
                  <span className="font-mono text-[11px] text-mut">{st.n} / {total}</span>
                </div>
                <div className="p-5">
                  <div className="text-[11px] uppercase tracking-[.08em] text-mut">{c.extracted}</div>
                  <div className="mt-3 flex flex-col gap-1.5">
                    {st.out.map((o, oi) => (
                      <div key={oi} className="flex justify-between gap-3.5 rounded-[11px] bg-panel2 p-[11px_13px] font-mono text-[12.5px]"><span className="text-mut">{o.k}</span><span className="text-right">{o.v}</span></div>
                    ))}
                  </div>
                  <div className="mt-[18px] flex items-center gap-3 rounded-[14px] border border-[rgba(203,242,61,.3)] bg-[rgba(203,242,61,.1)] p-3.5">
                    <svg width="22" height="22" viewBox="0 0 22 22"><ellipse cx="11" cy="5" rx="8" ry="3" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M3 5v12c0 1.7 3.6 3 8 3s8-1.3 8-3V5M3 11c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                    <div><div className="text-[11px] text-mut">{c.written}</div><div className="text-[14px] font-semibold text-ink">{st.db}</div></div>
                  </div>
                </div>
                <div className="h-[3px] bg-panel2"><div className="h-full bg-[#CBF23D] transition-[width] duration-500" style={{ width: progress }} /></div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Photo band */}
      <section className="grid gap-0.5 bg-black [grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr))]">
        {band.map((b, i) => (
          <div key={i} className="overflow-hidden bg-[#111]" style={{ aspectRatio: '4/3' }}>
            <Image data-rv src={b} alt="" width={640} height={480} unoptimized className="h-full w-full object-cover" />
          </div>
        ))}
      </section>

      {/* Modules */}
      <section className="border-t border-line bg-bg py-[120px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <h2 data-rv className="m-0 max-w-[820px] text-[clamp(32px,4vw,52px)] font-bold leading-[1.05] tracking-[-.045em] [text-wrap:balance]">{c.modTitle}</h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[18px] border border-line2 bg-line2 [grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))]">
            {suite.map((m, i) => (
              <a key={i} href={m.href} data-rv className="flex min-h-[200px] flex-col justify-between gap-5 p-[26px_24px]" style={{ background: m.bg, color: m.fg }}>
                <span className="font-mono text-[12px] opacity-55">{m.i}</span>
                <div>
                  <div className="text-[19px] font-bold tracking-[-.02em]" style={{ color: m.acc }}>{m.n}</div>
                  <div className="mt-1.5 text-[14px] leading-[1.45] opacity-70">{m.tag}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Flow */}
      <section id="flux" className="overflow-hidden border-t border-line bg-bg2 pb-10 pt-[120px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="mb-3 font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.flowK}</div>
          <h2 data-rv className="m-0 max-w-[760px] text-[clamp(32px,4vw,52px)] font-bold leading-[1.05] tracking-[-.045em]">{t.dbsTitle}</h2>
          <p data-rv className="mt-[18px] max-w-[620px] text-[16.5px] leading-[1.55] text-mut">{c.dbsLead}</p>
        </div>
        <div className="grid place-items-center" style={{ height: flowH }}>
          <div style={{ transform: `scale(${fsc.toFixed(3)})` }}>
            <div style={{ perspective: '2200px' }}>
              <div className="relative rounded-[28px] border border-line2 bg-card bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[length:40px_40px] shadow-[0_80px_120px_-60px_rgba(0,0,0,.35)]" style={{ width: 1100, height: 520, transformStyle: 'preserve-3d', transform: 'rotateX(52deg) rotateZ(-30deg)' }}>
                {fSrc.map((s, i) => (
                  <div key={'s' + i}>
                    <div className="absolute left-[30px] h-[84px] w-[200px] rounded-[14px] border-[1.5px] bg-panel p-[14px_16px] shadow-[0_24px_30px_-18px_rgba(0,0,0,.4)] transition-colors" style={{ top: s.y, borderColor: s.bd, transform: 'translateZ(18px)' }}>
                      <div className="overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[11px] text-mut">{s.k}</div>
                      <div className="mt-1 overflow-hidden text-ellipsis whitespace-nowrap text-[14px] font-semibold">{s.t}</div>
                    </div>
                    <div className="absolute left-[230px] h-0.5 w-40 bg-[repeating-linear-gradient(90deg,var(--line2)_0_6px,transparent_6px_12px)]" style={{ top: s.ly }} />
                    <div className="absolute left-[230px] h-2.5 w-2.5 rounded-full bg-acc shadow-[0_0_12px_var(--acc)]" style={{ top: s.py, ['--d' as string]: '150px', animation: 'ub-pkt 2.2s linear infinite', animationDelay: s.dl }} />
                  </div>
                ))}
                {fSlabs.map((b, i) => (
                  <div key={'sl' + i} className="absolute flex h-[300px] w-[260px] items-end rounded-[20px] border-[1.5px] p-[18px] shadow-[0_30px_50px_-24px_rgba(0,0,0,.45)] transition-all" style={{ left: 390, top: 110, background: b.bg, borderColor: b.bd, transform: `translateZ(${b.z})` }}>
                    <span className="font-mono text-[13px] font-semibold" style={{ color: b.fc }}>{b.t}</span>
                  </div>
                ))}
                <div className="absolute grid h-[300px] w-[260px] place-items-center" style={{ left: 390, top: 110, transform: 'translateZ(130px)' }}>
                  <span className="grid h-16 w-16 place-items-center rounded-[16px] bg-[#0A0A0B] shadow-[0_0_0_1px_rgba(255,255,255,.12),0_20px_40px_-10px_var(--glow)] [animation:ub-pulse_2.4s_infinite]">
                    <svg width="30" height="30" viewBox="0 0 14 14"><path d="M2 1.5v6a5 5 0 0 0 10 0v-6" fill="none" stroke="#CBF23D" strokeWidth="2.4" strokeLinecap="round" /></svg>
                  </span>
                </div>
                {fBus.map((y, i) => (
                  <div key={'by' + i}>
                    <div className="absolute left-[650px] h-0.5 w-[110px] bg-[repeating-linear-gradient(90deg,var(--line2)_0_6px,transparent_6px_12px)]" style={{ top: y.ly }} />
                    <div className="absolute left-[650px] h-2.5 w-2.5 rounded-full bg-acc shadow-[0_0_12px_var(--acc)]" style={{ top: y.py, ['--d' as string]: '100px', animation: 'ub-pkt 1.6s linear infinite', animationDelay: y.dl }} />
                  </div>
                ))}
                {fDb.map((d, i) => (
                  <div key={'db' + i} className="absolute flex h-[92px] w-[150px] flex-col gap-2 rounded-[14px] border-[1.5px] bg-white p-3 shadow-[0_22px_26px_-16px_rgba(0,0,0,.45)] transition-all" style={{ left: d.x, top: d.y, borderColor: d.bd, transform: `translateZ(${d.z})` }}>
                    <span className="block h-7 w-7 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${d.ic})` }} />
                    <span className="overflow-hidden text-[11px] font-semibold leading-[1.2] text-[#0A0A0B]">{d.n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="border-t border-line bg-bg py-[120px]">
        <div className="mx-auto max-w-[880px] px-6">
          <h2 data-rv className="m-0 text-center text-[clamp(32px,4vw,52px)] font-bold leading-[1.05] tracking-[-.045em]">{t.searchTitle}</h2>
          <p data-rv className="mx-auto mt-[18px] max-w-[620px] text-center text-[16.5px] leading-[1.55] text-mut">{cs.searchLead}</p>
          <div data-rv className="mt-12 rounded-[18px] border border-line2 bg-card p-[18px] shadow-[0_30px_80px_rgba(0,0,0,.08)]">
            <div className="flex items-center gap-3 rounded-[16px] bg-card p-[14px_18px]">
              <svg width="18" height="18" viewBox="0 0 18 18"><circle cx="7.5" cy="7.5" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M12 12l5 5" stroke="currentColor" strokeWidth="1.6" /></svg>
              <span className="text-[19px] font-medium">{typedQ}<span className="ml-0.5 inline-block h-5 w-0.5 align-[-3px] bg-fg [animation:ub-blink_1s_step-end_infinite]" /></span>
              <span className="ml-auto text-[13px] text-mut">{cs.hits}</span>
            </div>
            <div className="mt-3 flex flex-col gap-px overflow-hidden rounded-[12px] border border-line2 bg-line2">
              {cs.results.map((r, i) => (
                <div key={i} className="grid gap-[4px_16px] bg-card p-[16px_18px] [grid-template-columns:minmax(0,1fr)_auto]">
                  <div className="text-[12px] font-semibold text-mut">{r.k}</div>
                  <div className="font-mono text-[12px] text-mut">{r.d}</div>
                  <div className="col-span-full text-[16px] font-semibold">{r.t}</div>
                  <div className="col-span-full text-[14px] text-mut">{r.s}</div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3.5 text-center text-[12px] text-mut">{t.sampleData}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line bg-bg2 p-[130px_22px] text-center text-fg">
        <h2 data-rv className="mx-auto max-w-[900px] text-[clamp(34px,4.6vw,60px)] font-bold leading-[1.02] tracking-[-.05em] [text-wrap:balance]">{c.ctaTitle}</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <a href={href(lang, 'contact')} className="rounded-[10px] bg-fg p-[13px_26px] text-[17px] font-semibold text-bg">{c.demo}</a>
          <a href={otherHref} className="p-[13px_8px] text-[17px] text-ink">{c.other} ›</a>
        </div>
      </section>
    </>
  );
}
