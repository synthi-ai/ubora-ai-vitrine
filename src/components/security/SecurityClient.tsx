'use client';

import { useTick, useViewportWidth, useReveal } from '@/lib/hooks';
import { href, type Lang } from '@/lib/site';

export default function SecurityClient({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const tick = useTick(1400);
  const w = useViewportWidth();
  useReveal();
  const wide = w >= 900;

  const c = en
    ? { k: 'Security', title: 'Built for the most sensitive documents.', lead: 'Court files, client records, medical files. Ubora-AI protects every document with six layers of defence, keeps a tamper-evident trace of every action and runs where your regulation requires.', cta1: 'Talk to our security team', cta2: 'Deployment models', cta3: 'About the sovereign LLM', layK: 'Defence in depth', layT: 'Six layers between your documents and the outside world.', layL: 'Each layer works on its own. A breach of one does not open the others.', audK: 'Audit', traceTitle: 'Every action, traced.', traceLead: 'Who opened a document, who corrected a field, which question was asked to the LLM, which system received the data. Each entry is chained to the previous one by its hash.', immutable: 'append-only', depK: 'Deployment', depT: 'Your infrastructure, your rules.', rec: 'Recommended', compK: 'Compliance', compT: 'Aligned with the frameworks your auditors use.', compNote: 'Certification status is shared under NDA during the security review.', cta: 'Bring your security team. We will answer every question.' }
    : { k: 'Sécurité', title: 'Conçu pour les documents les plus sensibles.', lead: "Dossiers judiciaires, données clients, dossiers médicaux. Ubora-AI protège chaque document par six couches de défense, garde une trace infalsifiable de chaque action et fonctionne là où votre réglementation l'exige.", cta1: 'Parler à notre équipe sécurité', cta2: 'Modes de déploiement', cta3: 'Le LLM souverain', layK: 'Défense en profondeur', layT: 'Six couches entre vos documents et le monde extérieur.', layL: "Chaque couche fonctionne seule. Une brèche dans l'une n'ouvre pas les autres.", audK: 'Audit', traceTitle: 'Chaque action, tracée.', traceLead: "Qui a ouvert un document, qui a corrigé un champ, quelle question a été posée au LLM, quel système a reçu la donnée. Chaque entrée est chaînée à la précédente par son empreinte.", immutable: 'ajout seul', depK: 'Déploiement', depT: 'Votre infrastructure, vos règles.', rec: 'Recommandé', compK: 'Conformité', compT: 'Aligné sur les référentiels de vos auditeurs.', compNote: "L'état des certifications est communiqué sous accord de confidentialité lors de la revue sécurité.", cta: 'Venez avec votre équipe sécurité. Nous répondrons à chaque question.' };

  const RL: [string, string, string][] = en
    ? [['Network', 'Private network, no public endpoint, IP allow-list.', 'VPC · mTLS'], ['Identity', 'SSO, MFA, role and attribute-based access, per-file permissions.', 'SAML · OIDC'], ['Encryption', 'AES-256 at rest, TLS 1.3 in transit, keys in your HSM or KMS.', 'AES-256 · HSM'], ['Isolation', 'One tenant per institution, separate storage and indexes.', 'single-tenant'], ['Sovereign model', 'The LLM runs on your side. No prompt or document reaches a third party.', '0 third party'], ['Audit', 'Append-only log chained by hash, exportable to your SIEM.', 'SIEM · syslog']]
    : [['Réseau', 'Réseau privé, aucun point d’accès public, liste blanche d’IP.', 'VPC · mTLS'], ['Identité', 'SSO, MFA, accès par rôle et par attribut, droits par dossier.', 'SAML · OIDC'], ['Chiffrement', 'AES-256 au repos, TLS 1.3 en transit, clés dans votre HSM ou KMS.', 'AES-256 · HSM'], ['Isolation', 'Un locataire par institution, stockage et index séparés.', 'mono-locataire'], ['Modèle souverain', 'Le LLM tourne chez vous. Aucune requête ni document ne part chez un tiers.', '0 tiers'], ['Audit', 'Journal en ajout seul chaîné par empreinte, exportable vers votre SIEM.', 'SIEM · syslog']];
  const act = tick % 6;
  const layers = RL.map(([tt, d, chip], i) => ({ n: '0' + (i + 1), t: tt, d, chip, bg: i === act ? 'color-mix(in srgb,var(--acc) 9%,var(--card))' : 'var(--card)' }));
  const rings = RL.slice(0, 5).map(([tt], i) => { const on = i === act % 5; return { t: '0' + (i + 1) + ' · ' + tt, o: i * 26 + 'px', z: i * 26 + 'px', rad: 28 - i * 3 + 'px', bd: on ? 'var(--ink)' : 'var(--line2)', bg: on ? 'color-mix(in srgb,var(--acc) 16%,var(--card))' : 'color-mix(in srgb,var(--card) 88%,transparent)', fc: on ? 'var(--ink)' : 'var(--mut)' }; });

  const AU: [string, string][] = en
    ? [['a.fotso', 'opened TGI-MFOUNDI/2026/04812'], ['system', 'archive.sealed PV_audition_0412.pdf'], ['m.ekane', 'corrected num_dossier (0.82 → confirmed)'], ['llm', 'question on SCI Mbanga · 3 sources'], ['system', 'db.written postgres.registre_plaintes'], ['j.ngo', 'export denied · role clerk'], ['b.tchoua', 'downloaded jugement_2021_0512.pdf'], ['system', 'retention check · 214 files'], ['k.mballa', 'signed convention_kamga.pdf v4']]
    : [['a.fotso', 'a ouvert TGI-MFOUNDI/2026/04812'], ['système', 'archive.sealed PV_audition_0412.pdf'], ['m.ekane', 'a corrigé num_dossier (0.82 → confirmé)'], ['llm', 'question sur SCI Mbanga · 3 sources'], ['système', 'db.written postgres.registre_plaintes'], ['j.ngo', 'export refusé · rôle greffier'], ['b.tchoua', 'a téléchargé jugement_2021_0512.pdf'], ['système', 'contrôle de conservation · 214 dossiers'], ['k.mballa', 'a signé convention_kamga.pdf v4']];
  const hx = (n: number) => ((n * 2654435761) >>> 0).toString(16).slice(0, 6);
  const audit: { h: string; u: string; e: string; x: string; an: string; bg: string }[] = [];
  for (let k = 0; k < 9; k++) { const j = tick - k; if (j < 0) break; const a = AU[j % AU.length]; const sec = 8 + j * 3; audit.push({ h: '09:' + String(12 + Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'), u: a[0], e: a[1], x: hx(j + 3), an: k === 0 ? 'ub-in .45s ease both' : 'none', bg: k === 0 ? 'rgba(203,242,61,.06)' : 'transparent' }); }
  const audPts = en ? ['Hash-chained entries', 'SIEM export', 'LLM questions logged', 'Retention per file'] : ['Entrées chaînées', 'Export SIEM', 'Questions LLM journalisées', 'Conservation par dossier'];

  const DP: [string, string, string[], boolean?][] = en
    ? [['On-premise', 'In your data centre, including fully offline. You hold every key.', ['Air-gapped option', 'Keys in your HSM', 'Sovereign LLM on your GPUs'], true], ['Sovereign cloud', 'Hosted by a certified local provider in your country.', ['Data stays in-country', 'Dedicated tenant', 'Managed by Synthi-AI']], ['Private cloud', 'Dedicated environment on your cloud account.', ['Your VPC', 'Your KMS', 'Infrastructure as code']]]
    : [['Sur site', 'Dans votre centre de données, y compris hors ligne. Vous détenez toutes les clés.', ['Option déconnectée', 'Clés dans votre HSM', 'LLM souverain sur vos GPU'], true], ['Cloud souverain', 'Hébergé par un prestataire local certifié dans votre pays.', ['Données sur le territoire', 'Locataire dédié', 'Exploité par Synthi-AI']], ['Cloud privé', 'Environnement dédié sur votre compte cloud.', ['Votre VPC', 'Votre KMS', 'Infrastructure as code']]];
  const deploys = DP.map(([tt, d, pts, rec], i) => ({ n: '0' + (i + 1), t: tt, d, pts, rec: !!rec, bd: rec ? 'var(--ink)' : 'var(--line2)', bg: rec ? 'color-mix(in srgb,var(--acc) 7%,var(--card))' : 'var(--card)' }));

  const CP: [string, string, string][] = en
    ? [['ISO/IEC 27001', 'Information security management', 'aligned'], ['ISO 15489 · ISO 14721 (OAIS)', 'Records management and long-term archiving', 'aligned'], ['ISO/IEC 42001', 'AI management system', 'in progress'], ['Data protection laws', 'Personal data processing and data residency', 'by design'], ['Banking regulators', 'Outsourcing, retention and audit of documents', 'by design'], ['eIDAS-type e-signature', 'Qualified electronic signature and timestamp', 'supported']]
    : [['ISO/IEC 27001', "Management de la sécurité de l'information", 'aligné'], ['ISO 15489 · ISO 14721 (OAIS)', "Gestion des documents d'activité et archivage pérenne", 'aligné'], ['ISO/IEC 42001', "Système de management de l'IA", 'en cours'], ['Lois sur les données personnelles', 'Traitement des données personnelles et résidence des données', 'natif'], ['Régulateurs bancaires', 'Externalisation, conservation et audit des documents', 'natif'], ['Signature électronique type eIDAS', 'Signature qualifiée et horodatage', 'supporté']];
  const comp = CP.map(([tt, d, s]) => ({ t: tt, d, s }));

  const heroCols = wide ? 'minmax(0,1fr) minmax(0,1fr)' : 'minmax(0,1fr)';
  const compCols = w >= 760 ? 'minmax(0,1fr) minmax(0,1.4fr) 110px' : 'minmax(0,1fr) 90px';

  return (
    <>
      <section className="bg-[radial-gradient(ellipse_75%_85%_at_50%_0%,transparent_0%,var(--bg)_85%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px] [background-position:center_top] pb-[100px] pt-20">
        <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6" style={{ gridTemplateColumns: heroCols }}>
          <div>
            <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.k}</div>
            <h1 className="mt-4 text-[clamp(40px,5.4vw,68px)] font-bold leading-[1.02] tracking-[-.05em] [text-wrap:balance]">{c.title}</h1>
            <p className="mt-5 max-w-[520px] text-[17px] leading-[1.6] text-mut">{c.lead}</p>
            <div className="mt-[30px] flex flex-wrap gap-3">
              <a href={href(lang, 'contact')} className="rounded-[10px] bg-fg p-[12px_20px] text-[15px] font-semibold text-bg">{c.cta1} →</a>
              <a href="#deploy" className="rounded-[10px] border border-line2 bg-card p-[12px_20px] text-[15px] font-semibold">{c.cta2}</a>
            </div>
          </div>
          <div className="grid h-[520px] place-items-center" style={{ perspective: '1800px' }}>
            <div className="relative h-[340px] w-[340px]" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(58deg) rotateZ(-36deg)' }}>
              {rings.map((r, i) => (
                <div key={i} className="absolute rounded-[18px] border-[1.5px] shadow-[0_24px_40px_-22px_rgba(0,0,0,.4)] transition-all" style={{ left: r.o, top: r.o, right: r.o, bottom: r.o, borderRadius: r.rad, borderColor: r.bd, background: r.bg, transform: `translateZ(${r.z})` }}>
                  <span className="absolute left-3.5 top-2.5 whitespace-nowrap font-mono text-[11px] font-semibold" style={{ color: r.fc }}>{r.t}</span>
                </div>
              ))}
              <div className="absolute left-1/2 top-1/2 -ml-[35px] -mt-[44px] h-[88px] w-[70px] rounded-[8px] bg-[#FBFAF6] p-2.5 shadow-[0_20px_30px_-10px_rgba(0,0,0,.5),0_0_0_1px_rgba(0,0,0,.08)]" style={{ transform: 'translateZ(150px)' }}>
                <span className="block h-1 w-[70%] rounded-[2px] bg-[#8E8A7E]" />
                <span className="mt-1.5 block h-[3px] w-[90%] rounded-[2px] bg-[#C9C4B6]" />
                <span className="mt-1 block h-[3px] w-[80%] rounded-[2px] bg-[#C9C4B6]" />
                <span className="mt-1 block h-[3px] w-[85%] rounded-[2px] bg-[#C9C4B6]" />
                <span className="absolute -bottom-2 -right-2 grid h-6 w-6 place-items-center rounded-[7px] bg-[#0A0A0B] [animation:ub-pulse_2.2s_infinite]">
                  <svg width="12" height="14" viewBox="0 0 12 14"><rect x="1.5" y="6" width="9" height="7" rx="1.5" fill="#CBF23D" /><path d="M3.5 6V4a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="#CBF23D" strokeWidth="1.5" /></svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-bg2 py-[110px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid items-end gap-[24px_64px] [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
            <div>
              <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.layK}</div>
              <h2 data-rv className="mt-3 text-[clamp(32px,4vw,52px)] font-bold leading-[1.04] tracking-[-.045em] [text-wrap:balance]">{c.layT}</h2>
            </div>
            <p data-rv className="m-0 max-w-[520px] text-[16.5px] leading-[1.55] text-mut">{c.layL}</p>
          </div>
          <div data-rv className="mt-12 grid gap-px overflow-hidden rounded-[18px] border border-line2 bg-line2 [grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))]">
            {layers.map((s, i) => (
              <div key={i} className="min-h-[200px] p-7 transition-colors" style={{ background: s.bg }}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11.5px] text-ink">{s.n}</span>
                  <span className="rounded-md border border-line2 p-[3px_8px] font-mono text-[10.5px] text-mut">{s.chip}</span>
                </div>
                <div className="mt-[18px] text-[18px] font-semibold tracking-[-.02em]">{s.t}</div>
                <div className="mt-1.5 text-[14px] leading-[1.5] text-mut">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-[110px]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6" style={{ gridTemplateColumns: heroCols }}>
          <div>
            <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.audK}</div>
            <h2 data-rv className="mt-3 text-[clamp(32px,4vw,52px)] font-bold leading-[1.04] tracking-[-.045em]">{c.traceTitle}</h2>
            <p data-rv className="mt-4 max-w-[500px] text-[16.5px] leading-[1.6] text-mut">{c.traceLead}</p>
            <div data-rv className="mt-[26px] grid max-w-[500px] grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-line2 bg-line2">
              {audPts.map((p, i) => (<div key={i} className="flex items-center gap-[9px] bg-card p-[13px_14px] text-[13.5px] font-semibold"><span className="h-1.5 w-1.5 flex-none rounded-[2px] bg-ink" />{p}</div>))}
            </div>
          </div>
          <div data-rv className="overflow-hidden rounded-[16px] border border-[rgba(255,255,255,.08)] bg-[#0B0B0D] text-[#E4E4E7] shadow-[0_40px_90px_-36px_rgba(0,0,0,.35)]">
            <div className="flex h-[42px] items-center gap-2.5 border-b border-[rgba(255,255,255,.07)] px-4 font-mono text-[11.5px] text-[#8B8C93]">
              <span className="h-[7px] w-[7px] rounded-full bg-[#30D158] [animation:ub-pulse_2s_infinite]" />audit.log · {c.immutable}<span className="ml-auto">sha256 chain</span>
            </div>
            <div className="min-h-[360px] py-2 font-mono text-[12px] leading-[1.5]">
              {audit.map((a, i) => (
                <div key={i} className="grid gap-3 p-[7px_16px] [grid-template-columns:64px_92px_minmax(0,1fr)_62px]" style={{ animation: a.an, background: a.bg }}>
                  <span className="text-[#6B6C73]">{a.h}</span>
                  <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[#64D2FF]">{a.u}</span>
                  <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[#D4D4D8]">{a.e}</span>
                  <span className="text-right text-[#6B6C73]">{a.x}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="deploy" className="border-t border-line bg-bg2 py-[110px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.depK}</div>
          <h2 data-rv className="mt-3 max-w-[760px] text-[clamp(32px,4vw,52px)] font-bold leading-[1.04] tracking-[-.045em]">{c.depT}</h2>
          <div data-rv className="mt-12 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
            {deploys.map((d, i) => (
              <div key={i} className="flex flex-col gap-3.5 rounded-[18px] border p-7" style={{ borderColor: d.bd, background: d.bg }}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11.5px] text-mut">{d.n}</span>
                  {d.rec && <span className="rounded-md bg-acc p-[3px_9px] text-[11.5px] font-semibold text-[#0A0A0B]">{c.rec}</span>}
                </div>
                <div className="text-[22px] font-bold tracking-[-.03em]">{d.t}</div>
                <div className="text-[14.5px] leading-[1.5] text-mut">{d.d}</div>
                <div className="mt-1.5 border-t border-line pt-1.5">
                  {d.pts.map((p, pi) => (<div key={pi} className="flex items-center gap-2.5 py-2 text-[13.5px]"><span className="font-bold text-ink">✓</span>{p}</div>))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-[110px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.compK}</div>
          <h2 data-rv className="mt-3 max-w-[760px] text-[clamp(32px,4vw,52px)] font-bold leading-[1.04] tracking-[-.045em]">{c.compT}</h2>
          <div data-rv className="mt-11 overflow-hidden rounded-[16px] border border-line2 bg-card">
            {comp.map((r, i) => (
              <div key={i} className="grid items-center gap-4 border-b border-line p-[16px_20px]" style={{ gridTemplateColumns: compCols }}>
                <span className="text-[14.5px] font-semibold">{r.t}</span>
                {w >= 760 && <span className="text-[13.5px] text-mut">{r.d}</span>}
                <span className="text-right font-mono text-[11.5px] text-ink">{r.s}</span>
              </div>
            ))}
          </div>
          <p className="mt-3.5 text-[12.5px] text-mut">{c.compNote}</p>
        </div>
      </section>

      <section className="border-t border-line bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,transparent,var(--bg)_80%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px] [background-position:center] p-[130px_24px] text-center">
        <h2 data-rv className="mx-auto max-w-[860px] text-[clamp(34px,4.8vw,60px)] font-bold leading-[1.02] tracking-[-.05em] [text-wrap:balance]">{c.cta}</h2>
        <div className="mt-[30px] flex flex-wrap justify-center gap-3">
          <a href={href(lang, 'contact')} className="rounded-[10px] bg-fg p-[12px_20px] text-[15px] font-semibold text-bg">{c.cta1} →</a>
          <a href={href(lang, 'platform', 'llm')} className="rounded-[10px] border border-line2 bg-card p-[12px_20px] text-[15px] font-semibold">{c.cta3}</a>
        </div>
      </section>
    </>
  );
}
