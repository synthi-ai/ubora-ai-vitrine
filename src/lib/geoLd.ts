// GEO JSON-LD builders — richer, entity-linked structured data that EXTENDS the
// SEO agent's src/lib/seo.ts. Everything is plain objects (no dependencies) and
// compatible with Next.js static export. Render with the existing
// <JsonLd data={...} /> component (accepts one object or an array).
//
// INTEGRATION NOTE: this module imports PAGE_SEGMENT/types from './site' and a
// few brand constants from './seo'. It does NOT reuse seo.ts's pageUrl()/SITE_URL
// for product URLs, because of the two-domain entity model:
//
//   - COMPANY  SYNTHI-AI (Organization)  ->  https://synthi-ai.com   (= seo.ts SITE_URL)
//   - PRODUCT  Ubora-AI (site + app)     ->  https://ubora-ai.synthi-ai.com  (PRODUCT_URL below)
//
// All page/WebSite/Product URLs here use PRODUCT_URL. Only the SYNTHI-AI
// Organization keeps the company domain. The two entities stay distinct but
// linked via @id (publisher / manufacturer / isPartOf -> ORG_ID).
//
// The GEO builders below are AUTHORITATIVE and supersede the SEO baseline's
// organizationLd / webSiteLd / softwareApplicationLd: when you adopt geoLd, call
// geoGraph() in the root layout INSTEAD of the SEO baseline Organization +
// WebSite, to avoid two competing @id'd entities (see INTEGRATION.md).

import { PAGE_SEGMENT, type Lang, type PageKey } from './site';
import { SITE_NAME, PARENT_NAME, CONTACT_EMAIL } from './seo';

// Company domain (SYNTHI-AI Organization only).
const COMPANY_URL = 'https://synthi-ai.com';
// Product site domain (Ubora-AI pages, WebSite, SoftwareApplication/Product).
export const PRODUCT_URL = 'https://ubora-ai.synthi-ai.com';

// --- Stable @id anchors. One graph: SYNTHI-AI (org) -> Ubora-AI (product). -----
// Org @id lives on the company domain; product/website @ids on the product domain.
export const ORG_ID = `${COMPANY_URL}/#organization`;
export const WEBSITE_ID = `${PRODUCT_URL}/#website`;
export const PRODUCT_ID = `${PRODUCT_URL}/#ubora-ai`;

const HREFLANG: Record<Lang, string> = { fr: 'fr-FR', en: 'en-US' };
const fr = (lang: Lang) => lang === 'fr';

/** Absolute, trailing-slash product-site URL for a (lang, page) pair. */
export function productUrl(lang: Lang, page: PageKey): string {
  const seg = PAGE_SEGMENT[page];
  return seg ? `${PRODUCT_URL}/${lang}/${seg}/` : `${PRODUCT_URL}/${lang}/`;
}

// TODO(orchestrator): fill with SYNTHI-AI's REAL, verified public profiles.
// sameAs is the single strongest signal for entity resolution in AI engines —
// every URL here must be an official, live profile or it will hurt trust.
// Leave empty until confirmed; do NOT invent profiles.
const SAME_AS: string[] = [
  // 'https://www.linkedin.com/company/synthi-ai',
  // 'https://github.com/synthi-ai',
  // 'https://x.com/synthiai',
];

const KNOWS_ABOUT_EN = [
  'Document AI',
  'Intelligent document processing (IDP)',
  'Optical character recognition (OCR)',
  'Handwriting recognition',
  'Electronic document management (DMS)',
  'Intelligent archiving and records retention',
  'Knowledge bases and semantic search',
  'AI agents for compliance and completeness checks',
  'Sovereign and on-premise large language models',
  'KYC and AML compliance for banking',
  'Structured data extraction and database integration',
];
const KNOWS_ABOUT_FR = [
  'IA documentaire',
  'Traitement intelligent des documents (IDP)',
  'Reconnaissance optique de caractères (OCR)',
  'Reconnaissance de l’écriture manuscrite',
  'Gestion électronique des documents (GED)',
  'Archivage intelligent et durées de conservation',
  'Bases de connaissances et recherche sémantique',
  'Agents IA de conformité et de complétude',
  'LLM souverains et sur site',
  'Conformité KYC et LCB-FT pour la banque',
  'Extraction de données structurées et intégration en base',
];

const AREA_SERVED = [
  { '@type': 'Place', name: 'Africa' },
  { '@type': 'Place', name: 'Cameroon' },
  { '@type': 'Place', name: "Côte d'Ivoire" },
  // Primary market is African institutions; add specific countries as confirmed.
];

