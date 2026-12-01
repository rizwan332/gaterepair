import type { Metadata } from 'next'
import { openGraphFor, INDEXABLE_ROBOTS, HELD_BACK_ROBOTS, DESCRIPTION_MAX } from '@/lib/seo'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MapPin, Clock, Navigation, ArrowRight } from 'lucide-react'
import {
  cities,
  publishedCities,
  indexedCities,
  cityBySlug,
  countyPeers,
  type City,
} from '@/content/cities'
import { services } from '@/content/services'
import { brands } from '@/content/brands'
import { media } from '@/content/media-manifest'
import { business } from '@/content/business'
import { PageHero } from '@/components/sections/page-hero'
import { FaqAccordion } from '@/components/sections/faq-accordion'
import { ClosingCTA } from '@/components/sections/closing-cta'
import { ServiceAreaMap } from '@/components/sections/service-area-map'
import { VideoReel } from '@/components/sections/video-reel'
import { TestimonialCarousel } from '@/components/sections/testimonial-carousel'
import { BrandsGrid } from '@/components/sections/brands-grid'
import { PhotoGallery } from '@/components/sections/photo-gallery'
import { publishedTestimonials } from '@/content/testimonials'
import { JobVideos } from '@/components/sections/job-videos'
import { jobVideosForCity, nearbyJobVideos } from '@/content/job-videos'
import { localBusinessForCity, faqSchema, breadcrumbSchema } from '@/lib/schema'
import { modelPath, modelKey } from '@/content/models'
import { brandsForCity, localFaults } from '@/lib/city-links'
import { CaseStudies } from '@/components/sections/case-studies'
import { projectsForCity, nearbyProjects } from '@/content/projects'
import { brandCityPageFor, brandCityPath, brandCityPages, brandCityPageForSegment } from '@/lib/brand-city'
import { serviceCityPages, serviceCityPath, serviceCityPageForSegment, serviceCityPagesForCity } from '@/lib/service-city'
import { BrandCityView, brandCityMetadata } from './brand-city-view'
import { ServiceCityView, serviceCityMetadata } from './service-city-view'
import { indexableSymptomPages } from '@/lib/symptom-quality'
import { symptomPath } from '@/content/symptoms'
import { isRecentJobPhoto } from '@/content/recent-job-photos'
import { imageBySlug } from '@/lib/hero-image'

/**
 * City pages.
 *
 * Next.js cannot express a partial dynamic segment like `gate-repair-[city]-tx`,
 * so the whole segment is dynamic and the prefix/suffix are validated here.
 * Static routes (/services, /pricing …) take precedence over this catch-all.
 * The same segment also serves the flat brand × city and service × city URLs
 * (/liftmaster-gate-repair-plano-tx, /sliding-gate-repair-plano-tx), since
 * Next allows one dynamic segment per level.
 *
 * On depth: the benchmark from the competitor audit is Metro's Plano page —
 * ~3,000 words at roughly 5% genuinely local content, with no neighborhoods,
 * zip codes, landmarks or response times. 4 Sure's is ~2,100 words at ~20%.
 * Tier 1 pages here are shorter and roughly half unique. See CITY-PAGES.md.
 */

const PREFIX = 'gate-repair-'
const SUFFIX = '-tx'

function citySlugFrom(param: string): string | null {
  if (!param.startsWith(PREFIX) || !param.endsWith(SUFFIX)) return null
  return param.slice(PREFIX.length, -SUFFIX.length)
}

export const dynamicParams = false

