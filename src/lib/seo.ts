// Centralised SEO / GEO helpers — metadata, canonical/hreflang alternates,
// Open Graph + Twitter, and JSON-LD builders. Shared across all 9 pages so the
// per-page files only declare their title/description + page key.

import type { Metadata } from 'next';
import { PAGE_SEGMENT, type Lang, type PageKey } from './site';

/**
 * Domain model:
 *  - Product site (Ubora-AI)  → https://ubora-ai.synthi-ai.com  (this deployment / CNAME)
 *  - Company (SYNTHI-AI)       → https://synthi-ai.com           (parent entity only)
 * All page URLs, canonicals, hreflang, OG, sitemap, robots and the Ubora-AI
 * product/WebSite JSON-LD use SITE_URL. Only the SYNTHI-AI Organization uses COMPANY_URL.
 */
export const SITE_URL = 'https://ubora-ai.synthi-ai.com';
export const COMPANY_URL = 'https://synthi-ai.com';
export const SITE_NAME = 'Ubora-AI';
export const PARENT_NAME = 'SYNTHI-AI';
export const OG_IMAGE = '/og.png';
export const CONTACT_EMAIL = 'contact@synthi-ai.com';

export const OG_LOCALE: Record<Lang, string> = { fr: 'fr_FR', en: 'en_US' };
const HREFLANG: Record<Lang, string> = { fr: 'fr-FR', en: 'en-US' };

/** Absolute, trailing-slash URL for a (lang, page) pair. */
export function pageUrl(lang: Lang, page: PageKey): string {
  const seg = PAGE_SEGMENT[page];
  return seg ? `${SITE_URL}/${lang}/${seg}/` : `${SITE_URL}/${lang}/`;
}

/** canonical + hreflang language alternates (x-default → fr). */
export function alternates(lang: Lang, page: PageKey): NonNullable<Metadata['alternates']> {
  return {
    canonical: pageUrl(lang, page),
    languages: {
      [HREFLANG.fr]: pageUrl('fr', page),
      [HREFLANG.en]: pageUrl('en', page),
      'x-default': pageUrl('fr', page),
    },
  };
}

export type SeoInput = {
  lang: Lang;
  page: PageKey;
  title: string;
  description: string;
  /** Omit on home so the root template default title is used verbatim. */
  absoluteTitle?: boolean;
};

