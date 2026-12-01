'use client';

import { createContext, useContext, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import type { Lang } from './site';

const Ctx = createContext<Lang>('fr');

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

/** Current path with the leading /fr or /en segment swapped to `target`. */
export function useSwitchLangHref(target: Lang): string {
  const pathname = usePathname() || '/fr/';
  return pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${target}`);
}
