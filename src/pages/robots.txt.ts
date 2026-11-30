import type { APIRoute } from 'astro';
import cliente from '../data/cliente.json';

const userAgents = [
  '*',
  'OAI-SearchBot',
  'GPTBot',
  'ClaudeBot',
  'PerplexityBot',
  'Google-Extended',
];

export const GET: APIRoute = () => {
  const baseUrl = cliente.seo.url_site.replace(/\/$/, '');
  const rules = userAgents.map((agent) => `User-agent: ${agent}\nAllow: /`).join('\n\n');
  const body = `${rules}\n\nSitemap: ${baseUrl}/sitemap-index.xml\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
