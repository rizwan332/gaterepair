/**
 * Single source of truth for every business fact rendered on the site.
 *
 * Anything typed `Unconfirmed<T>` has NOT been verified with the client. Those
 * values render a visible warning in development and are omitted entirely in
 * production rather than shipping a guessed number — see `lib/business.ts`.
 *
 * Competitors publish real credentials (Everlast shows TX license B28539401,
 * Dallas Automatic Gate shows B26253101). Guessing here is worse than omitting.
 */

/** A value the client has not yet confirmed. `value` is a placeholder only. */
export type Unconfirmed<T> = { confirmed: false; value: T; note: string }
/** A value verified with the client and safe to render. */
export type Confirmed<T> = { confirmed: true; value: T }
export type Fact<T> = Confirmed<T> | Unconfirmed<T>

export const business = {
  name: 'Shield Gate Repair',
  legalName: 'Shield Gate Repair',
  domain: 'shieldgaterepair.com',
  /**
   * Must be the hostname that actually serves a 200.
   *
   * ⚠️ VERIFY THIS AGAINST THE LIVE SITE BEFORE CHANGING NETLIFY'S PRIMARY
   * DOMAIN, AND AGAIN AFTER. The two must agree. They did not, and it cost the
   * site its indexing.
   *
   * This was `https://www.shieldgaterepair.com`, and the note here used to say
   * the apex 301s to www. That was true when it was written. Netlify's primary
   * domain was flipped to the apex at some point afterwards, which silently
   * reversed the redirect and turned a correct value into a broken one — the
   * value never changed, the ground under it did.
   *
   * Measured 2 Sep 2026:
   *   https://shieldgaterepair.com/services      → 200
   *   https://www.shieldgaterepair.com/services  → 301 to the apex
   *
   * So every canonical tag, all ~259 sitemap URLs, the robots Host and Sitemap
   * directives, every OG url and every schema @id pointed at a host that
   * redirects away from the page actually being served. Google crawled the
   * apex, was told the real version lived at www, followed that, and was sent
   * back where it started.
   *
   * Search Console on 1 Sep 2026: 102 pages filed under "Alternate page with
   * proper canonical tag", validation Failed. That is this bug.
   *
   * Apex rather than www because it is the host Google has actually been
   * crawling successfully — this asks Google to confirm what it already sees
   * instead of migrating every URL to a host it has only ever seen redirect.
   *
   * If Netlify's primary is ever moved back to www, change this with it.
   * Canonicals, sitemap, robots, OG and schema all derive from this one value.
   */
  url: 'https://shieldgaterepair.com',

  // ---- Confirmed by client, 1 Aug 2026 ----
  // Client replaced the 800 number with a local DFW number on 3 Aug 2026. A
  // local area code outperforms a toll-free one for local service intent —
  // it reads as "someone nearby" rather than a call centre.
  phone: {
    display: '(214) 735-4314',
    href: 'tel:+12147354314',
  },
  email: 'office@shieldgaterepair.com',
  availability: 'Available 24/7 Emergency Gate Repair Service',
  hours: { open: '00:00', close: '23:59', days: 'Mo,Tu,We,Th,Fr,Sa,Su' },

  serviceArea: {
    /**
     * The precise named region. Used for schema.org areaServed, where a real
     * administrative area name is worth more than a marketing phrase — a search
     * engine can resolve "Dallas–Fort Worth Metroplex" to a place, and cannot
     * resolve "DFW & Surrounding Areas" to anything.
     */
    primary: 'Dallas–Fort Worth Metroplex',
    /**
     * How the client describes his coverage, confirmed 6 Aug 2026. Used in
     * visible copy wherever the site states what area we serve.
     *
     * Deliberately NOT used in page titles or H1s: "Dallas–Fort Worth gate
     * repair" is the phrase people actually search, and "DFW" a small fraction
     * of it, so the headings keep the searchable form.
     */
    display: 'DFW & Surrounding Areas',
    region: 'TX',
    country: 'US',
  },

  /**
   * Direct "write a review" link from the Google Business Profile.
   *
   * Get it from the GBP dashboard → Ask for reviews → copy link. It deep-links
   * straight into the review dialog, which roughly doubles completion versus
   * sending someone to the profile and asking them to find the button.
   */
  googleReviewUrl: {
    confirmed: false,
    value: '',
    note: 'GBP → Ask for reviews → copy link. Required before the review request system can send anything.',
  } as Fact<string>,

  /**
   * Google Tag Manager container.
   *
   * This container already fires GA4 (G-BFR37L657V) and Google Ads
   * (AW-18000649811) as Google tags, so nothing else on the site may load
   * GA4 directly — it would double-count every pageview and every conversion.
   * Add new tags in the Tag Manager UI, not in this codebase.
   */
  gtmId: 'GTM-MBBT87D8',

  /**
   * Social profiles. Supplied by the client 13 Sep 2026 and checked the same
   * day: both resolve with a 200 and both identify as Shield Gate Repair.
   *
   * Stored in canonical form rather than as pasted. The YouTube link arrived as
   * `m.youtube.com/channel/…?ra=m` — the mobile host plus a tracking parameter.
   * A schema.org `sameAs` should match the URL the profile itself declares as
   * canonical, or the two are not reliably joined into one entity. YouTube is
   * the channel ID rather than the @ShieldGateRepair handle because a handle
   * can be renamed and an ID cannot.
   *
   * These drive the footer icons and `sameAs` in the business schema on every
   * page. Setting `facebook` makes it appear in both with no other change.
   *
   * X, TikTok and LinkedIn supplied 14 Oct 2026. X checked that day: it
   * identifies as "Shield Gate Repair (@ShieldGateDFW)". TikTok resolves;
   * the handle really is `shield.gate.repai` (no final r). LinkedIn is a
   * personal profile (/in/) rather than a company page (/company/); swap the
   * URL here if a company page is created, since that is the entity a
   * business schema should point at.
   */
  social: {
    youtube: 'https://www.youtube.com/channel/UCWxHMxbLZEyXY4Qu8p52InA' as string | null,
    facebook: null as string | null,
    instagram: 'https://www.instagram.com/shieldgaterepair/' as string | null,
    tiktok: 'https://www.tiktok.com/@shield.gate.repai' as string | null,
    x: 'https://x.com/ShieldGateDFW' as string | null,
    linkedin: 'https://www.linkedin.com/in/shield-gate-repair-dfw-35381743a/' as string | null,
  },

  // ---- NOT confirmed. Do not render without `confirmed: true`. ----
  rating: {
    confirmed: false,
    value: { score: 4.9, count: 0 },
    note: 'Need real Google rating + review count. Everlast shows 2,600+; Garage Tec 830.',
  } as Fact<{ score: number; count: number }>,

  license: {
    confirmed: false,
    value: '',
    note: 'Texas DPS Private Security Bureau number. Required for access-control work. Two competitors display theirs.',
  } as Fact<string>,

  insurance: {
    confirmed: false,
    value: '',
    note: 'Carrier name / bonded status. Still needed to publish a specific policy.',
  } as Fact<string>,

  /**
   * The "Licensed & Insured" trust badge.
   *
   * Confirmed 6 Aug 2026: the client's written brief specifies this badge in
   * the homepage hero. That is the business owner asserting a fact about his
   * own company, which is his to assert — distinct from `license` and
   * `insurance` above, which hold the *number* and *carrier* and stay
   * unconfirmed. The badge therefore renders as a plain claim and never as a
   * specific licence number until one is supplied.
   */
  licensedInsured: { confirmed: true, value: true } as Fact<boolean>,

  // Confirmed by client 3 Aug 2026 in the supplied About Us copy: "For over 16
  // years, Shield Gate Repair has proudly served the DFW Metroplex". Rendered
  // as "16+" — never round it up.
  yearsInBusiness: { confirmed: true, value: 16 } as Fact<number>,

  warrantyTerm: {
    confirmed: false,
    value: '',
    note: 'e.g. "1 year on parts and workmanship". No competitor headlines a warranty term — this is an opening.',
  } as Fact<string>,

  backgroundChecked: {
    confirmed: false,
    value: false,
    note: 'Everlast\'s "Background Checked & Drug Tested" is the strongest trust line in the market.',
  } as Fact<boolean>,

  address: {
    confirmed: false,
    value: { street: '', city: '', region: 'TX', postalCode: '' },
    note: 'Required for LocalBusiness schema and Google Ads location extensions.',
  } as Fact<{ street: string; city: string; region: string; postalCode: string }>,

  /**
   * The named human the repair guides are published under.
   *
   * Google and the AI answer engines both weight a named author carrying a
   * trade credential over a company byline, and the organisation stays the
   * publisher either way. Unconfirmed until the client names someone:
   * inventing a technician and a job title is the same offence as inventing a
   * review count, and on a trade site it is the one that gets noticed.
   */
  author: {
    confirmed: false,
    value: { name: '', role: '' },
    note: 'Name + job title of whoever the blog guides are published under, e.g. "Owner" or "Lead Gate Technician". Unlocks Person author schema and a real byline.',
  } as Fact<{ name: string; role: string }>,

  /**
   * Typical arrival window.
   *
   * Emptied 6 Aug 2026: the client's brief removes the "30–60 minute arrival"
   * claim outright. It was never `confirmed`, so nothing was rendering it, and
   * the per-city bands in content/cities.ts are cleared to match.
   *
   * If a real, measured window is ever supplied, setting it here and flipping
   * `confirmed` brings it back everywhere — every render site already guards
   * on this fact.
   */
  responseBand: {
    confirmed: false,
    value: '',
    note: 'Removed at client request 6 Aug 2026. Only republish a window the team actually hits.',
  } as Fact<string>,

  /**
   * Ads landing page claims (/dfw-gate-repair), from the client's 20 Oct 2026
   * mockup. Both render only once confirmed: Google Ads disapproves ads whose
   * landing page promises what the business does not do, and the mockup's own
   * note says to advertise only what is actually offered.
   */
  // Confirmed 21 Oct 2026: the client's written landing-page brief lists "No
  // Service Call Fee" among "our advantages". No condition was given, so the
  // claim renders unqualified; add one to `value` if he states one.
  noServiceCallFee: {
    confirmed: true,
    value: 'No service call fee',
    note: 'Confirmed by the client 21 Oct 2026 (landing-page brief, item 6).',
  } as Fact<string>,
  sameDayOnSite: {
    confirmed: false,
    value: 'On site today',
    note: 'Client to confirm he can reach callers across DFW the same day before "On site today" is promised on the Ads page.',
  } as Fact<string>,

  /** Set true only if the client holds an actual dealer agreement. */
  authorizedDealer: {
    confirmed: false,
    value: false,
    note: 'If false, all brand copy reads "brands we service", never "authorized dealer".',
  } as Fact<boolean>,
} as const

