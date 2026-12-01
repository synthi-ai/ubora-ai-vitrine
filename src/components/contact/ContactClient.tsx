'use client';

import { useRef, useState } from 'react';
import { T, SECT } from '@/data/ubora';
import { useReveal } from '@/lib/hooks';
import { href, type Lang } from '@/lib/site';

export default function ContactClient({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const t = T[lang];
  useReveal();
  const v = useRef<Record<string, string>>({});
  const [sel, setSel] = useState<Record<string, boolean>>({});

  const set = (k: string) => (e: { target: { value: string } }) => { v.current[k] = e.target.value; };
  const fields: [string, string, string, boolean][] = [['name', t.fName, 'text', true], ['email', t.fEmail, 'email', true], ['org', t.fOrg, 'text', true], ['vol', t.fVol, 'text', false]];
  const sectors = SECT[lang].map((s) => s.name).concat(['Justice']);
  const IN = en ? ['Archiving', 'GED', 'IDP · OCR', 'Knowledge base', 'AI agents', 'Sovereign LLM', 'Databases', 'API'] : ['Archivage', 'GED', 'IDP · OCR', 'Base de connaissances', 'Agents IA', 'LLM souverain', 'Bases de données', 'API'];
  const interests = IN.map((x) => ({ t: x, bd: sel[x] ? 'var(--ink)' : 'var(--line2)', bg: sel[x] ? 'color-mix(in srgb,var(--acc) 16%,var(--card))' : 'var(--card)', on: () => { const n = { ...sel, [x]: !sel[x] }; v.current.interests = Object.keys(n).filter((k) => n[k]).join(', '); setSel(n); } }));

  const ST: [string, string][] = en
    ? [['We study your documents', 'Send a few samples, we analyse them under NDA.'], ['Live demo on your files', '45 minutes with a solutions engineer.'], ['Pilot in your environment', 'A real process, measured on your volumes.']]
    : [['Nous étudions vos documents', 'Envoyez quelques exemples, analysés sous confidentialité.'], ['Démo sur vos propres fichiers', '45 minutes avec un ingénieur solutions.'], ['Pilote dans votre environnement', 'Un vrai processus, mesuré sur vos volumes.']];
  const steps = ST.map(([tt, d], i) => ({ n: String(i + 1), t: tt, d, nb: i === 0 ? 'var(--acc)' : 'var(--bg2)', nc: i === 0 ? '#0A0A0B' : 'var(--mut)' }));

  const chans = [
    { k: 'E-mail', v: 'contact@synthi-ai.com', href: 'mailto:contact@synthi-ai.com' },
    { k: en ? 'Security' : 'Sécurité', v: 'security@synthi-ai.com', href: 'mailto:security@synthi-ai.com' },
    { k: en ? 'Developers' : 'Développeurs', v: en ? 'API docs' : 'Documentation API', href: href(lang, 'dev') },
    { k: en ? 'Pricing' : 'Tarifs', v: en ? 'Compare plans' : 'Comparer les offres', href: href(lang, 'pricing') },
  ];
  const c = en ? { k: 'Book a demo', formT: 'What do you want to see?' } : { k: 'Demander une démo', formT: 'Que souhaitez-vous voir ?' };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const data = v.current;
    const body = Object.keys(data).map((k) => k + ': ' + data[k]).join('\n');
    window.location.href = 'mailto:contact@synthi-ai.com?subject=' + encodeURIComponent('Démo Ubora — ' + (data.org || '')) + '&body=' + encodeURIComponent(body);
  };

  return (
    <section className="bg-[radial-gradient(ellipse_75%_85%_at_50%_0%,transparent_0%,var(--bg)_85%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:100%_100%,64px_64px,64px_64px] [background-position:center_top] pb-[120px] pt-20">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))]">
        <div>
          <div className="mb-4 font-mono text-[12px] uppercase tracking-[.08em] text-ink">{c.k}</div>
          <h1 data-rv className="m-0 text-[clamp(38px,5vw,64px)] font-bold leading-[1.02] tracking-[-.05em] [text-wrap:balance]">{t.ctaTitle}</h1>
          <p data-rv className="mt-5 max-w-[460px] text-[17px] leading-[1.6] text-mut">{t.contactLead}</p>
          <div className="mt-9 overflow-hidden rounded-[14px] border border-line2 bg-card">
            {steps.map((s, i) => (
              <div key={i} className="flex gap-4 border-b border-line p-[18px_20px]">
                <span className="grid h-[26px] w-[26px] flex-none place-items-center rounded-[7px] font-mono text-[11px] font-semibold" style={{ background: s.nb, color: s.nc }}>{s.n}</span>
                <span><span className="block text-[15.5px] font-semibold">{s.t}</span><span className="mt-[3px] block text-[13px] text-mut">{s.d}</span></span>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line2 bg-line2">
            {chans.map((hh, i) => (
              <a key={i} href={hh.href} className="block bg-card p-[16px_18px]">
                <span className="block font-mono text-[11px] uppercase tracking-[.06em] text-mut">{hh.k}</span>
                <span className="mt-[5px] block text-[14.5px] font-semibold">{hh.v}</span>
              </a>
            ))}
          </div>
        </div>

        <form data-rv onSubmit={send} className="flex flex-col gap-3.5 self-start rounded-[18px] border border-line2 bg-card p-[30px] shadow-[0_40px_90px_-40px_rgba(0,0,0,.3)]">
          <div className="text-[20px] font-bold tracking-[-.03em]">{c.formT}</div>
          <div className="flex flex-wrap gap-1.5">
            {interests.map((i2, ii) => (
              <button key={ii} type="button" onClick={i2.on} className="cursor-pointer rounded-lg border p-[7px_11px] text-[13px] font-semibold text-fg" style={{ borderColor: i2.bd, background: i2.bg }}>{i2.t}</button>
            ))}
          </div>
          <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))]">
            {fields.map((f, i) => (
              <label key={i} className="flex flex-col gap-[7px] text-[13px] font-semibold text-mut">
                {f[1]}
                <input name={f[0]} type={f[2]} required={f[3]} onChange={set(f[0])} className="rounded-[10px] border border-line2 bg-bg p-[12px_14px] text-[15px] text-fg outline-none focus:border-ink focus:shadow-[0_0_0_4px_var(--glow)]" />
              </label>
            ))}
          </div>
          <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-mut">
            {t.fSector}
            <select onChange={set('sector')} className="rounded-[10px] border border-line2 bg-bg p-[12px_14px] text-[15px] text-fg">
              {sectors.map((s, i) => (<option key={i} value={s}>{s}</option>))}
            </select>
          </label>
          <label className="flex flex-col gap-[7px] text-[13px] font-semibold text-mut">
            {t.fMsg}
            <textarea rows={4} onChange={set('msg')} className="resize-y rounded-[10px] border border-line2 bg-bg p-[12px_14px] text-[15px] text-fg" />
          </label>
          <button type="submit" className="mt-1.5 cursor-pointer rounded-[10px] border-0 bg-fg p-3.5 text-[15px] font-semibold text-bg">{t.fSend} →</button>
          <div className="text-center text-[12px] text-mut">{t.fNote}</div>
        </form>
      </div>
    </section>
  );
}
