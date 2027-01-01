/**
 * Title, description and share-tag guard. Runs against the BUILD OUTPUT, not
 * the source, because that is the only place the layout's title template, the
 * `absolute` overrides, Next's shallow metadata merge and every interpolated
 * city name have actually been resolved.
 *
 * Why it exists: on 6 Sep 2026 an audit measured 192 of 241 templated pages
 * with titles over 60 characters and 138 with descriptions under 120. Not one
 * of those was a typo — every template was written to fit the input it was
 * drafted against, and the site then generated 190 city pages whose names range
 * from "Anna" to "North Richland Hills". The failure is invisible in the source
 * and obvious in the output, so it gets checked in the output.
 *
 * The share-tag checks were added 13 Sep 2026 for the same reason. Every page
 * had been declaring the homepage as its og:url, and the fix for that briefly
 * stripped og:image from 252 of 253 pages — both invisible in the source, both
 * one grep away in the build.
 *
 *   npm run build && npm run validate:meta
 */

import fs from 'fs'
import path from 'path'
import { business } from '../content/business'
import { DESCRIPTION_MAX } from '../lib/seo'
import { SECTIONS } from '../lib/sitemap'

const TITLE_MAX = 62 // 60 plus two characters of slack for a long city name
const DESCRIPTION_MIN = 110

const ROOT = '.next/server/app'

if (!fs.existsSync(ROOT)) {
  console.error(`✗ No build output at ${ROOT}. Run "npm run build" first.`)
  process.exit(1)
}

const files: string[] = []
;(function walk(dir: string) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (entry.name.endsWith('.html')) files.push(full)
  }
})(ROOT)

const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')

type Page = {
  url: string
  title: string
  description: string
  canonical: string
  noindex: boolean
  /** The raw robots directive, or "" when the page carries no robots meta. */
  robots: string
  ogUrl: string
  ogImage: string
  ogImageAlt: string
  ogImageWidth: string
  ogImageHeight: string
  twitterCard: string
  twitterImage: string
}

/**
 * The private dashboard is not part of the public surface this validator
 * guards.
 *
 * /admin has no canonical, no share card and no business having one: it is a
 * password-protected internal tool, noindex, disallowed in robots.txt and
 * absent from the sitemap. Holding it to the SEO contract would mean giving a
 * login form an og:image to satisfy a check that exists to protect search
 * results it will never appear in.
 *
 * Excluded by path prefix rather than by noindex status, because a noindex
 * CITY page genuinely should still be checked - it is a public URL that will
 * be promoted later.
 */
const PRIVATE_PREFIXES = ['/admin']

const pages: Page[] = files
  .map((file) => {
    const html = fs.readFileSync(file, 'utf8')
    const grab = (re: RegExp) => decode((html.match(re) ?? [, ''])[1] ?? '')
    const url = '/' + path.relative(ROOT, file).split(path.sep).join('/').replace(/\.html$/, '')
    return {
      url: url === '/index' ? '/' : url,
      title: grab(/<title[^>]*>([\s\S]*?)<\/title>/i),
      description: grab(/<meta name="description" content="([^"]*)"/),
      canonical: grab(/rel="canonical" href="([^"]+)"/),
      noindex: /<meta name="robots" content="[^"]*noindex/.test(html),
      robots: grab(/<meta name="robots" content="([^"]*)"/),
      ogUrl: grab(/<meta property="og:url" content="([^"]+)"/),
      ogImage: grab(/<meta property="og:image" content="([^"]+)"/),
      ogImageAlt: grab(/<meta property="og:image:alt" content="([^"]+)"/),
      ogImageWidth: grab(/<meta property="og:image:width" content="([^"]+)"/),
      ogImageHeight: grab(/<meta property="og:image:height" content="([^"]+)"/),
      twitterCard: grab(/<meta name="twitter:card" content="([^"]+)"/),
      twitterImage: grab(/<meta name="twitter:image" content="([^"]+)"/),
    }
  })
  .filter((page) => !PRIVATE_PREFIXES.some((prefix) => page.url.startsWith(prefix)))
  .filter((p) => p.url !== '/_not-found')

