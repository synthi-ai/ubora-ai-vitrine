'use client';

import { useState } from 'react';
import { T, CODE } from '@/data/ubora';
import { useTick, useViewportWidth, useReveal } from '@/lib/hooks';
import { href, type Lang } from '@/lib/site';

export default function DevClient({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const t = T[lang];
  const tk = useTick(1300);
  const w = useViewportWidth();
  useReveal();
  const [code, setCode] = useState<'curl' | 'python' | 'node'>('python');

  const c = en
    ? { request: 'Request', response: 'Response · 1.8 s', featTitle: 'Built to integrate in an afternoon.', hookTitle: 'Webhooks and SDKs.', hookLead: 'Get notified the moment a document is processed or sent to review. Official SDKs for Python and Node.', cta: 'Start in the sandbox today.', key: 'Get an API key', secu: 'Security', refK: 'API reference', refT: 'Every module, one endpoint away.' }
    : { request: 'Requête', response: 'Réponse · 1,8 s', featTitle: "Conçu pour s'intégrer en un après-midi.", hookTitle: 'Webhooks et SDK.', hookLead: "Soyez notifié dès qu'un document est traité ou envoyé en revue. SDK officiels pour Python et Node.", cta: "Commencez dans le bac à sable dès aujourd'hui.", key: 'Obtenir une clé API', secu: 'Sécurité', refK: 'Référence API', refT: 'Chaque module, à un appel près.' };

  const langs = (['curl', 'python', 'node'] as const).map((k) => ({ t: k, on: () => setCode(k), bg: code === k ? '#CBF23D' : 'transparent', fc: code === k ? '#0A0A0B' : '#A1A1A6' }));

  const json = '{\n  "type": "cni_cameroun",\n  "confidence": 0.97,\n  "fields": {\n    "nom":            { "value": "NGONO", "conf": 0.99 },\n    "prenoms":        { "value": "Marie-Claire", "conf": 0.99 },\n    "date_naissance": { "value": "1991-03-14", "conf": 0.98 },\n    "numero_piece":   { "value": "B-7741-ZQ", "conf": 0.71,\n                        "review": true },\n    "expiration":     { "value": "2031-08-22", "conf": 0.97 }\n  }\n}';
  const jsonTyped = json.slice(0, Math.min(json.length, 40 + (tk % 30) * 28));

  const EP: [string, string, string, string][] = [
    ['POST', '/v1/documents', en ? 'Upload and process a document' : 'Envoyer et traiter un document', 'IDP'],
    ['GET', '/v1/documents/{id}', en ? 'Structured result and confidences' : 'Résultat structuré et confiances', 'IDP'],
    ['POST', '/v1/archive/{id}/seal', en ? 'Seal in the archive with sha256' : 'Sceller dans l’archive (sha256)', 'Archive'],
    ['GET', '/v1/ged/files/{id}/versions', en ? 'Version history and signatures' : 'Historique des versions et signatures', 'GED'],
    ['POST', '/v1/kb/search', en ? 'Semantic and full-text search' : 'Recherche sémantique et plein texte', 'KB'],
    ['POST', '/v1/llm/ask', en ? 'Question answered with cited sources' : 'Question avec sources citées', 'LLM'],
    ['POST', '/v1/agents/{agent}/run', en ? 'Run a completeness or compliance agent' : 'Lancer un agent de complétude ou de conformité', 'Agents'],
    ['PUT', '/v1/connectors/{db}', en ? 'Map fields to a database engine' : 'Mapper les champs vers un moteur de base', 'Store'],
  ];
  const MC: Record<string, [string, string]> = { GET: ['rgba(10,132,255,.14)', '#0A84FF'], POST: ['rgba(48,209,88,.16)', '#1E9E48'], PUT: ['rgba(255,159,10,.16)', '#C77700'] };
  const eps = EP.map(([m, p, d, mod]) => ({ m, p, d, mod, mb: MC[m][0], mc: MC[m][1] }));

  const HK: [string, string, string][] = [
    ['document.captured', '#64D2FF', 'doc_8f2c41 · cni_ngono.jpg'],
    ['idp.extracted', '#CBF23D', '9 fields · conf 0.97'],
    ['document.review_required', '#FF9F0A', 'numero_piece · 0.82'],
    ['review.confirmed', '#30D158', 'by a.fotso'],
    ['archive.sealed', '#BF5AF2', 'sha256:9f2c…a41'],
    ['kb.indexed', '#FF9F0A', '3 entities linked'],
    ['db.written', '#30D158', 'postgres.kyc_clients · id 88412'],
    ['db.written', '#30D158', 'elastic.idx_clients'],
  ];
  const hooks: { s: string; e: string; c: string; p: string; bg: string }[] = [];
  for (let k = 0; k < 8; k++) { const j = tk - k; if (j < 0) break; const hk = HK[j % HK.length]; hooks.push({ s: '200', e: hk[0], c: hk[1], p: hk[2], bg: k === 0 ? 'rgba(203,242,61,.06)' : 'transparent' }); }

  const epCols = w >= 860 ? '70px minmax(0,1.1fr) minmax(0,1.4fr) 70px' : '70px minmax(0,1fr)';
  const feats = t.devFeats.map((f, i) => ({ ...f, n: '0' + (i + 1) }));

  return (
    <>
      <section className="bg-[radial-gradient(ellipse_75%_85%_at_50%_0%,transparent_0%,var(--bg)_85%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px] [background-position:center_top] pb-[120px] pt-24 text-fg">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="text-center">
            <div data-rv className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{t.devEyebrow}</div>
            <h1 data-rv className="mx-auto mt-2.5 max-w-[960px] text-[clamp(42px,6.2vw,80px)] font-bold leading-[1.02] tracking-[-.05em]">{t.devTitle}</h1>
            <p data-rv className="mx-auto mt-[22px] max-w-[620px] text-[clamp(17px,1.6vw,20px)] leading-[1.5] text-mut">{t.devLead}</p>
            <div className="mt-[30px] flex flex-wrap justify-center gap-3">
              <a href={href(lang, 'contact')} className="rounded-[10px] bg-fg p-[12px_20px] text-[15px] font-semibold text-bg">{c.key} →</a>
              <a href="#ref" className="rounded-[10px] border border-line2 bg-card p-[12px_20px] text-[15px] font-semibold">{c.refK}</a>
              <span className="rounded-[10px] border border-line2 p-[12px_16px] font-mono text-[13px] text-mut">pip install ubora</span>
            </div>
          </div>
          <div data-rv className="mt-14 grid gap-px overflow-hidden rounded-[18px] border border-[rgba(255,255,255,.1)] bg-[rgba(255,255,255,.08)] shadow-[0_40px_100px_-30px_rgba(0,0,0,.35)] [grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))]">
            <div className="bg-[#0B0B0D]">
              <div className="flex gap-1 border-b border-[rgba(255,255,255,.07)] p-3">
                {langs.map((l, i) => (<button key={i} onClick={l.on} className="cursor-pointer rounded-lg border-0 p-[6px_12px] font-mono text-[12px]" style={{ background: l.bg, color: l.fc }}>{l.t}</button>))}
                <span className="ml-auto self-center font-mono text-[11px] text-[#8B8C93]">{c.request}</span>
              </div>
              <pre className="m-0 min-h-[340px] overflow-auto p-6 font-mono text-[13px] leading-[1.7] text-[#D4D4D8]">{CODE[code]}</pre>
            </div>
            <div className="bg-[#0B0B0D]">
              <div className="flex items-center gap-2 border-b border-[rgba(255,255,255,.07)] p-[17px_16px] font-mono text-[11px] text-[#8B8C93]">
                <span className="rounded-[5px] bg-[rgba(48,209,88,.16)] p-[2px_8px] text-[#30D158]">200 OK</span>{c.response}
              </div>
              <pre className="m-0 min-h-[340px] overflow-auto p-6 font-mono text-[13px] leading-[1.7] text-[#CBF23D]">{jsonTyped}</pre>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-bg py-[120px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="mb-3 font-mono text-[12px] uppercase tracking-[.08em] text-ink">API</div>
          <h2 data-rv className="m-0 max-w-[760px] text-[clamp(32px,4vw,52px)] font-bold leading-[1.05] tracking-[-.045em]">{c.featTitle}</h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[18px] border border-line2 bg-line2 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
            {feats.map((f, i) => (
              <div key={i} data-rv className="flex min-h-[200px] flex-col justify-between gap-6 bg-card p-[30px]">
                <span className="font-mono text-[12px] text-mut">{f.n}</span>
                <div><div className="text-[22px] font-bold tracking-[-.03em]">{f.t}</div><div className="mt-2 text-[15px] leading-[1.5] text-mut">{f.d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ref" className="border-t border-line bg-bg2 py-[120px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="mb-3 font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.refK}</div>
          <h2 data-rv className="m-0 max-w-[760px] text-[clamp(32px,4vw,52px)] font-bold leading-[1.05] tracking-[-.045em]">{c.refT}</h2>
          <div data-rv className="mt-11 overflow-hidden rounded-[16px] border border-line2 bg-card">
            {eps.map((e, i) => (
              <div key={i} className="grid items-center gap-4 border-b border-line p-[15px_20px] transition-colors hover:bg-bg2" style={{ gridTemplateColumns: epCols }}>
                <span className="w-[58px] rounded-md py-[3px] text-center font-mono text-[11px] font-semibold" style={{ background: e.mb, color: e.mc }}>{e.m}</span>
                <span className="overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[13.5px] font-medium">{e.p}</span>
                {w >= 860 && <><span className="text-[13.5px] text-mut">{e.d}</span><span className="text-right font-mono text-[11px] text-mut">{e.mod}</span></>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sdk" className="border-t border-line bg-bg py-[120px]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
          <div>
            <div className="mb-3 font-mono text-[12px] uppercase tracking-[.08em] text-ink">Webhooks · SDK</div>
            <h2 data-rv className="m-0 text-[clamp(32px,4vw,52px)] font-bold leading-[1.05] tracking-[-.045em]">{c.hookTitle}</h2>
            <p data-rv className="mt-[18px] text-[16.5px] leading-[1.55] text-mut">{c.hookLead}</p>
            <div data-rv className="mt-6 flex flex-wrap gap-2 font-mono text-[13px]">
              <span className="rounded-[10px] border border-line2 bg-card p-[8px_14px]">pip install ubora</span>
              <span className="rounded-[10px] border border-line2 bg-card p-[8px_14px]">npm i @ubora/sdk</span>
            </div>
          </div>
          <div data-rv className="overflow-hidden rounded-[16px] border border-[rgba(255,255,255,.08)] bg-[#0B0B0D] text-[#E4E4E7]">
            <div className="flex h-[42px] items-center gap-2.5 border-b border-[rgba(255,255,255,.07)] px-4 font-mono text-[11.5px] text-[#8B8C93]">
              <span className="h-[7px] w-[7px] rounded-full bg-[#30D158]" />POST https://api.votre-si.cm/webhooks/ubora
            </div>
            <div className="min-h-[300px] py-2 font-mono text-[12px] leading-[1.5]">
              {hooks.map((hk, i) => (
                <div key={i} className="grid gap-3 p-[7px_16px] [grid-template-columns:62px_190px_minmax(0,1fr)]" style={{ background: hk.bg }}>
                  <span className="text-[#30D158]">{hk.s}</span>
                  <span style={{ color: hk.c }}>{hk.e}</span>
                  <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[#A1A1AA]">{hk.p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,transparent,var(--bg)_80%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px] [background-position:center] p-[130px_24px] text-center text-fg">
        <h2 data-rv className="mx-auto max-w-[860px] text-[clamp(34px,4.6vw,60px)] font-bold leading-[1.02] tracking-[-.05em]">{c.cta}</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <a href={href(lang, 'contact')} className="rounded-[10px] bg-fg p-[13px_26px] text-[17px] font-semibold text-bg">{c.key}</a>
          <a href={href(lang, 'security')} className="p-[13px_8px] text-[17px] text-ink">{c.secu} ›</a>
        </div>
      </section>
    </>
  );
}
