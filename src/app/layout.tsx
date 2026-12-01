import './globals.css';
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { ThemeProvider, THEME_SCRIPT } from '@/lib/theme';

export const metadata: Metadata = {
  metadataBase: new URL('https://ubora-ai.synthi-ai.com'),
  title: {
    default: "Ubora-AI — L'infrastructure documentaire des institutions",
    template: '%s — Ubora-AI',
  },
  description:
    "Ubora-AI, un produit de SYNTHI-AI, capture chaque document, le comprend, l'archive avec sa preuve et écrit ses données dans les bases de votre choix. Archivage intelligent, GED, IDP, base de connaissances, agents IA et LLM souverain.",
  applicationName: 'Ubora-AI',
  icons: { icon: '/favicon.ico' },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