const errors: string[] = []
const warnings: string[] = []

// --- 1. titles and descriptions --------------------------------------------
//
// Only pages we actually submit are held to the budget. A `noindex` page never
// renders a snippet, so a long title on one is noise rather than a defect.

for (const page of pages.filter((p) => !p.noindex)) {
  if (!page.title) errors.push(`${page.url} has no <title>.`)
  else if (page.title.length > TITLE_MAX)
    errors.push(`${page.url} title is ${page.title.length} chars (max ${TITLE_MAX}): "${page.title}"`)

  if (!page.description) errors.push(`${page.url} has no meta description.`)
  else if (page.description.length > DESCRIPTION_MAX)
    errors.push(
      `${page.url} description is ${page.description.length} chars (max ${DESCRIPTION_MAX}).`,
    )
  else if (page.description.length < DESCRIPTION_MIN)
    warnings.push(
      `${page.url} description is only ${page.description.length} chars — the snippet has room to spare.`,
    )
}

// --- 2. duplicate titles ----------------------------------------------------

const byTitle = new Map<string, string[]>()
for (const page of pages.filter((p) => !p.noindex)) {
  if (!page.title) continue
  byTitle.set(page.title, [...(byTitle.get(page.title) ?? []), page.url])
}
for (const [title, urls] of byTitle) {
  if (urls.length > 1) errors.push(`Duplicate title on ${urls.join(' and ')}: "${title}"`)
}

/**
 * Duplicate descriptions, added 11 Nov 2026.
 *
 * Google reported /gate-repair-keller-tx as "Duplicate, Google chose different
 * canonical than user" while that page carried a correct self-referencing
 * canonical. The cause was the snippet: the city description template differed
 * only by city and county, so all ~30 Tarrant County pages shipped the same
 * sentence. A canonical cannot override a page that reads like another one.
 */
const byDescription = new Map<string, string[]>()
for (const page of pages.filter((p) => !p.noindex)) {
  if (!page.description) continue
  byDescription.set(page.description, [...(byDescription.get(page.description) ?? []), page.url])
}
for (const [description, urls] of byDescription) {
  if (urls.length > 1)
    errors.push(`Duplicate description on ${urls.join(' and ')}: "${description}"`)
}

// --- 3. canonicals ----------------------------------------------------------

for (const page of pages) {
  if (!page.canonical) {
    errors.push(`${page.url} has no canonical.`)
    continue
  }
  if (!page.canonical.startsWith(business.url)) {
    errors.push(
      `${page.url} canonical points at a different host: ${page.canonical} (expected ${business.url}).`,
    )
  }
}

// --- 3b. snippet directives -------------------------------------------------
//
// Every indexable page must carry the full robots directive from app/layout.tsx,
// not merely be free of `noindex`.
//
// This check exists because of a bug that was invisible for weeks. The model,
// symptom, city and landing routes decide indexability per page and expressed
// "this one is fine" as `robots: undefined`, assuming an unset field inherits
// the layout. It does not — Next treats a present-but-undefined key as an
// override — so roughly a hundred pages shipped with NO robots meta at all.
// Indexing was unaffected (absent means index,follow) but max-snippet and
// max-image-preview were silently dropped from the best content on the site.
//
// Absence of a tag is not a safe default here, so it is an error.

for (const page of pages.filter((p) => !p.noindex)) {
  if (!page.robots) {
    errors.push(
      `${page.url} has no robots meta at all — it loses max-snippet and max-image-preview. ` +
        'Return INDEXABLE_ROBOTS from lib/seo.ts rather than undefined.',
    )
    continue
  }
  for (const directive of ['max-snippet:-1', 'max-image-preview:large']) {
    if (!page.robots.includes(directive))
      errors.push(`${page.url} robots meta is missing ${directive} (got "${page.robots}").`)
  }
}

// --- 4. share tags ----------------------------------------------------------
//
// Checked on every page, noindex included: a paid landing page is shared as
// readily as an indexed one, and a share card has nothing to do with indexing.
//
// The homepage is the reference for the image, because it is the one page that
// takes its image tags straight from app/opengraph-image.tsx. Every other page
// gets them from SHARE_IMAGE in lib/seo.ts, which copies that file's exports —
// so if the two drift apart, this is where it shows.

