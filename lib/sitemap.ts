import { business } from '../content/business'
import { services } from '../content/services'
import { brands } from '../content/brands'
import { indexedCities } from '../content/cities'
import { projects } from '../content/projects'
import { landingPages } from '../content/landing-pages'
import { videos } from '../content/video-manifest'
import { videoPageMeta } from '../content/video-pages'
import { watchPath } from './video-paths'
import { indexableModelPages } from './model-quality'
import { indexableSymptomPages } from './symptom-quality'
import { symptomPath } from '../content/symptoms'
import { publishedPosts, postPath } from '../content/blog'
import { modelPath } from '../content/models'
import { assetUrl } from './cdn'
import { brandCityPages, brandCityPath } from './brand-city'
import { serviceCityCanonical, serviceCityPages, serviceCityPath } from './service-city'

/**
 * The sitemap, split by section behind an index at /sitemap.xml.
 *
 * ── WHY SPLIT ───────────────────────────────────────────────────────────────
 * Not for size: Google's limit is 50,000 URLs per file and this site has ~160.
 * It is for diagnosis. Search Console reports discovered-versus-indexed PER
 * SUBMITTED SITEMAP, so one flat file gives a single number that moves for
 * reasons nobody can see from the outside — which is the question that
 * prompted this: why 252 URLs one week and 159 the next. Split, the answer is
 * readable directly: 25 of 25 cities indexed, 40 of 43 model pages, 33 of 33
 * videos.
 *
 * The count moves because this lists what is INDEXABLE, which is a deliberate
 * set. A page carrying `noindex` must never appear here — Search Console flags
 * it and scripts/validate-meta.ts fails the build over it. The fall from ~252
 * to ~105 on 14 Sep was 176 thin city pages being withdrawn on purpose; the
 * climb back to ~160 is model pages and enriched cities arriving on merit.
 * Every city enriched from here re-enters cities.xml on the next build.
 *
 * ── ONE SOURCE OF TRUTH ─────────────────────────────────────────────────────
 * The index, the seven child sitemaps, validate:meta and the SEO snapshot all
 * read SECTIONS below. Nothing parses build output to discover what was
 * submitted, so the guard and the artifact cannot drift apart.
 *
 * Relative imports, not `@/`: the validators load this under plain tsx.
 */

export type SitemapVideo = {
  title: string
  thumbnail_loc: string
  description: string
  content_loc: string
  duration: number
  publication_date: string
}

export type SitemapEntry = {
  /** Absolute URL. */
  url: string
  changeFrequency: 'weekly' | 'monthly' | 'yearly'
  priority: number
  videos?: SitemapVideo[]
}

export type SitemapSection = {
  /** File name under /sitemaps/, including the .xml extension. */
  file: string
  /** What it holds. Written into the index as a comment. */
  label: string
  entries: () => SitemapEntry[]
}

const BASE = business.url

/**
 * XML text escaping.
 *
 * Video titles and descriptions are hand-written editorial copy, and a single
 * "&" in one of them makes the whole file invalid — Google rejects an invalid
 * sitemap outright rather than skipping the offending entry. Applied to every
 * text node rather than only the ones that look risky today.
 */
export const escapeXml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

/** Static routes that are not generated from a content collection. */
const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: '', priority: 1.0 },
  { path: '/services', priority: 0.9 },
  { path: '/brands', priority: 0.9 },
  { path: '/service-areas', priority: 0.8 },
  { path: '/testimonials', priority: 0.9 },
  { path: '/projects', priority: 0.9 },
  { path: '/repair-videos', priority: 0.8 },
  { path: '/emergency', priority: 0.95 },
  // Static HTML page in public/, served through the rewrite in netlify.toml.
  { path: '/samedaygaterepair', priority: 0.9 },
  // Indexable since 26 Oct 2026 at the site owner's request.
  { path: '/dfw-gate-repair', priority: 0.8 },
  // Also at the site owner's request (1 Jan 2027). Its title overlaps
  // /services/automatic-gate-repair, so if that service page loses position
  // after this is crawled, these two competing is the first thing to check.
  { path: '/local-gate-repair', priority: 0.8 },
  { path: '/faq', priority: 0.85 },
  { path: '/warranty', priority: 0.7 },
  { path: '/about', priority: 0.7 },
  { path: '/contact', priority: 0.8 },
  { path: '/privacy-policy', priority: 0.3 },
  { path: '/terms', priority: 0.3 },
]