// --- Organization: SYNTHI-AI -------------------------------------------------
export function organizationLd(lang: Lang) {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: PARENT_NAME,
    alternateName: 'Synthi-AI',
    url: COMPANY_URL,
    logo: {
      '@type': 'ImageObject',
      '@id': `${COMPANY_URL}/#logo`,
      url: `${PRODUCT_URL}/favicon.ico`, // served from the product site (public/favicon.ico)
    },
    description: fr(lang)
      ? 'SYNTHI-AI conçoit et opère Ubora-AI, l’infrastructure d’IA documentaire des institutions, et son LLM souverain.'
      : 'SYNTHI-AI builds and operates Ubora-AI, the document-AI infrastructure for institutions, and its sovereign LLM.',
    email: CONTACT_EMAIL,
    knowsAbout: fr(lang) ? KNOWS_ABOUT_FR : KNOWS_ABOUT_EN,
    areaServed: AREA_SERVED,
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
    makesOffer: { '@type': 'Offer', itemOffered: { '@id': PRODUCT_ID } },
    contactPoint: {
      '@type': 'ContactPoint',
      email: CONTACT_EMAIL,
      contactType: fr(lang) ? 'service commercial' : 'sales',
      availableLanguage: ['French', 'English'],
    },
  };
}

// --- WebSite (with SearchAction pointing at the client-side search) ----------
// NOTE: the live app has an in-page knowledge-base search demo, not a global
// query endpoint. The SearchAction is OPTIONAL; include only if a real
// ?q= search route exists. Default export below omits it to avoid a dead target.
export function webSiteLd(lang: Lang, opts?: { searchUrlTemplate?: string }) {
  const base = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    alternateName: `${SITE_NAME} — ${PARENT_NAME}`,
    url: PRODUCT_URL,
    inLanguage: HREFLANG[lang],
    publisher: { '@id': ORG_ID },
    about: { '@id': PRODUCT_ID },
  };
  if (!opts?.searchUrlTemplate) return base;
  return {
    ...base,
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: opts.searchUrlTemplate },
      'query-input': 'required name=search_term_string',
    },
  };
}

// --- SoftwareApplication / Product: Ubora-AI ---------------------------------
// Dual-signal: typed as both SoftwareApplication and Product so AI engines and
// Google's knowledge graph resolve the product entity either way.
const FEATURE_LIST_EN = [
  'Intelligent archiving with fingerprint and timestamp (evidential value)',
  'Document management (DMS): versions, access rights, approval and e-signature workflows',
  'Intelligent document processing (IDP): multilingual OCR, handwriting, tables, stamps, confidence scoring, human review',
  'Knowledge base: semantic index, entity graph, plain-language questions, sourced answers',
  'AI agents: file completeness, compliance checks, summaries, automatic routing',
  'Sovereign LLM: on-premise or sovereign cloud, no data to third parties',
  'Structured storage: generated schemas, multi-engine writes, continuous sync',
];
const FEATURE_LIST_FR = [
  'Archivage intelligent avec empreinte et horodatage (valeur probante)',
  'GED : versions, droits d’accès, circuits de validation et signature électronique',
  'IDP : OCR multilingue, manuscrit, tableaux, tampons, score de confiance, revue humaine',
  'Base de connaissances : index sémantique, graphe d’entités, questions en langage naturel, réponses sourcées',
  'Agents IA : complétude des dossiers, contrôle de conformité, synthèses, routage automatique',
  'LLM souverain : sur site ou cloud souverain, aucune donnée vers un tiers',
  'Stockage structuré : schémas générés, écriture multi-moteurs, synchronisation continue',
];

export function softwareApplicationLd(lang: Lang) {
  const f = fr(lang);
  return {
    '@type': ['SoftwareApplication', 'Product'],
    '@id': PRODUCT_ID,
    name: SITE_NAME,
    url: PRODUCT_URL + (f ? '/fr/' : '/en/'),
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: f ? 'IA documentaire' : 'Document AI',
    operatingSystem: f ? 'Cloud, cloud souverain, sur site' : 'Cloud, sovereign cloud, on-premise',
    description: f
      ? 'Ubora-AI est une plateforme d’IA documentaire, un produit de SYNTHI-AI, qui capture chaque document, le comprend, l’archive avec sa preuve et écrit ses données dans les bases de votre choix.'
      : 'Ubora-AI is a document-AI platform, a product of SYNTHI-AI, that captures every document, understands it, archives it with proof and writes its data to the databases you choose.',
    // Entity links: product <-> company.
    brand: { '@id': ORG_ID },
    manufacturer: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
    featureList: f ? FEATURE_LIST_FR : FEATURE_LIST_EN,
    inLanguage: ['fr', 'en'],
    audience: {
      '@type': 'BusinessAudience',
      name: f
        ? 'Institutions africaines : banques, assurances, microfinance, administrations, logistique et douanes, santé, PME, justice'
        : 'African institutions: banks, insurers, microfinance, public sector, logistics and customs, healthcare, SMEs, justice',
    },
    offers: offersLd(lang),
  };
}