const reference = pages.find((p) => p.url === '/')

for (const page of pages) {
  if (!page.ogUrl) errors.push(`${page.url} has no og:url.`)
  else if (page.canonical && page.ogUrl !== page.canonical)
    errors.push(
      `${page.url} og:url is ${page.ogUrl} but its canonical is ${page.canonical} — shares would be attributed to the wrong page.`,
    )

  if (!page.ogImage) errors.push(`${page.url} has no og:image — shared links would show no picture.`)
  if (page.twitterCard !== 'summary_large_image')
    errors.push(`${page.url} twitter:card is "${page.twitterCard || 'missing'}", expected summary_large_image.`)
  if (!page.twitterImage) errors.push(`${page.url} has no twitter:image.`)

  if (reference && page !== reference && page.ogImage) {
    for (const [field, label] of [
      ['ogImageAlt', 'og:image:alt'],
      ['ogImageWidth', 'og:image:width'],
      ['ogImageHeight', 'og:image:height'],
    ] as const) {
      if (page[field] !== reference[field])
        errors.push(
          `${page.url} ${label} is "${page[field]}" but the homepage's is "${reference[field]}" — SHARE_IMAGE in lib/seo.ts has drifted from app/opengraph-image.tsx.`,
        )
    }
  }
}

// --- 5. the sitemap must agree with the pages -------------------------------

/**
 * Read from lib/sitemap.ts rather than from the build output. The index at
 * /sitemap.xml and the seven section files are both generated from that
 * module, so checking it covers both, and there is no parsing step to drift.
 *
 * Counts are printed per section because that is the number Search Console
 * reports back per submitted sitemap — the whole reason for splitting.
 */
const noindexed = new Set(pages.filter((p) => p.noindex).map((p) => p.url))
const builtRoutes = new Set(pages.map((p) => p.url))
// Served from public/ via the netlify.toml rewrite, so it is a real URL with
// no entry in the Next build output.
const NOT_BUILT_BY_NEXT = new Set(['/samedaygaterepair', '/dfw-gate-repair', '/local-gate-repair'])

let sitemapTotal = 0
for (const section of SECTIONS) {
  const urls = section.entries().map((e) => e.url)
  sitemapTotal += urls.length

  for (const url of urls) {
    const route = url.replace(business.url, '') || '/'
    if (noindexed.has(route)) errors.push(`${section.file} lists ${route}, which is noindex.`)
    else if (!builtRoutes.has(route) && !NOT_BUILT_BY_NEXT.has(route))
      errors.push(`${section.file} lists ${route}, which the build does not produce.`)
  }

  if (urls.length === 0) warnings.push(`${section.file} is empty.`)
  console.log(`  ${section.file.padEnd(14)} ${String(urls.length).padStart(4)} URLs`)
}
console.log(`Sitemap: ${sitemapTotal} URLs across ${SECTIONS.length} sections`)

// --- report -----------------------------------------------------------------

const submitted = pages.filter((p) => !p.noindex)
console.log(
  `${pages.length} pages built — ${submitted.length} submitted, ${pages.length - submitted.length} noindex`,
)

if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`)
  for (const w of warnings) console.log(`  · ${w}`)
}

if (errors.length) {
  // Collapse identical messages that differ only by route, so one broken
  // template reads as one problem with a count rather than 190 lines.
  const grouped = new Map<string, string[]>()
  for (const e of errors) {
    const key = e.replace(/^\/\S*/, '<page>')
    grouped.set(key, [...(grouped.get(key) ?? []), e.split(' ')[0]])
  }
  console.error(`\n${errors.length} error(s):`)
  for (const [message, routes] of grouped) {
    const where = routes.length > 3 ? `${routes.slice(0, 3).join(', ')} +${routes.length - 3} more` : routes.join(', ')
    console.error(`  ✗ ${message}\n      on: ${where}`)
  }
  process.exit(1)
}

console.log('\n✓ Titles, descriptions, canonicals, share tags and sitemap all valid.')
