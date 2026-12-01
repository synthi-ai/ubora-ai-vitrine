'use client';

import { useState } from 'react';
import { EYEBROW, H2, SECTION_WRAP } from './_shared';
import type { Lang } from '@/lib/site';

export default function Vision({ lang, tick, w }: { lang: Lang; tick: number; w: number }) {
  const en = lang === 'en';
  const wide = w >= 980;
  const [vsel, setVsel] = useState<number | null>(null);
  const vst = vsel != null ? vsel : tick % 7;

  const v = en
    ? { k: 'Document vision · IDP', t: 'Reads like an expert. Checks like an auditor.', l: 'Ubora-AI does not rely on a single OCR. Each page goes through a capture chain, a vision transformer that maps the layout, a set of OCR and vision-language engines routed by document type, then a vision agent that rereads what remains uncertain.', note: 'Engines are interchangeable and selected per deployment, document type and licence terms. Ubora-AI can run fully on-premise.' }
    : { k: 'Vision documentaire · IDP', t: 'Lire comme un expert. Vérifier comme un auditeur.', l: "Ubora-AI ne repose pas sur un seul OCR. Chaque page traverse une chaîne de capture, un transformer de vision qui cartographie la mise en page, plusieurs moteurs OCR et vision-langage choisis selon le type de document, puis un agent de vision qui relit ce qui reste incertain.", note: "Les moteurs sont interchangeables et choisis selon le déploiement, le type de document et les conditions de licence. Ubora-AI peut fonctionner entièrement sur site." };

  const VS: [string, string, string[]][] = en
    ? [
        ['Capture', 'Scanners, branch mobiles, e-mail inboxes, watch folders, WhatsApp and API. Batches are split and each page gets an identifier.', ['Scanner TWAIN', 'Mobile', 'E-mail', 'Watch folder', 'API']],
        ['Image preparation', 'Deskew, denoise, rotation and blur detection, quality score. Unreadable pages are sent back before processing.', ['Deskew', 'Denoise', 'Quality score']],
        ['Layout · ViT', 'A vision transformer detects blocks: titles, paragraphs, tables, stamps, handwriting, checkboxes and signatures, with reading order.', ['ViT layout', '15+ block types', 'Reading order']],
        ['Recognition · OCR + VLM', 'Each block is routed to the best engine: vision-language OCR for complex layouts and handwriting, a classic engine for clean print.', ['Chandra OCR 2', 'PaddleOCR-VL', 'DeepSeek-OCR 2', 'MinerU 2.5', 'Tesseract']],
        ['Agentic vision', 'Below the threshold, an agent crops the region, zooms, rereads it, compares two engines and decides. Every step is logged.', ['Crop & zoom', 'Cross-engine vote', 'Self-check']],
        ['Schema extraction', 'The sovereign LLM fills a typed schema. Each field carries its value, confidence and coordinates on the source page.', ['JSON schema', 'Confidence', 'Bounding box']],
        ['Validation', 'Business rules and cross-document checks. Fields under the threshold go to a reviewer, side by side with the image.', ['Business rules', 'Human review', 'Audit trail']],
      ]
    : [
        ['Capture', "Scanners, mobiles en agence, boîtes e-mail, dossiers surveillés, WhatsApp et API. Les lots sont séparés et chaque page reçoit un identifiant.", ['Scanner TWAIN', 'Mobile', 'E-mail', 'Dossier surveillé', 'API']],
        ["Préparation de l'image", "Redressement, débruitage, détection de rotation et de flou, score de qualité. Les pages illisibles sont renvoyées avant traitement.", ['Redressement', 'Débruitage', 'Score qualité']],
        ['Mise en page · ViT', "Un transformer de vision détecte les blocs : titres, paragraphes, tableaux, tampons, manuscrit, cases à cocher et signatures, avec l'ordre de lecture.", ['ViT layout', '15+ types de blocs', 'Ordre de lecture']],
        ['Reconnaissance · OCR + VLM', "Chaque bloc est confié au moteur le plus adapté : OCR vision-langage pour les mises en page complexes et le manuscrit, moteur classique pour l'imprimé propre.", ['Chandra OCR 2', 'PaddleOCR-VL', 'DeepSeek-OCR 2', 'MinerU 2.5', 'Tesseract']],
        ['Vision agentique', "Sous le seuil de confiance, un agent recadre la zone, zoome, relit, compare deux moteurs et tranche. Chaque étape est journalisée.", ['Recadrage et zoom', 'Vote multi-moteurs', 'Auto-vérification']],
        ['Extraction sous schéma', "Le LLM souverain remplit un schéma typé. Chaque champ porte sa valeur, sa confiance et ses coordonnées sur la page source.", ['Schéma JSON', 'Confiance', 'Coordonnées']],
        ['Validation', "Règles métier et contrôles entre documents. Les champs sous le seuil vont à un valideur, côte à côte avec l'image.", ['Règles métier', 'Revue humaine', "Piste d'audit"]],
      ];

  const vEng = en
    ? [
        { k: 'Layout', t: 'Vision transformers', d: 'Block detection and reading order on scans, photos and native PDFs.', l: ['ViT', 'DocLayout', 'Table structure'] },
        { k: 'OCR · VLM', t: 'Vision-language OCR', d: 'Markdown, HTML or JSON with layout, tables, forms and handwriting, in 90+ languages.', l: ['Chandra OCR 2', 'PaddleOCR-VL', 'DeepSeek-OCR 2', 'MinerU 2.5'] },
        { k: 'Fallback', t: 'Classic engines', d: 'Fast and frugal for clean print and very high volumes, on CPU.', l: ['Tesseract', 'docTR'] },
        { k: 'Agents', t: 'Agentic vision', d: 'An agent that crops, zooms and rereads uncertain regions before answering.', l: ['Crop & zoom', 'Multi-engine vote', 'Sovereign LLM'] },
      ]
    : [
        { k: 'Mise en page', t: 'Transformers de vision', d: 'Détection des blocs et ordre de lecture sur scans, photos et PDF natifs.', l: ['ViT', 'DocLayout', 'Structure de tableaux'] },
        { k: 'OCR · VLM', t: 'OCR vision-langage', d: 'Markdown, HTML ou JSON avec mise en page, tableaux, formulaires et manuscrit, en plus de 90 langues.', l: ['Chandra OCR 2', 'PaddleOCR-VL', 'DeepSeek-OCR 2', 'MinerU 2.5'] },
        { k: 'Secours', t: 'Moteurs classiques', d: "Rapides et sobres pour l'imprimé propre et les très gros volumes, sur CPU.", l: ['Tesseract', 'docTR'] },
        { k: 'Agents', t: 'Vision agentique', d: 'Un agent qui recadre, zoome et relit les zones incertaines avant de répondre.', l: ['Recadrage et zoom', 'Vote multi-moteurs', 'LLM souverain'] },
      ];

  const BX: [string, string, string, string, string, string][] = [
    ['6%', '5%', '56%', '9%', en ? 'title' : 'titre', '#64D2FF'],
    ['72%', '3.5%', '22%', '17%', en ? 'stamp' : 'tampon', '#BF5AF2'],
    ['5%', '18.5%', '90%', '15%', en ? 'text' : 'texte', '#64D2FF'],
    ['5%', '38%', '90%', '26%', en ? 'table' : 'tableau', '#CBF23D'],
    ['5%', '66.5%', '48%', '9%', en ? 'handwriting' : 'manuscrit', '#FF9F0A'],
    ['58%', '67%', '20%', '6%', en ? 'checkbox' : 'cases', '#30D158'],
    ['54%', '79.5%', '40%', '13%', 'signature', '#FF375F'],
  ];
  const boxes = BX.map(([bx, by, bw, bh, tt, col], i) => ({
    x: bx, y: by, w: bw, h: bh,
    t: vst >= 5 ? tt + ' · 0.9' + (9 - (i % 4)) : tt,
    c: col, op: vst >= 2 ? '1' : '0',
    bg: vst === 3 && i === tick % 7 ? col + '33' : 'transparent',
  }));
  const cells = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => 40 + ((i * 37) % 50) + '%');

  const vCur = { n: '0' + (vst + 1), t: VS[vst][0] };
  const showScan = vst <= 1;
  const scanY = vst === 0 ? '-10%' : '80%';
  const showZoom = vst === 4;
  const pageRot = vst === 0 ? '-2.5deg' : '0deg';
  const visCols = wide ? 'minmax(0,1.05fr) minmax(0,1fr)' : 'minmax(0,1fr)';

  const vSteps = VS.map(([tt, d, eng], i) => ({
    n: String(i + 1), t: tt, d, eng, active: i === vst,
    op: i === vst ? '1' : '.62',
    bg: i === vst ? 'color-mix(in srgb,var(--acc) 8%,var(--card))' : 'var(--card)',
    nb: i === vst ? 'var(--acc)' : i < vst ? 'var(--fg)' : 'var(--bg2)',
    nc: i === vst ? '#0A0A0B' : i < vst ? 'var(--bg)' : 'var(--mut)',
    on: () => setVsel(i === vsel ? null : i),
  }));

  return (
    <section id="vision" className="border-t border-line py-[120px]">
      <div className={SECTION_WRAP}>
        <div className="grid items-end gap-[24px_64px] [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
          <div>
            <div data-rv className={EYEBROW}>{v.k}</div>
            <h2 data-rv className={H2}>{v.t}</h2>
          </div>
          <p data-rv className="m-0 max-w-[520px] text-[16.5px] leading-[1.55] text-mut">{v.l}</p>
        </div>

        <div data-rv className="mt-12 grid gap-4" style={{ gridTemplateColumns: visCols }}>
          {/* Document mock */}
          <div className="flex flex-col overflow-hidden rounded-[18px] border border-line2 bg-panel">
            <div className="flex h-[42px] items-center gap-2.5 border-b border-line bg-bg2 px-4 font-mono text-[11.5px] text-mut">
              <span className="h-[7px] w-[7px] rounded-full bg-[#30D158] [animation:ub-pulse_2s_infinite]" />
              assignation_SCI.tiff · p.1
              <span className="ml-auto text-ink">{vCur.n} · {vCur.t}</span>
            </div>
            <div className="grid min-h-[480px] flex-1 place-items-center bg-[radial-gradient(var(--grid)_1px,transparent_1px)] bg-[length:16px_16px] p-7">
              <div className="relative w-[min(340px,100%)] overflow-hidden rounded-[6px] bg-[#FBFAF6] shadow-[0_30px_60px_-20px_rgba(0,0,0,.35),0_0_0_1px_rgba(0,0,0,.06)] transition-transform duration-[.6s]" style={{ aspectRatio: '.72', transform: `rotate(${pageRot})` }}>
                <div className="absolute rounded-[2px] bg-[#2B2A26] opacity-85" style={{ left: '6%', top: '6%', width: '55%', height: '4%' }} />
                <div className="absolute rounded-[2px] bg-[#8E8A7E]" style={{ left: '6%', top: '11.5%', width: '40%', height: '2.2%' }} />
                <div className="absolute grid place-items-center rounded-full border-[2.5px] border-[rgba(46,90,170,.55)]" style={{ right: '7%', top: '5%', width: '19%', aspectRatio: '1', transform: 'rotate(-14deg)' }}>
                  <span className="text-[6px] font-bold tracking-[.06em] text-[rgba(46,90,170,.7)]">GREFFE</span>
                </div>
                <div className="absolute flex flex-col gap-[5px]" style={{ left: '6%', right: '6%', top: '20%' }}>
                  <span className="h-[4px] rounded-[2px] bg-[#B6B1A4]" />
                  <span className="h-[4px] w-[94%] rounded-[2px] bg-[#B6B1A4]" />
                  <span className="h-[4px] w-[97%] rounded-[2px] bg-[#B6B1A4]" />
                  <span className="h-[4px] w-[62%] rounded-[2px] bg-[#B6B1A4]" />
                </div>
                <div className="absolute grid border border-[#B6B1A4] [grid-template-columns:2fr_1fr_1fr] [grid-template-rows:repeat(4,1fr)]" style={{ left: '6%', right: '6%', top: '39%', height: '24%' }}>
                  {cells.map((c, i) => (
                    <span key={i} className="flex items-center border-b border-r border-[#D6D1C4] px-[5px]">
                      <span className="h-[3px] rounded-[2px] bg-[#8E8A7E]" style={{ width: c }} />
                    </span>
                  ))}
                </div>
                <svg viewBox="0 0 160 20" className="absolute" style={{ left: '6%', top: '68%', width: '46%', height: '6%' }}><path d="M2 14c8-10 12 4 18-2s8-9 14-1 9 4 14-4 10 6 16 0 7-7 12 1 10 2 16-5 9 5 14 0 10-4 16 2" fill="none" stroke="#1F3B7A" strokeWidth="1.6" strokeLinecap="round" /></svg>
                <div className="absolute flex gap-2" style={{ left: '60%', top: '69%' }}>
                  <span className="grid h-[9px] w-[9px] place-items-center border-[1.2px] border-[#5A574E] text-[8px] leading-none text-[#1F3B7A]">✓</span>
                  <span className="h-[9px] w-[9px] border-[1.2px] border-[#5A574E]" />
                  <span className="h-[9px] w-[9px] border-[1.2px] border-[#5A574E]" />
                </div>
                <svg viewBox="0 0 120 40" className="absolute" style={{ left: '56%', top: '81%', width: '36%', height: '10%' }}><path d="M4 30c10-22 18-24 20-8s-6 14 6 0 14-18 18-4 4 10 14-2 16-10 22 2 10 8 30-6" fill="none" stroke="#1F3B7A" strokeWidth="1.8" strokeLinecap="round" /></svg>
                {showScan && <div className="absolute left-0 right-0 h-[22%] bg-[linear-gradient(180deg,transparent,rgba(203,242,61,.28),transparent)] transition-[top] duration-[1.2s] ease-linear" style={{ top: scanY }} />}
                {boxes.map((b, i) => (
                  <div key={i} className="absolute rounded-[3px] border-[1.5px] transition-all" style={{ left: b.x, top: b.y, width: b.w, height: b.h, borderColor: b.c, background: b.bg, opacity: b.op }}>
                    <span className="absolute whitespace-nowrap rounded-t-[3px] p-[1px_4px] font-mono text-[8.5px] font-semibold text-[#0A0A0B]" style={{ left: '-1.5px', top: '-15px', background: b.c }}>{b.t}</span>
                  </div>
                ))}
                {showZoom && (
                  <div className="absolute overflow-hidden rounded-[10px] border-2 border-[#0A0A0B] bg-[#FBFAF6] shadow-[0_16px_40px_rgba(0,0,0,.35)] [animation:ub-in_.4s_ease_both]" style={{ left: '4%', top: '52%', width: '58%', height: '28%' }}>
                    <svg viewBox="0 0 160 20" className="absolute" style={{ left: '4%', top: '30%', width: '92%', height: '40%' }}><path d="M2 14c8-10 12 4 18-2s8-9 14-1 9 4 14-4 10 6 16 0 7-7 12 1 10 2 16-5 9 5 14 0 10-4 16 2" fill="none" stroke="#1F3B7A" strokeWidth="1.6" strokeLinecap="round" /></svg>
                    <span className="absolute font-mono text-[8.5px] font-semibold text-[#0A0A0B]" style={{ left: 6, top: 5 }}>zoom ×3 · relecture</span>
                    <span className="absolute font-mono text-[9px] font-semibold text-[#3D5700]" style={{ left: 6, bottom: 5 }}>« Mbanga Jean-Paul » · 0.97</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Step list */}
          <div className="flex flex-col overflow-hidden rounded-[18px] border border-line2 bg-card">
            {vSteps.map((s, i) => (
              <button key={i} onClick={s.on} className="flex cursor-pointer gap-3.5 border-0 border-b border-line p-[14px_18px] text-left font-[inherit] transition-colors" style={{ background: s.bg, color: 'var(--fg)' }}>
                <span className="grid h-6 w-6 flex-none place-items-center rounded-[7px] font-mono text-[10.5px] font-semibold transition-all" style={{ background: s.nb, color: s.nc }}>{s.n}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold" style={{ opacity: s.op }}>{s.t}</span>
                  {s.active && (
                    <>
                      <span className="mt-1.5 block text-[13.5px] leading-[1.5] text-mut [animation:ub-in_.4s_ease_both]">{s.d}</span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        {s.eng.map((e, ei) => (
                          <span key={ei} className="rounded-md border border-line2 bg-bg2 p-[3px_8px] font-mono text-[11px] text-fg">{e}</span>
                        ))}
                      </span>
                    </>
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div data-rv className="mt-4 grid gap-px overflow-hidden rounded-[18px] border border-line2 bg-line2 [grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))]">
          {vEng.map((g, i) => (
            <div key={i} className="bg-card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[.06em] text-ink">{g.k}</div>
              <div className="mt-2.5 text-[17px] font-semibold tracking-[-.02em]">{g.t}</div>
              <div className="mt-1.5 text-[13.5px] leading-[1.5] text-mut">{g.d}</div>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {g.l.map((e, ei) => (
                  <span key={ei} className="rounded-[7px] border border-line bg-bg2 p-[4px_9px] text-[12px] font-medium">{e}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3.5 text-[12.5px] text-mut">{v.note}</p>
      </div>
    </section>
  );
}
