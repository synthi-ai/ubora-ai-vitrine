'use client';

import { useTick, useViewportWidth, useReveal } from '@/lib/hooks';
import { HOME, SECT } from '@/data/ubora';
import type { Lang } from '@/lib/site';
import Hero from './Hero';
import Architecture from './Architecture';
import Stream from './Stream';
import Vision from './Vision';
import Suite from './Suite';
import Cases from './Cases';
import { Llm, Dev, Security, FinalCta } from './Closing';

export default function HomeClient({ lang }: { lang: Lang }) {
  const tick = useTick(1300);
  const w = useViewportWidth();
  useReveal();
  const en = lang === 'en';
  const x = HOME[lang];
  const sectorNames = (en ? ['Courts', 'Ministries'] : ['Juridictions', 'Ministères']).concat(SECT[lang].map((s) => s.name));

  return (
    <>
      <Hero lang={lang} tick={tick} w={w} />

      <section className="pb-6 pt-[72px]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="text-center text-[13px] text-mut">{x.trust}</div>
          <div className="mt-[22px] flex flex-wrap justify-center gap-[10px_36px]">
            {sectorNames.map((s, i) => (
              <span key={i} className="text-[17px] font-semibold tracking-[-.02em] text-mut">{s}</span>
            ))}
          </div>
        </div>
      </section>

      <Architecture lang={lang} tick={tick} w={w} />
      <Stream lang={lang} tick={tick} w={w} />
      <Vision lang={lang} tick={tick} w={w} />
      <Suite lang={lang} w={w} />
      <Cases lang={lang} tick={tick} w={w} />
      <Llm lang={lang} tick={tick} />
      <Dev lang={lang} />
      <Security lang={lang} />
      <FinalCta lang={lang} />
    </>
  );
}
