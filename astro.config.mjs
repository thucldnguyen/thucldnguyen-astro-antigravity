// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import { rehypeLazyImg } from './src/utils/rehype-lazy-img.ts';

import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import netlify from '@astrojs/netlify';
import keystatic from '@keystatic/astro';

// https://astro.build/config
export default defineConfig({
  site: 'https://thucldnguyen.com',
  output: 'static', // Static by default, Keystatic routes handled by adapter
  integrations: [
    mdx(),
    sitemap({
      customPages: ['https://thucldnguyen.com/game/mira-adventures/'],
      filter: (page) => !page.endsWith(".md") && !page.includes("search-index.json"),
    }),
    react(),
    markdoc(),
    keystatic(),
  ],

  markdown: {
    processor: unified({ rehypePlugins: [rehypeLazyImg] }),
  },

  // Preserve the Astro 5 output's existing whitespace behavior.
  compressHTML: true,
  prefetch: true,

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: netlify({
    imageCDN: false, // Disable Netlify Image CDN, let Astro handle image optimization
    // Keep local dev stable for E2E and regular development by avoiding
    // Netlify dev feature emulation that can cause runtime/image middleware errors.
    devFeatures: {
      images: false,
      environmentVariables: false,
      edgeFunctions: false,
    },
  }),
});