export const SECTIONS: SitemapSection[] = [
  {
    file: 'pages.xml',
    label: 'Core pages and the indexable Google Ads landing pages',
    entries: () => [
      ...STATIC_ROUTES.map((r) => ({
        url: `${BASE}${r.path}`,
        changeFrequency: 'weekly' as const,
        priority: r.priority,
      })),
      // Only the landing pages that answer a genuinely model-specific query
      // rather than restating their brand page. The rest are served and remain
      // live Ads destinations, but carry `noindex, follow` — see `indexable`
      // in content/landing-pages.ts.
      ...landingPages
        .filter((p) => p.indexable)
        .map((p) => ({
          url: `${BASE}/${p.slug}`,
          changeFrequency: 'monthly' as const,
          priority: 0.8,
        })),
    ],
  },
  {
    file: 'services.xml',
    label: 'Service pages',
    entries: () =>
      services.map((s) => ({
        url: `${BASE}/services/${s.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.9,
      })),
  },
  {
    file: 'brands.xml',
    label: 'Operator brand pages',
    entries: () =>
      brands.map((b) => ({
        url: `${BASE}/brands/${b.slug}`,
        changeFrequency: 'monthly' as const,
        // FAAC, All-O-Matic and Ramset are uncontested in this market — they
        // get the higher crawl priority.
        priority: b.contested ? 0.8 : 0.9,
      })),
  },
  {
    file: 'models.xml',
    label: 'Operator model pages that clear the quality gate',
    entries: () =>
      // The rest are served `noindex` and deliberately absent — see
      // lib/model-quality.ts.
      indexableModelPages().map((m) => ({
        url: `${BASE}${modelPath(m)}`,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
  },
  {
    file: 'symptoms.xml',
    label: 'Symptom and fault diagnosis pages',
    entries: () => [
      {
        url: `${BASE}/gate-problems`,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      },
      // Section 4 of the client keyword list is 3,135 symptom keywords, which
      // is 33 patterns across 95 cities. These 20 pages own the 33 patterns;
      // the city half is carried by cities.xml and by the links between them.
      // Building 3,135 URLs would be the scaled-content abuse the brief
      // forbids. Pages that fail lib/symptom-quality.ts are absent here.
      ...indexableSymptomPages().map((p) => ({
        url: `${BASE}${symptomPath(p)}`,
        changeFrequency: 'monthly' as const,
        // Highest-intent terms on the site: someone searching "gate won't
        // close" is standing next to an open gate.
        priority: p.urgency === 'security' || p.urgency === 'safety' ? 0.9 : 0.8,
      })),
    ],
  },
  {
    file: 'blog.xml',
    label: 'Gate repair guides (published posts only)',
    // Empty until a post is published, and the index only appears with it:
    // draft and review posts are never built in production. See content/blog.
    entries: () =>
      publishedPosts.length === 0
        ? []
        : [
            { url: `${BASE}/blog`, changeFrequency: 'weekly' as const, priority: 0.6 },
            ...publishedPosts.map((p) => ({
              url: `${BASE}${postPath(p)}`,
              changeFrequency: 'monthly' as const,
              priority: 0.6,
            })),
          ],
  },
  {
    file: 'cities.xml',
    label: 'City pages carrying genuinely local content',
    entries: () => [
      ...indexedCities.map((c) => ({
        url: `${BASE}/gate-repair-${c.slug}-tx`,
        changeFrequency: 'monthly' as const,
        priority: c.tier === 1 ? 0.9 : 0.7,
      })),
      // Brand × city pages that clear the proof gate in lib/brand-city.ts.
      ...brandCityPages.map((p) => ({
        url: `${BASE}${brandCityPath(p)}`,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
      // The ones that answer for themselves.
      ...serviceCityPages
        .filter((p) => serviceCityCanonical(p) === serviceCityPath(p))
        .map((p) => ({
          url: `${BASE}${serviceCityPath(p)}`,
          changeFrequency: 'monthly' as const,
          priority: 0.8,
        })),
      // shortcut: the 40 deferring pages are listed here against Google's own
      // advice, purely to get them crawled. Delete this block once they have
      // consolidated — reverting is deleting it, nothing else.
      //
      // Excluding them on 21 Nov was right in principle: a page whose canonical
      // points elsewhere has no business being submitted as its own URL. The
      // side effect was that nothing was left telling Google to revisit them.
      // Measured 2 Dec through the URL Inspection API: 0 of 20 crawled since the
      // canonical shipped, 15 last crawled 3 Nov, and Google still naming each
      // page its own canonical. A canonical cannot consolidate a page Google
      // does not fetch, these pages carry no internal links any more, and their
      // crawl cadence was roughly monthly. A sitemap entry is the only standing
      // invitation available; Request Indexing is one-shot and had not landed.
      //
      // The cost, stated plainly: sitemap inclusion is itself a weak
      // canonicalisation hint, so these entries argue faintly for the wrong
      // page. rel=canonical is far stronger and should win, and GSC will report
      // them as "Alternate page with proper canonical tag", which is benign.
      // priority 0.1 keeps the request as quiet as a request can be.
      ...serviceCityPages
        .filter((p) => serviceCityCanonical(p) !== serviceCityPath(p))
        .map((p) => ({
          url: `${BASE}${serviceCityPath(p)}`,
          changeFrequency: 'weekly' as const,
          priority: 0.1,
        })),
    ],
  },
  {
    file: 'projects.xml',
    label: 'Case studies',
    entries: () =>
      projects.map((p) => ({
        url: `${BASE}/projects/${p.slug}`,
        changeFrequency: 'yearly' as const,
        priority: 0.8,
      })),
  },
  {
    file: 'videos.xml',
    label: 'Video watch pages, with their video entries',
    entries: () =>
      // One watch page per video. This is the only place a video is declared —
      // see content/video-pages.ts for why.
      videos.map((v) => ({
        url: `${BASE}${watchPath(v.slug)}`,
        changeFrequency: 'yearly' as const,
        priority: 0.6,
        videos: [
          {
            title: v.title,
            // Via assetUrl so that if the CDN is switched on, the sitemap
            // points at the same file the player and the VideoObject do.
            thumbnail_loc: assetUrl(`${v.poster}.jpg`),
            description: v.description,
            content_loc: assetUrl(v.src),
            duration: v.durationSeconds,
            publication_date: videoPageMeta(v.slug).uploadDate,
          },
        ],
      })),
  },
]

export const sectionPath = (file: string) => `/sitemaps/${file}`

export const sectionByFile = (file: string) => SECTIONS.find((s) => s.file === file)

/** Every URL submitted across all sections. What validate:meta checks against. */
export const allSitemapUrls = (): string[] => SECTIONS.flatMap((s) => s.entries().map((e) => e.url))

const VIDEO_NS = ' xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"'

/**
 * ── WHY THERE IS NO <lastmod> ───────────────────────────────────────────────
 * Every URL used to carry the build timestamp, so all 271 shared one value
 * that changed on every deploy whether or not the page had. Google discounts a
 * lastmod it cannot trust, and an always-identical one is the clearest way to
 * earn that. Measured on the live sitemaps 8 Oct 2026: one distinct value per
 * section, differing only in milliseconds.
 *
 * Omitting the tag is valid and says honestly that we do not track per-page
 * change dates: nothing in content/cities.ts, services.ts, brands.ts, models
 * or symptoms records when an entry last changed, and a file's git date would
 * mark all 96 cities as modified whenever one city is edited.
 *
 * `video:publication_date` below is unaffected — that is a real date, sourced
 * per clip in content/video-pages.ts.
 *
 * To bring lastmod back, give each entry a real date at the source rather than
 * deriving one here; a wrong date is worse than none.
 */
export function renderUrlset(entries: SitemapEntry[]): string {
  const hasVideo = entries.some((e) => e.videos?.length)

  const urls = entries.map((entry) => {
    // Tag order follows the sitemap-video/1.1 schema, which defines a
    // sequence: thumbnail_loc, then title, then description. Next's own
    // generator emitted them in object-key order, which put title first —
    // tolerated in practice, invalid against the XSD.
    const videoBlocks = (entry.videos ?? []).map((v) =>
      [
        '    <video:video>',
        `      <video:thumbnail_loc>${escapeXml(v.thumbnail_loc)}</video:thumbnail_loc>`,
        `      <video:title>${escapeXml(v.title)}</video:title>`,
        `      <video:description>${escapeXml(v.description)}</video:description>`,
        `      <video:content_loc>${escapeXml(v.content_loc)}</video:content_loc>`,
        `      <video:duration>${v.duration}</video:duration>`,
        `      <video:publication_date>${v.publication_date}</video:publication_date>`,
        '    </video:video>',
      ].join('\n'),
    )

    return [
      '  <url>',
      `    <loc>${escapeXml(entry.url)}</loc>`,
      `    <changefreq>${entry.changeFrequency}</changefreq>`,
      `    <priority>${entry.priority}</priority>`,
      ...videoBlocks,
      '  </url>',
    ].join('\n')
  })

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${hasVideo ? VIDEO_NS : ''}>`,
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

export function renderIndex(): string {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    // A section with no URLs (blog.xml before the first post) is left out of
    // the index rather than submitted empty, which Search Console flags.
    ...SECTIONS.filter((section) => section.entries().length > 0).map((section) =>
      [
        `  <!-- ${section.label} -->`,
        '  <sitemap>',
        `    <loc>${escapeXml(`${BASE}${sectionPath(section.file)}`)}</loc>`,
        '  </sitemap>',
      ].join('\n'),
    ),
    '</sitemapindex>',
    '',
  ].join('\n')
}
