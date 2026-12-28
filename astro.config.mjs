// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { slug } from './src/scripts/slug.mjs';

/* lastmod on every sitemap URL, each from a real edit date, never the build
   time (a build timestamp on every URL told crawlers that everything changed
   on every deploy, which teaches them to ignore the field).

   Case studies: the case's own dateModified front matter (per locale, keyed
   "<locale>/<slug>"), else the last git commit of its markdown file.
   Home, /work, /about, /contact: the last git commit of the files that make
   the page (its .astro source plus the shared copy in ui.ts); home and /work
   also list the cases, so they take the newest case date when that is later.
   Git dates need full history: the deploy workflow checks out with
   fetch-depth 0, otherwise every file would report the latest commit. */
const gitDate = (...files) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], {
      cwd: new URL('.', import.meta.url),
      encoding: 'utf8',
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
};
const latest = (...dates) => dates.filter(Boolean).sort().pop() ?? null;

const caseDates = Object.fromEntries(
  ['en', 'nl', 'es'].flatMap((loc) => {
    const dir = new URL(`./src/content/work/${loc}/`, import.meta.url);
    return readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .map((f) => {
        const m = readFileSync(new URL(f, dir), 'utf8').match(/^dateModified:\s*"?(\d{4}-\d{2}-\d{2})"?/m);
        return [`${loc}/${f.replace(/\.md$/, '')}`, m ? m[1] : gitDate(`src/content/work/${loc}/${f}`)];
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

/* Static pages: source files per page, and whether the page lists the cases */
const pageSources = {
  '': { files: ['src/pages/index.astro', 'src/components/WorkIndex.astro'], cases: true },
  'work/': { files: ['src/pages/work/index.astro', 'src/components/WorkIndex.astro'], cases: true },
  'about/': { files: ['src/pages/about.astro'], cases: false },
  'contact/': { files: ['src/pages/contact.astro'], cases: false },
  'services/': { files: ['src/pages/services.astro'], cases: false },
  'faq/': { files: ['src/pages/faq.astro'], cases: false },
};
const newestCase = (loc) =>
  latest(
    ...Object.entries(caseDates)
      .filter(([k]) => k.startsWith(`${loc}/`) && !hiddenSlugs.has(k.split('/')[1]))
      .map(([, d]) => d)
  );
const pageDate = (loc, path) => {
  const src = pageSources[path];
  if (!src) return null;
  return latest(gitDate(...src.files, 'src/i18n/ui.ts'), src.cases ? newestCase(loc) : null);
};

/* Old Framer URLs, still linked or indexed elsewhere. Astro writes each as a
   static page with a meta refresh, a canonical to the target and noindex
   (GitHub Pages cannot send real 301s). Cases the new site no longer carries
   land on the work index. */
const framerRedirects = {
  '/about-me': '/about/',
  '/work/evvo-old': '/work/evvo/',
  '/work/redesign-airbnb-old': '/work/airbnb/',
  '/work/shelly-old': '/work/shelly/',
  '/work/urbiqo-old': '/work/urbiqo/',
  '/work/urbiqo-ds': '/work/urbiqo/',
  '/work/coink': '/work/',
  '/work/gigi-tours': '/work/',
  '/work/lowgo': '/work/',
  '/work/mundo-patron': '/work/',
};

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
  redirects: framerRedirects,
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
        !page.includes('/p/') &&
        ![...hiddenSlugs].some((s) => page.includes(`/work/${s}/`)),
      serialize(item) {
        const m = item.url.match(/^https:\/\/wittywolf\.design\/(?:(nl|es)\/)?(.*)$/);
        const loc = m?.[1] || 'en';
        const path = m?.[2] ?? '';
        const c = path.match(/^work\/([^/]+)\/$/);
        const date = c ? caseDates[`${loc}/${c[1]}`] : pageDate(loc, path);
        if (date) item.lastmod = date;
        else delete item.lastmod;
        /* x-default: the English page, matching the <link> in Base.astro */
        const en = item.links?.find((l) => l.lang === 'en');
        if (en && !item.links.some((l) => l.lang === 'x-default')) {
          item.links.push({ lang: 'x-default', url: en.url });
        }
        return item;
      },
    }),
  ],
});