// Pricing tiers -> offers (kept in sync with T[lang].tiers in src/data/ubora.ts).
export function offersLd(lang: Lang) {
  const f = fr(lang);
  const tiers = f
    ? [
        ['Découverte', '0', 'Pour tester Ubora-AI sur vos propres documents.'],
        ['Croissance', null, 'À l’usage, facturation à la page.'],
        ['Entreprise', null, 'Sur devis. Hébergement dédié ou sur site, SSO, SLA.'],
      ]
    : [
        ['Starter', '0', 'To try Ubora-AI on your own documents.'],
        ['Growth', null, 'Pay as you go, per-page billing.'],
        ['Enterprise', null, 'Custom quote. Dedicated or on-premise hosting, SSO, SLA.'],
      ];
  return tiers.map(([name, price, desc]) =>
    price !== null
      ? {
          '@type': 'Offer',
          name,
          description: desc,
          price,
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
        }
      : {
          '@type': 'Offer',
          name,
          description: desc,
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'EUR',
            // Usage-based / on-quote: no fixed price advertised.
          },
        },
  );
}

// --- The combined entity graph (call ONCE, e.g. in the root [lang] layout) ---
// Emits Organization + WebSite + SoftwareApplication/Product as a single @graph
// so every @id reference resolves inside one document.
export function geoGraph(lang: Lang, opts?: { searchUrlTemplate?: string }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationLd(lang), webSiteLd(lang, opts), softwareApplicationLd(lang)],
  };
}

// --- BreadcrumbList ----------------------------------------------------------
export function breadcrumbLd(lang: Lang, page: PageKey, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: productUrl(lang, 'home') },
      { '@type': 'ListItem', position: 2, name, item: productUrl(lang, page) },
    ],
  };
}

// --- FAQPage / QAPage --------------------------------------------------------
export function faqLd(pairs: [string, string][], lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: HREFLANG[lang],
    about: { '@id': PRODUCT_ID },
    mainEntity: pairs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

/** QAPage for a single, headline question/answer (e.g. the home sovereign-LLM demo). */
export function qaLd(lang: Lang, question: string, answer: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'QAPage',
    inLanguage: HREFLANG[lang],
    mainEntity: {
      '@type': 'Question',
      name: question,
      url,
      answerCount: 1,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    },
  };
}

// --- HowTo (deploy / journey step sequences) ---------------------------------
/** steps: [name, text] pairs. Use for the justice & finance journeys (CASES[lang][*].steps). */
export function howToLd(lang: Lang, name: string, description: string, steps: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    inLanguage: HREFLANG[lang],
    name,
    description,
    about: { '@id': PRODUCT_ID },
    step: steps.map(([stepName, text], i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: stepName,
      text,
    })),
  };
}

// --- TechArticle (platform / security deep pages) ----------------------------
export function techArticleLd(
  lang: Lang,
  page: PageKey,
  headline: string,
  description: string,
) {
  const url = productUrl(lang, page);
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    inLanguage: HREFLANG[lang],
    headline,
    description,
    mainEntityOfPage: url,
    url,
    about: { '@id': PRODUCT_ID },
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

// --- Convenience: build the right per-page array for a page ------------------
// The orchestrator can call this in each page.tsx and pass it to <JsonLd>.
// It returns an array ready to spread; the root layout already emits geoGraph().
export function pageGraph(
  lang: Lang,
  page: PageKey,
  opts: {
    breadcrumbName?: string;
    faq?: [string, string][];
    howTo?: { name: string; description: string; steps: [string, string][] };
    techArticle?: { headline: string; description: string };
    qa?: { question: string; answer: string };
  } = {},
) {
  const out: object[] = [];
  if (page !== 'home' && opts.breadcrumbName) {
    out.push(breadcrumbLd(lang, page, opts.breadcrumbName));
  }
  if (opts.faq) out.push(faqLd(opts.faq, lang));
  if (opts.qa) out.push(qaLd(lang, opts.qa.question, opts.qa.answer, productUrl(lang, page)));
  if (opts.howTo) out.push(howToLd(lang, opts.howTo.name, opts.howTo.description, opts.howTo.steps));
  if (opts.techArticle) {
    out.push(techArticleLd(lang, page, opts.techArticle.headline, opts.techArticle.description));
  }
  return out;
}

// Re-export the segment map consumer convenience.
export { PAGE_SEGMENT };