/** Build a complete, per-locale Metadata object for a page. */
export function buildMetadata({ lang, page, title, description, absoluteTitle }: SeoInput): Metadata {
  const url = pageUrl(lang, page);
  const other: Lang = lang === 'fr' ? 'en' : 'fr';

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alternates(lang, page),
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
      alternateLocale: [OG_LOCALE[other]],
      title,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${SITE_NAME} — ${PARENT_NAME}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

// ----------------------------------------------------------------------------
// JSON-LD builders (server-rendered). Each returns a plain object; render it
// with <script type="application/ld+json"> and JSON.stringify.
// ----------------------------------------------------------------------------

// Company Organization is identified on its own domain; the product WebSite on the product domain.
const ORG_ID = `${COMPANY_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** SYNTHI-AI company Organization. */
export function organizationLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: PARENT_NAME,
    alternateName: 'Synthi-AI',
    url: COMPANY_URL,
    logo: `${SITE_URL}/favicon.ico`,
    description:
      lang === 'fr'
        ? 'SYNTHI-AI conçoit Ubora-AI, l’infrastructure d’IA documentaire des institutions.'
        : 'SYNTHI-AI builds Ubora-AI, the document-AI infrastructure for institutions.',
    contactPoint: {
      '@type': 'ContactPoint',
      email: CONTACT_EMAIL,
      contactType: lang === 'fr' ? 'service commercial' : 'sales',
      availableLanguage: ['French', 'English'],
    },
  };
}

/** WebSite entity, published by SYNTHI-AI. */
export function webSiteLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: HREFLANG[lang],
    publisher: { '@id': ORG_ID },
  };
}

/** Ubora-AI as a SoftwareApplication, a product of SYNTHI-AI. */
export function softwareApplicationLd(lang: Lang, description: string, url: string) {
  const fr = lang === 'fr';
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    url,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: fr ? 'IA documentaire' : 'Document AI',
    operatingSystem: fr ? 'Cloud, cloud souverain, sur site' : 'Cloud, sovereign cloud, on-premise',
    description,
    brand: { '@type': 'Organization', name: PARENT_NAME },
    manufacturer: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
      description: fr
        ? 'Offre Découverte gratuite ; facturation à la page ; offre Entreprise sur devis.'
        : 'Free Starter tier; per-page billing; custom Enterprise plan.',
    },
  };
}

/** BreadcrumbList for a non-home page. */
export function breadcrumbLd(lang: Lang, page: PageKey, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ubora-AI', item: pageUrl(lang, 'home') },
      { '@type': 'ListItem', position: 2, name, item: pageUrl(lang, page) },
    ],
  };
}

/** FAQPage from [question, answer] pairs. */
export function faqLd(pairs: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pairs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

/** Render one or more JSON-LD objects into a string for a <script> tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data);
}

// ----------------------------------------------------------------------------
// Per-page, per-locale title + description. Copy drawn from src/data/ubora.ts
// where sensible, with the "a product of SYNTHI-AI" relationship reinforced.
// Home uses `absolute: true` to keep the root template default title.
// ----------------------------------------------------------------------------

type Copy = { title: string; description: string };

export const PAGE_SEO: Record<Exclude<PageKey, 'home'>, Record<Lang, Copy>> = {
  platform: {
    fr: {
      title: 'Plateforme — Six couches, un flux continu',
      description:
        "La plateforme Ubora-AI, un produit de SYNTHI-AI : capture, archivage, IDP, base de connaissances, agents IA et stockage structuré. Chaque document traverse une même chaîne, de la capture à la recherche.",
    },
    en: {
      title: 'Platform — Six layers, one continuous flow',
      description:
        'The Ubora-AI platform, a product of SYNTHI-AI: capture, archiving, IDP, knowledge base, AI agents and structured storage. Every document flows through one chain, from capture to search.',
    },
  },
  justice: {
    fr: {
      title: 'Justice — Du premier procès-verbal à l’archive',
      description:
        "Ubora-AI (SYNTHI-AI) pour la justice : capture, structuration et archivage des actes, de la plainte à la jurisprudence. Chaque pièce devient retrouvable, dans toutes les juridictions.",
    },
    en: {
      title: 'Justice — From the first police report to the archive',
      description:
        'Ubora-AI (by SYNTHI-AI) for justice: capture, structure and archive case documents, from complaint to case law. Every document becomes findable, across every court.',
    },
  },
  finance: {
    fr: {
      title: 'Finance et banque — De l’ouverture de compte à l’archive',
      description:
        "Ubora-AI (SYNTHI-AI) pour la banque : KYC, instruction de crédit, garanties, conformité LCB-FT et archivage réglementaire. Chaque document lu, contrôlé et écrit dans vos systèmes.",
    },
    en: {
      title: 'Finance & banking — From account opening to the archive',
      description:
        'Ubora-AI (by SYNTHI-AI) for banking: KYC, loan review, collateral, AML compliance and regulatory archiving. Every document read, checked and written to your systems.',
    },
  },
  sectors: {
    fr: {
      title: 'Secteurs — Là où le papier coûte le plus cher',
      description:
        "Ubora-AI (SYNTHI-AI) pour les banques, assurances, microfinance, administrations, logistique et douanes, santé et PME. L’IA documentaire adaptée aux formats et langues du continent.",
    },
    en: {
      title: 'Industries — Where paper costs the most',
      description:
        'Ubora-AI (by SYNTHI-AI) for banking, insurance, microfinance, public sector, logistics and customs, healthcare and SMEs. Document AI built for the continent’s formats and languages.',
    },
  },
  dev: {
    fr: {
      title: 'Développeurs — Une requête, du JSON propre',
      description:
        "API REST documentée, webhooks et SDK Python et Node.js pour Ubora-AI (SYNTHI-AI). Un bac à sable gratuit pour intégrer l’IA documentaire sans risque.",
    },
    en: {
      title: 'Developers — One request, clean JSON',
      description:
        'Documented REST API, webhooks and Python and Node.js SDKs for Ubora-AI (by SYNTHI-AI). A free sandbox to integrate document AI without risk.',
    },
  },
  security: {
    fr: {
      title: 'Sécurité — Vos documents restent les vôtres',
      description:
        "Chiffrement, isolation par organisation, contrôle d’accès, traçabilité et déploiement cloud, souverain ou sur site. Ubora-AI (SYNTHI-AI) est conçu pour les documents les plus sensibles.",
    },
    en: {
      title: 'Security — Your documents stay yours',
      description:
        'Encryption, per-organisation isolation, access control, traceability and cloud, sovereign or on-premise deployment. Ubora-AI (by SYNTHI-AI) is built for the most sensitive documents.',
    },
  },
  pricing: {
    fr: {
      title: 'Tarifs — Payez pour les pages traitées',
      description:
        "Commencez gratuitement avec Ubora-AI (SYNTHI-AI), puis passez à l’échelle à l’usage. Offres Découverte, Croissance et Entreprise, avec déploiement dédié ou sur site.",
    },
    en: {
      title: 'Pricing — Pay for the pages you process',
      description:
        'Start free with Ubora-AI (by SYNTHI-AI), then scale as you go. Starter, Growth and Enterprise plans, with dedicated or on-premise deployment.',
    },
  },
  contact: {
    fr: {
      title: 'Demander une démo',
      description:
        "Dites-nous quels documents vous traitez. Nous vous montrons Ubora-AI (SYNTHI-AI) sur vos propres exemples. Contact : contact@synthi-ai.com.",
    },
    en: {
      title: 'Book a demo',
      description:
        'Tell us which documents you process. We will show you Ubora-AI (by SYNTHI-AI) on your own examples. Contact: contact@synthi-ai.com.',
    },
  },
};

/** Home title/description (absolute title → keeps the root template default). */
export const HOME_SEO: Record<Lang, Copy> = {
  fr: {
    title: "Ubora-AI — L'infrastructure documentaire des institutions",
    description:
      "Ubora-AI, un produit de SYNTHI-AI, capture chaque document, le comprend, l'archive avec sa preuve et écrit ses données dans les bases de votre choix. Archivage intelligent, GED, IDP, base de connaissances, agents IA et LLM souverain.",
  },
  en: {
    title: 'Ubora-AI — The document infrastructure for institutions',
    description:
      'Ubora-AI, a product of SYNTHI-AI, captures every document, understands it, archives it with proof and writes its data to the databases you choose. Intelligent archiving, document management, IDP, knowledge base, AI agents and a sovereign LLM.',
  },
};