export function generateStaticParams() {
  // Only cities with real localised content get a page — see
  // content/cities.ts -> publishedCities. The rest stay linked from
  // /service-areas until the client's technician interview fills them in.
  return [
    ...publishedCities.map((c) => ({ citySlug: `${PREFIX}${c.slug}${SUFFIX}` })),
    ...brandCityPages.map((p) => ({ citySlug: brandCityPath(p).slice(1) })),
    ...serviceCityPages.map((p) => ({ citySlug: serviceCityPath(p).slice(1) })),
  ]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ citySlug: string }>
}): Promise<Metadata> {
  const { citySlug } = await params
  const brandPage = brandCityPageForSegment(citySlug)
  if (brandPage) return brandCityMetadata(brandPage)
  const servicePage = serviceCityPageForSegment(citySlug)
  if (servicePage) return serviceCityMetadata(servicePage)
  const slug = citySlugFrom(citySlug)
  const city = slug ? cityBySlug(slug) : null
  if (!city || !publishedCities.includes(city)) return {}

  /**
   * Description, assembled to fit rather than written and hoped over.
   *
   * The snippet budget is ~160 characters and the inputs vary by 20 — "Boyd,
   * Wise County" against "North Richland Hills, Tarrant County" — so a single
   * fixed template either overflows on the long cities or wastes the budget on
   * the short ones. Build the richest sentence that fits instead, dropping
   * detail from the end until it does.
   */
  const tail = ` Open 24/7. Call ${business.phone.display}.`
  const head = `Gate stuck or opener dead in ${city.name}?`
  /**
   * The place detail is what makes each of these 200 snippets its own.
   *
   * The previous version differed only by city and county, so every one of the
   * ~30 Tarrant County pages carried the same sentence. Google flagged
   * /gate-repair-keller-tx as "Duplicate, Google chose different canonical than
   * user" on 8 Oct 2026 — a self-referencing canonical does not help when the
   * title and description are a template with the place name swapped.
   *
   * Neighborhoods and roads are real data from content/cities.ts: all 200
   * indexed cities have roads, 182 have neighborhoods. Richest form first,
   * county-only as the floor, so nothing is invented for a thin city.
   */
  const nb = city.neighborhoods ?? []
  const road = city.majorRoads?.[0]
  const wheres = [
    nb.length >= 2 && road ? `${nb[0]}, ${nb[1]} and off ${road}` : null,
    nb.length >= 2 ? `${nb[0]} and ${nb[1]}` : null,
    nb.length >= 1 && road ? `${nb[0]} and off ${road}` : null,
    nb.length >= 1 ? nb[0] : null,
    road ? `${city.county}, off ${road}` : null,
    city.county,
  ].filter(Boolean) as string[]
  const brands = city.gateProfile?.commonBrands ?? []
  // Place detail outranks brand names, so brands are dropped first when the
  // budget runs out. Last candidate is county-only with no brands and always fits.
  const candidates = wheres.flatMap((where) =>
    [2, 1, 0].map((n) => {
      const fix = n > 0 && brands.length > 0 ? ` We fix ${brands.slice(0, n).join(' and ')}.` : ''
      return `${head} Same-day gate repair in ${where}.${fix}${tail}`
    })
  )
  const description = candidates.find((c) => c.length <= DESCRIPTION_MAX) ?? candidates[candidates.length - 1]

  return {
    /**
     * `absolute`, so the layout's ' | Shield Gate Repair' template does not
     * apply. That template was adding 20 characters to a tag that already ran
     * to 59 — measured 6 Sep 2026, 192 of 241 titles on this site exceeded
     * Google's ~60-character display budget, and every one of them did so
     * because of the suffix rather than because the title itself was long.
     *
     * Dropping the brand is safe: Google renders the site name separately from
     * the title on mobile and derives it from the WebSite schema node, which
     * the homepage already emits.
     *
     * "Gate Repair in Plano, TX — Same-Day, Open 24/7" is 45 characters, which
     * leaves the availability hook intact instead of truncating it away.
     */
    //
    // Updated 7 Oct 2026: "Automatic Gate Repair Plano, TX" carries the two
    // highest-intent phrases at once — "automatic gate repair plano" and, as an
    // exact substring, "gate repair plano". The long city names fall back to
    // the shorter form so nothing is truncated.
    title: { absolute: cityTitle(city.name) },
    // Opens on the problem, not the service. Someone searching this is standing
    // at a gate that will not move, and the snippet that names their situation
    // back to them is the one they click.
    description,
    alternates: { canonical: `/${PREFIX}${city.slug}${SUFFIX}` },
    openGraph: openGraphFor(`/${PREFIX}${city.slug}${SUFFIX}`),
    /**
     * Cities without genuinely local content are served but not submitted.
     *
     * `follow` matters as much as `noindex` here: these pages carry the county
     * peer links and the full service and brand rosters, so their links still
     * pass. What stops is asking Google to treat 176 near-identical pages as
     * 176 distinct answers. Filling in `localAngle` moves a city into
     * `indexedCities` and removes this on the next build — see content/cities.ts.
     */
    robots: indexedCities.includes(city) ? INDEXABLE_ROBOTS : HELD_BACK_ROBOTS,
  }
}

