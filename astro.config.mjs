// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { slug } from './src/scripts/slug.mjs';

/* Real lastmod per case study, read from each case's own dateModified front
   matter (per locale, keyed "<locale>/<slug>"). Pages without a date of their
   own (home, /work, /about, /contact) get no lastmod at all: a build
   timestamp on every URL told crawlers that everything changed on every
   deploy, which teaches them to ignore the field. */
const caseDates = Object.fromEntries(
  ['en', 'nl', 'es'].flatMap((loc) => {
    const dir = new URL(`./src/content/work/${loc}/`, import.meta.url);
    return readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => {
        const m = readFileSync(new URL(f, dir), 'utf8').match(/^dateModified:\s*"?(\d{4}-\d{2}-\d{2})"?/m);
        return [`${loc}/${f.replace(/\.md$/, '')}`, m ? m[1] : null];
      });
  })
);

/* Hidden cases (front matter hidden: true): reachable by URL only, so they
   never go into the sitemap. Read from the en files, the only locale a
   hidden case is required to have. */
const hiddenSlugs = new Set(
  readdirSync(new URL('./src/content/work/en/', import.meta.url))
    .filter((f) => f.endsWith('.md'))
    .filter((f) => /^hidden:\s*true\s*$/m.test(
      readFileSync(new URL(`./src/content/work/en/${f}`, import.meta.url), 'utf8')
    ))
    .map((f) => f.replace(/\.md$/, ''))
);

/* Stamp a stable id onto every <p class="note"> in case-study markdown, keyed
   off its text via the shared slug(). This runs at build so the section-index
   anchors resolve even with JavaScript disabled; the runtime scroll-spy re-uses
   the same slug() and so always points at these exact ids. Only .note elements
   are touched, so the rest of the markdown is left alone.

   The notes are authored as inline HTML, which Astro carries through as raw
   string nodes (not parsed elements, so there is no tagName to match) — so we
   rewrite the raw string. An element branch is kept in case that ever changes. */
function rehypeNoteIds() {
  const text = (node) =>
    node.type === 'text'
      ? node.value
      : (node.children || []).map(text).join('');
  const addId = (open, inner) =>
    /\bid=/.test(open) ? null : slug(inner.replace(/<[^>]*>/g, ''));
  const visit = (node) => {
    if (node.type === 'raw' && node.value.includes('class="note"')) {
      node.value = node.value.replace(
        /(<p\b[^>]*class="note"[^>]*>)([\s\S]*?)<\/p>/g,
        (full, open, inner) => {
          const id = addId(open, inner);
          return id ? full.replace(open, open.replace(/>$/, ` id="${id}">`)) : full;
        }
      );
    }
    const cls = [].concat(node.properties?.className || []);
    if (node.type === 'element' && node.tagName === 'p' && cls.includes('note')) {
      node.properties = node.properties || {};
      if (!node.properties.id) node.properties.id = slug(text(node));
    }
    (node.children || []).forEach(visit);
  };
  return (tree) => visit(tree);
}

// https://astro.build/config
export default defineConfig({
  site: 'https://wittywolf.design',
  /* Built-in i18n routing. English stays at the root, Dutch and Spanish get
     prefixes; a fourth locale is one entry here plus content, never a
     rebuild. No geolocation anywhere: the language offer reads the
     browser's own language, client-side, and only ever offers. */
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'nl', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  markdown: {
    rehypePlugins: [rehypeNoteIds],
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', nl: 'nl', es: 'es' },
      },
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/clients/') &&
        ![...hiddenSlugs].some((s) => page.includes(`/work/${s}/`)),
      serialize(item) {
        const m = item.url.match(/^https:\/\/wittywolf\.design\/(?:(nl|es)\/)?work\/([^/]+)\/$/);
        const date = m ? caseDates[`${m[1] || 'en'}/${m[2]}`] : null;
        if (date) item.lastmod = date;
        else delete item.lastmod;
        return item;
      },
    }),
  ],
});