export type SocialNetwork = 'youtube' | 'instagram' | 'facebook' | 'tiktok' | 'x' | 'linkedin'

/**
 * Confirmed social profiles, in display order, with unset networks removed —
 * so anything rendering them renders what exists and never an empty link.
 */
export const socialProfiles: { network: SocialNetwork; label: string; url: string }[] = (
  [
    ['youtube', 'YouTube', business.social.youtube],
    ['instagram', 'Instagram', business.social.instagram],
    ['facebook', 'Facebook', business.social.facebook],
    ['tiktok', 'TikTok', business.social.tiktok],
    ['x', 'X (Twitter)', business.social.x],
    ['linkedin', 'LinkedIn', business.social.linkedin],
  ] as [SocialNetwork, string, string | null][]
).flatMap(([network, label, url]) => (url ? [{ network, label, url }] : []))

/**
 * Brand palette.
 *
 * Gold is taken from the logo ring. The base is a near-black neutral rather
 * than the logo's navy: navy is the default colour of every home-services site
 * in this market (Metro, Garage Tec and J&J are all blue), and near-black both
 * differentiates and makes the gold logo considerably stronger.
 */
export const brand = {
  ink: '#0B0C0E',
  inkRaised: '#16181C',
  gold: '#F5B32A',
  goldDeep: '#D99A15',
} as const