export default async function CityPage({ params }: { params: Promise<{ citySlug: string }> }) {
  const { citySlug } = await params
  const brandPage = brandCityPageForSegment(citySlug)
  if (brandPage) return <BrandCityView page={brandPage} />
  const servicePage = serviceCityPageForSegment(citySlug)
  if (servicePage) return <ServiceCityView page={servicePage} />
  const slug = citySlugFrom(citySlug)
  const city = slug ? cityBySlug(slug) : null
  if (!city || !publishedCities.includes(city)) notFound()

  const cityProjects = projectsForCity(city.slug)
  // Fill up to three with the nearest real jobs from neighbouring cities, each
  // labelled with its own city. See nearbyProjects in content/projects.ts.
  const nearbyJobs = cityProjects.length < 3 ? nearbyProjects(city.slug, 3 - cityProjects.length) : []
  const cityJobVideos = jobVideosForCity(city.slug)
  const nearbyVideos = cityJobVideos.length === 0 ? nearbyJobVideos(city.slug, 3) : []
  /**
   * This city's own testimonial first, where one exists.
   *
   * Three of the client's testimonials now carry a confirmed city. Showing
   * Mesquite's customer first on the Mesquite page is a materially stronger
   * claim than the same carousel of twenty-four in channel order on all
   * ninety-six — and it costs nothing, because the rest still follow.
   */
  const cityTestimonials = [
    ...publishedTestimonials.filter((t) => t.city?.toLowerCase() === city.name.toLowerCase()),
    ...publishedTestimonials.filter((t) => t.city?.toLowerCase() !== city.name.toLowerCase()),
  ]

  const heroImage = imageBySlug('automatic-gate-repair-09') ?? media['gate-installation']?.[0]
  // Curated neighbours where we have them; otherwise the city's genuine county
  // peers. Every page ends up with real internal links either way — that was
  // the point of the client's "internal linking" deliverable.
  const curated = (city.nearbyCities ?? []).map(cityBySlug).filter(Boolean) as City[]
  const nearby = curated.length > 0 ? curated : countyPeers(city, 10)
  // City → brand → model. Computed in lib/city-links.ts so the linking
  // validator asserts on exactly what this page renders.
  const cityBrands = brandsForCity(city)
  /**
   * Brands we have a documented, client-verified job for in this city.
   *
   * The badge on the brand roster used to read "Seen here" and was driven by
   * `gateProfile.commonBrands` — drafted profile data, not interview data (see
   * the note at the top of content/cities.ts). It now marks only brands with a
   * verified case study in this city, which is a claim the page can prove a
   * scroll away.
   */
  const jobBrands = new Set(
    cityProjects.filter((p) => p.verified && p.brand).map((p) => p.brand!.toLowerCase()),
  )
  const faults = localFaults(city)
  /**
   * Photographs for the city page.
   *
   * Drawn from the general service libraries rather than a per-city set,
   * because the photographs are genuinely ours but are not all Texas jobs —
   * captioning a specific driveway as a local address would be a false claim.
   * The section heading says "our own jobs" and stops there. See
   * MEDIA-PROVENANCE.md.
   */
  // Recent jobs only, and a different six per city (1 Nov 2026), so 200 city
  // pages are not all showing the same gallery. Still "our work", never "here".
  const photoPool = [
    ...(media['automatic-gate-repair'] ?? []),
    ...(media['iron-gate-repair'] ?? []),
    ...(media['gate-installation'] ?? []),
    ...(media['electric-gate-repair'] ?? []),
  ].filter(isRecentJobPhoto)
  const photoStart = (cities.indexOf(city) * 6) % Math.max(photoPool.length, 1)
  const cityPhotos = [...photoPool.slice(photoStart), ...photoPool.slice(0, photoStart)].slice(0, 6)

  return (
    <>
      <PageHero
        eyebrow={city.county}
        title={`Automatic Gate Repair in ${city.name}, TX`}
        intro={
          city.localAngle
            ? `${city.localAngle.split('. ').slice(0, 2).join('. ')}.`
            : `Automatic gate repair, installation and emergency service across ${city.name} and the surrounding ${city.county} area. Open 24 hours, seven days a week.`
        }
        image={heroImage}
        meta={city.responseBand ? `Typical arrival in ${city.name}: ${city.responseBand}` : undefined}
      />

      {/* ── Work actually done in this city ──────────────────────────────
          Added 1 Oct 2026; moved directly under the hero 7 Oct 2026. Someone
          searching "gate repair {city}" is deciding whether we genuinely work
          there, and a documented job in their own city answers that better
          than anything else on the page — it was at the very bottom, below
          the FAQs. Nothing renders where we have no job in that city; an
          empty "our work in Azle" heading would be worse than the silence. */}
      {cityProjects.length > 0 && (
        <CaseStudies
          items={cityProjects}
          limit={6}
          eyebrow="Real jobs"
          title={`Gate repairs we have completed in ${city.name}`}
          intro={`Photographs and write-ups from actual ${city.name} call-outs — what failed, what we found and what it took to put right.`}
          tone="tint"
        />
      )}

      {nearbyJobs.length > 0 && (
        <CaseStudies
          items={nearbyJobs.map((j) => j.project)}
          limit={3}
          eyebrow="Real jobs nearby"
          title={`Recent gate repairs near ${city.name}`}
          intro={`Documented call-outs within ${Math.max(...nearbyJobs.map((j) => j.miles))} miles of ${city.name}, each marked with the city it was done in: ${nearbyJobs
            .map((j) => `${j.project.city?.replace(/, Texas$/, '')} (${j.miles} mi)`)
            .join(', ')}. The same team and parts stock cover ${city.name}.`}
          tone={cityProjects.length > 0 ? 'light' : 'tint'}
        />
      )}

      {city.localAngle && (
        <section className="section bg-white">
          <div className="container-page">
            <h2 className="mb-6 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
              Gate repair in {city.name}
            </h2>
            <div className="prose-measure space-y-4 text-lg leading-relaxed text-ink-800">
              {city.localAngle.split(/(?<=\.)\s+(?=[A-Z])/).reduce<string[][]>((paras, sentence, i) => {
                const idx = Math.floor(i / 2)
                ;(paras[idx] ??= []).push(sentence)
                return paras
              }, []).map((para, i) => (
                <p key={i}>{para.join(' ')}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {city.gateProfile && (
        <section className="section bg-ink-50">
          <div className="container-page">
            <h2 className="mb-8 font-display text-3xl font-bold text-ink-950 sm:text-4xl">
              What we see most in {city.name}
            </h2>
            <p className="prose-measure mb-8 text-lg leading-relaxed text-ink-700">
              {city.gateProfile.dominant}.
            </p>
            <div className="grid gap-8 md:grid-cols-3">
              <ProfileList title="Common gate types" items={city.gateProfile.commonGateTypes} />
              {/* The operators and the faults both become links: this is the
                  city → brand and city → service half of the internal linking
                  system, and the anchor carries the brand rather than the
                  generic name so the relationship is stated, not implied. */}
              <ProfileList
                title="Operators we service here"
                items={city.gateProfile.commonBrands}
                hrefFor={(name) => {
                  const brand = brands.find((b) => b.name === name)
                  return brand ? `/brands/${brand.slug}` : undefined
                }}
              />
              <ProfileList
                title="What usually fails"
                items={faults.map((f) => f.issue)}
                hrefFor={(issue) => `/services/${faults.find((f) => f.issue === issue)!.service.slug}`}
              />
            </div>
          </div>
        </section>
      )}

      {(city.neighborhoods?.length || city.zips?.length) && (
        <section className="section bg-white">
          <div className="container-page grid gap-10 lg:grid-cols-2">
            {city.neighborhoods && city.neighborhoods.length > 0 && (
              <div>
                <h2 className="mb-5 inline-flex items-center gap-2.5 font-display text-2xl font-bold text-ink-950">
                  <MapPin className="size-6 text-gold-500" aria-hidden />
                  Areas we cover in {city.name}
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {city.neighborhoods.map((n) => (
                    <li
                      key={n}
                      className="rounded-lg border border-ink-100 bg-ink-50 px-3.5 py-2 text-sm font-medium text-ink-800"
                    >
                      {n}
                    </li>
                  ))}
                </ul>
                {/* Zip codes get the same chip treatment as the neighbourhoods
                    above them. As a middot-joined sentence they wrapped
                    mid-list and left a stray "· 75231 · 75248" on its own line,
                    which read as unfinished next to the tidy row of areas.
                    Tabular figures stop the digits from jittering between
                    chips. */}
                {city.zips && city.zips.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-2.5 text-sm font-medium text-ink-800">Zip codes served</p>
                    <ul className="flex flex-wrap gap-2">
                      {city.zips.map((zip) => (
                        <li
                          key={zip}
                          className="tabular rounded-lg border border-ink-100 bg-white px-3 py-1.5 text-sm text-ink-600"
                        >
                          {zip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div>
              <h2 className="mb-5 inline-flex items-center gap-2.5 font-display text-2xl font-bold text-ink-950">
                <Clock className="size-6 text-gold-500" aria-hidden />
                Getting to you
              </h2>
              {city.responseBand && (
                <p className="text-lg leading-relaxed text-ink-800">
                  Typical arrival in {city.name} is{' '}
                  <span className="font-semibold">{city.responseBand}</span>.
                </p>
              )}
              {city.majorRoads && city.majorRoads.length > 0 && (
                <p className="mt-3 inline-flex items-start gap-2.5 leading-relaxed text-ink-700">
                  <Navigation className="mt-1 size-4 shrink-0 text-ink-400" aria-hidden />
                  <span>We usually run in via {city.majorRoads.join(', ')}.</span>
                </p>
              )}
              <p className="mt-4 text-sm leading-relaxed text-ink-500">
                We run 24 hours a day, seven days a week. You
                get a real arrival window when you call, and a message when the technician is on the way.
              </p>
              {city.landmarks && city.landmarks.length > 0 && (
                <p className="mt-6 text-sm text-ink-600">
                  <span className="font-medium text-ink-800">Local landmarks near our {city.name} calls:</span>{' '}
                  {city.landmarks.join(' · ')}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-ink-50">
        <div className="container-page">
          <h2 className="mb-3 font-display text-2xl font-bold text-ink-950">
            Gate repair services in {city.name}
          </h2>
          {/* Each card says what the service actually covers. A bare list of
              names told a visitor with a sliding gate off its track nothing
              about which one was theirs. */}
          {/* This paragraph used to repeat the bare service phrases — "electric
              gate repair", "gate motor repair", "commercial gate repair" — and it
              renders on all 200 city pages, so every one of them became a
              candidate for the un-citied query. Google duly answered "electric
              gate repair" with /gate-repair-grand-prairie-tx at 3.2 and left
              /services/electric-gate-repair, which exists for that exact search,
              out of the results entirely (GSC, 21–30 Nov 2026). The citied forms
              stay — in the heading above, the chips below and the combo pages —
              because those are this page's own terms. The bare phrase belongs to
              the service page each card already links to. */}
          <p className="prose-measure mb-7 leading-relaxed text-ink-700">
            We are an automatic gate repair company with technicians working across {city.name} and{' '}
            {city.county}: electric and driveway gates, sliding and swing gates, openers and motors,
            emergency call-outs, and commercial entrances for HOA and business properties. The gate repair
            technician who diagnoses the fault carries the parts to fix most of them on the first visit.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="block h-full rounded-[var(--radius-card)] border border-ink-100 bg-white px-5 py-4 transition-all hover:border-ink-200 hover:shadow-[var(--shadow-card)]"
                >
                  <span className="block text-sm font-semibold text-ink-900">{s.name}</span>
                  {s.cardLine && (
                    <span className="mt-1 block text-[0.8125rem] leading-snug text-ink-600">{s.cardLine}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          {serviceCityPagesForCity(city.slug).length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {serviceCityPagesForCity(city.slug).map((p) => (
                <li key={p.service.slug}>
                  <Link
                    href={serviceCityPath(p)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-800 hover:border-ink-300 hover:text-ink-950"
                  >
                    {p.service.name} in {city.name}
                    <ArrowRight className="size-3.5 text-ink-400" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {/* City → installation. The client's keyword list has a whole
              install/replacement block that no city page carried. Built from
              this city's own gate types and job count so it is not the same
              paragraph twenty times. Added 1 Nov 2026. */}
          <h2 className="mb-3 mt-12 font-display text-2xl font-bold text-ink-950">
            Gate installation and replacement in {city.name}
          </h2>
          <div className="prose-measure space-y-4 leading-relaxed text-ink-700">
            <p>
              We also install and replace gates and operators in {city.name}: sliding gate installation,
              swing gate installation, gate opener and gate operator installation on an existing gate, gate
              motor replacement, gate opener replacement and full automatic gate replacement.
              {city.gateProfile?.commonGateTypes.length
                ? ` The gates we work on most in ${city.name} are ${new Intl.ListFormat('en-US').format(city.gateProfile.commonGateTypes.map((t) => t.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())))}, and each is specified differently: weight, length, slope and how often it runs decide the operator.`
                : ''}
            </p>
            <p>
              Before quoting a replacement we check whether a repair will do, because a failed board,
              capacitor or limit switch is far cheaper than a new motor.
              {cityProjects.length > 0
                ? ` The ${city.name} ${cityProjects.length === 1 ? 'job' : 'jobs'} above show${cityProjects.length === 1 ? 's' : ''} what that looks like in practice.`
                : ''}
            </p>
          </div>
          <Link
            href="/services/gate-installation"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-ink-900 underline decoration-gold-400 underline-offset-4"
          >
            Automatic gate installation and replacement
            <ArrowRight className="size-4" aria-hidden />
          </Link>

          {/* City → brand → model, the spine of the internal linking system.
              One block rather than two lists: a visitor who knows their brand
              gets straight to the model page for the operator on their gate,
              and a crawler sees city, brand and model stated together on every
              city page rather than inferred from three separate rosters. */}
          <h2 className="mb-3 mt-12 font-display text-2xl font-bold text-ink-950">
            Operator brands and models we repair in {city.name}
          </h2>
          <p className="prose-measure mb-7 leading-relaxed text-ink-700">
            {jobBrands.size > 0
              ? `Brands marked “our job here” are ones we have a documented ${city.name} repair for — see the case studies above. Every brand links to what we repair on it, and to the individual models we are called out to most.`
              : `Every brand links to what we repair on it, and to the individual models we are called out to most across ${city.county}.`}
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cityBrands.map(({ brand: b, models }) => (
              <li
                key={b.slug}
                className="rounded-[var(--radius-card)] border border-ink-100 bg-white p-5 transition-all hover:border-ink-200 hover:shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <Link
                    href={`/brands/${b.slug}`}
                    className="font-display font-semibold text-ink-950 underline decoration-gold-400 decoration-1 underline-offset-4 hover:text-gold-600"
                  >
                    {b.name} gate repair
                  </Link>
                  {jobBrands.has(b.name.toLowerCase()) && (
                    <span className="rounded bg-gold-100 px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-gold-700">
                      Our job here
                    </span>
                  )}
                </div>
                {brandCityPageFor(city.slug, b.slug) && (
                  <Link
                    href={brandCityPath({ city, brand: b })}
                    className="mt-2 inline-block text-sm font-semibold text-ink-900 underline decoration-gold-400 underline-offset-2 hover:text-gold-600"
                  >
                    {b.name} gate repair in {city.name} →
                  </Link>
                )}
                {models.length > 0 && (
                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {models.map((m) => (
                      <li key={modelKey(m)}>
                        <Link
                          href={modelPath(m)}
                          className="inline-block rounded-lg border border-ink-100 bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-700 transition-colors hover:border-gold-400 hover:text-ink-950"
                        >
                          {m.model}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* City → symptom. Section 4 of the client's keyword list is
              "<symptom> <city>"; the symptom pages own the fault and this
              block carries the city half. Added 31 Oct 2026. */}
          <h2 className="mb-3 mt-12 font-display text-2xl font-bold text-ink-950">
            Common gate problems we fix in {city.name}
          </h2>
          <p className="prose-measure mb-7 leading-relaxed text-ink-700">
            Find your gate&rsquo;s symptom for the likely causes, what you can safely check yourself, and
            when it needs a technician.
          </p>
          <ul className="flex flex-wrap gap-2">
            {indexableSymptomPages().map((s) => (
              <li key={s.slug}>
                <Link
                  href={symptomPath(s)}
                  className="inline-block rounded-lg border border-ink-200 bg-white px-3.5 py-2 text-sm font-medium text-ink-800 transition-colors hover:border-gold-400 hover:text-ink-950"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceAreaMap city={city} />

      {/* City pages previously had no social proof, no brand roster and no
          photographs — they were text and a map. These are Google Ads
          destinations for local search, so they now carry the same proof the
          homepage does. */}
      <TestimonialCarousel
        items={cityTestimonials}
        intro={
          cityTestimonials[0]?.city?.toLowerCase() === city.name.toLowerCase()
            ? `A ${city.name} customer first, then the rest of Dallas–Fort Worth — all filmed at their own gates.`
            : `Customers across Dallas–Fort Worth, filmed at their own gates. We bring the same team and the same parts stock to ${city.name}.`
        }
        tone="tint"
      />

      {/* Footage from jobs in this city, where we have any. */}
      {cityJobVideos.length > 0 ? (
        <JobVideos
          items={cityJobVideos}
          title={`Gate repairs in ${city.name} on video`}
          intro={`Filmed on site in ${city.name} — the fault, the parts replaced and the gate working again.`}
        />
      ) : (
        <JobVideos
          items={nearbyVideos.map((v) => v.video)}
          title={`Gate repairs near ${city.name} on video`}
          intro={`Filmed on our own jobs nearby, each marked with its city: ${[...new Set(nearbyVideos.map((v) => `${v.video.city?.replace(/, Texas$/, '')} (${v.miles} mi)`))].join(', ')}.`}
        />
      )}

      <PhotoGallery
        images={cityPhotos}
        title="Our technicians, on our own jobs"
        intro="Every photograph on this site is our own work. None of it is stock, and none of it is generated."
        tone="muted"
      />

      <BrandsGrid />

      <VideoReel />

      {city.faqs && city.faqs.length > 0 && (
        <FaqAccordion faqs={city.faqs} title={`${city.name} gate repair questions`} />
      )}

      {nearby.length > 0 && (
        <section className="section bg-ink-50">
          <div className="container-page">
            <h2 className="mb-6 font-display text-2xl font-bold text-ink-950">
              We also serve these nearby cities
            </h2>
            <ul className="flex flex-wrap gap-2.5">
              {nearby.map((n) => (
                <li key={n.slug}>
                  <Link
                    href={`/${PREFIX}${n.slug}${SUFFIX}`}
                    className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-800 transition-colors hover:border-ink-300 hover:text-ink-950"
                  >
                    {n.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm">
              <Link href="/service-areas" className="font-medium text-ink-900 underline decoration-gold-400 underline-offset-2">
                See all {cities.length}+ cities we serve →
              </Link>
            </p>
          </div>
        </section>
      )}

      <ClosingCTA />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            localBusinessForCity(city),
            ...(city.faqs?.length ? [faqSchema(city.faqs)] : []),
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Service Areas', url: '/service-areas' },
              { name: city.name, url: `/${PREFIX}${city.slug}${SUFFIX}` },
            ]),
          ]),
        }}
      />
    </>
  )
}

/**
 * The `<title>`, longest form that fits Google's ~60-character budget.
 *
 * "Automatic Gate Repair <city>, TX" used to lead here, which is the exact
 * title /automatic-gate-repair-<city>-tx carries. Two of our own URLs claimed
 * one phrase, so Google picked between them and kept changing its mind:
 * /gate-repair-plano-tx held 4.3 for "commercial gate repair plano" through
 * October, then the combo page took the query at 23.5 and three others at 45.
 * The city page owns "gate repair <city>"; the combo pages own their own
 * service wording.
 */
function cityTitle(name: string): string {
  const forms = [
    `Gate Repair ${name}, TX | Automatic Gates, 24/7`,
    `Gate Repair ${name}, TX | Same-Day 24/7`,
  ]
  return forms.find((t) => t.length <= 60) ?? forms[forms.length - 1]
}

function ProfileList({
  title,
  items,
  hrefFor,
}: {
  title: string
  items: string[]
  /** Where an item links, if anywhere. Items with no destination render as plain text. */
  hrefFor?: (item: string) => string | undefined
}) {
  return (
    <div>
      <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-ink-500">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((item) => {
          const href = hrefFor?.(item)
          return (
            <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-800">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden />
              {href ? (
                <Link
                  href={href}
                  className="underline decoration-gold-400 decoration-1 underline-offset-4 hover:text-ink-950"
                >
                  {item}
                </Link>
              ) : (
                item
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
