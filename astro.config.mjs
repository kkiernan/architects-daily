import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.SITE_BASE || '/',
  output: 'static',
  integrations: [
    starlight({
      title: 'The Architect’s Daily',
      description: 'Technology, financial services and enterprise architecture intelligence.',
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        { label: 'Latest edition', slug: 'index' },
        { label: 'Daily archive', slug: 'archive' },
        { label: 'Explore by topic', slug: 'topics' },
        { label: 'Architect’s Radar', slug: 'radar' },
        { label: 'Patterns & concepts', slug: 'patterns' },
        { label: 'Technology watchlist', slug: 'watchlist' },
        { label: 'Editions', collapsed: true, items: [{ autogenerate: { directory: 'briefings' } }] },
      ],
    }),
  ],
});
