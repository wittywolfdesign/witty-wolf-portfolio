import { defineCollection, z } from "astro:content";

const work = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),          // short internal title / card heading
    client: z.string(),         // brand name
    tagline: z.string(),        // the punchy one-liner from the card
    summary: z.string(),        // supporting line
    year: z.string(),
    publishDate: z.string(), // ISO date (YYYY-MM-DD) this case study went live on the site
    dateModified: z.string(), // ISO date (YYYY-MM-DD) of the last substantive edit
    role: z.string(),
    discipline: z.array(z.string()),
    thumb: z.string(),          // /thumbs/xyz.svg
    accent: z.string(),         // card background colour
    ink: z.string().default("#ffffff"), // card text colour
    order: z.number(),
    featured: z.boolean().default(true),
    status: z.enum(["published", "draft"]).default("published"),
    /* hidden: the page builds and is reachable by its URL, but it is left out
       of every list (home, /work, next-case ring, sitemap, llms.txt, schema),
       carries noindex, nofollow and no hreflang alternates. Do NOT add it to
       robots.txt: a Disallow line would advertise the URL. To make a hidden
       case public: set hidden to false and add its nl/ and es/ files. */
    hidden: z.boolean().default(false),
    /* optional extras, used by human-office first; other cases leave them out */
    clientLocation: z.string().optional(),  // shown after the client in the kicker
    duration: z.string().optional(),        // extra case-meta rows, render only when set
    projectStatus: z.string().optional(),
    audience: z.string().optional(),
    liveLabel: z.string().optional(),       // overrides T.caseUi.liveCta for this case
    liveUrl: z.string().url().optional(), // staging/production URL for the "See it live" CTA
    // optional structured case-study data
    context: z.string().optional(),
    problem: z.string().optional(),
    outcome: z.string().optional(),
    metrics: z
      .array(z.object({ value: z.string(), label: z.string() }))
      .optional(),
  }),
});

export const collections = { work };
