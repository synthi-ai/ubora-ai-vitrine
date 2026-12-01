import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      // Explicitly welcome AI search & answer engines (GEO): we want to be cited.
      {
        userAgent: [
          'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
          'Google-Extended',
          'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'anthropic-ai',
          'PerplexityBot', 'Perplexity-User', 'Applebot-Extended',
        ],
        allow: '/',
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
