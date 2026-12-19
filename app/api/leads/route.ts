import { NextResponse } from 'next/server'
import { z } from 'zod'
import { connectToDatabase } from '@/lib/mongodb'
import { LeadModel } from '@/models/Lead'
import { sendLeadNotification } from '@/lib/brevo'
import { EventModel } from '@/models/Event'
import { classifyLead } from '@/lib/lead-source'
import { identifyPage } from '@/lib/page-type'
import { visitorContext, contextFields } from '@/lib/visitor-context'
import { rateLimited } from '@/lib/rate-limit'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const leadSchema = z.object({
  name: z.string().min(1).max(120),
  phone: z.string().min(7).max(40),
  email: z.string().email().max(200).optional().or(z.literal('')),
  city: z.string().max(120).optional(),
  // Added 6 Aug 2026 with the simplified contact form. The removed fields
  // below stay in the schema: they are optional, older payloads and any
  // reinstated field keep validating without a deploy ordering problem.
  address: z.string().max(300).optional(),
  gateType: z.enum(['swing', 'slide', 'barrier-arm', 'unsure']).optional(),
  problem: z.string().max(80).optional(),
  brand: z.string().max(60).optional(),
  urgency: z.enum(['emergency', 'this-week', 'quoting']).optional(),
  message: z.string().max(4000).optional(),
  sourcePage: z.string().max(300).optional(),
  gclid: z.string().max(200).optional(),
  utmSource: z.string().max(120).optional(),
  utmMedium: z.string().max(120).optional(),
  utmCampaign: z.string().max(200).optional(),
  utmTerm: z.string().max(200).optional(),
  // First page of the visit and the referrer that brought them, captured on
  // arrival by lib/attribution.ts. On paid traffic the landing page is the ad's
  // destination; on organic it is the page that ranked, which is the only way
  // to tell from a lead record which page earned it.
  landingPage: z.string().max(300).optional(),
  referrer: z.string().max(300).optional(),
  // Added 29 Sep 2026 so a form lead lands in the events log with the same
  // identity and attribution as a call click, and the two can be counted as
  // one person rather than two.
  visitorId: z.string().max(64).optional(),
  fbclid: z.string().max(200).optional(),
  ttclid: z.string().max(200).optional(),
  msclkid: z.string().max(200).optional(),
  utmContent: z.string().max(200).optional(),
  /** The browser's IANA time zone, e.g. "America/Chicago". */
  timezone: z.string().max(64).optional(),
  // Honeypot — real users never see this field, so anything in it is a bot.
  company: z.string().max(200).optional(),
})

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 })
  }

  const parsed = leadSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Please check the form and try again.', issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    )
  }

  const { company, timezone, ...lead } = parsed.data
  const visitor = contextFields(visitorContext(request, timezone))

  // Bot filled the honeypot. Return success so it does not learn anything.
  if (company) return NextResponse.json({ ok: true })

  // Rate-limit the caller, not the host.
  //
  // Every request reaches this function from Netlify's us-east-1 proxy, so the
  // address is the same for everyone: checked 19 Dec 2026, every IP stored
  // against a lead resolves to AMAZON-IAD, and one of them appears against
  // seven different Texas cities in a single day. Keying the limiter on that
  // address made this one global bucket — five form submissions a minute across
  // the whole site, and the sixth real lead got a 429 with nothing logged. The
  // phone number is the one per-person value in the payload, so a repeat
  // submitter is still limited and two customers are never one bucket.
  //
  // Checked after validation rather than before it: an unparseable or invalid
  // body is already cheap to reject, and 429ing a genuine emergency call-out is
  // by far the more expensive mistake.
  if (rateLimited(`${visitor.ip ?? 'no-ip'}|${lead.phone}`)) {
    return NextResponse.json({ ok: false, error: 'Too many requests' }, { status: 429 })
  }

  // Storing and notifying are INDEPENDENT, and both are attempted.
  //
  // This used to be a database write alone, which meant a Mongo outage —
  // unreachable cluster, missing MONGODB_URI, an IP not on the Atlas allowlist —
  // returned 503 and the lead was simply gone. For a business whose leads are
  // emergency call-outs, silently dropping one because a database was
  // unreachable is the worst failure this codebase can have.
  //
  // Now the email is the durable path and the database is the record. Either
  // one succeeding is enough to tell the customer we have them.
  const [stored, notified] = await Promise.allSettled([
    (async () => {
      await connectToDatabase()
      await LeadModel.create({ ...lead, ...visitor })

      /**
       * Mirror the submission into the events log.
       *
       * The dashboard counts a person, not a channel of contact: someone who
       * taps the call button and then fills the form is one lead who did two
       * things. That only works if both actions land in the same collection
       * under the same visitor id, which is why this is written here rather
       * than fired from the browser — a form submit that reaches the server is
       * certain, and a beacon is not.
       */
      if (lead.visitorId) {
        const classification = classifyLead({
          params: { gclid: lead.gclid, fbclid: lead.fbclid, ttclid: lead.ttclid, msclkid: lead.msclkid },
          referrer: lead.referrer,
          utmSource: lead.utmSource,
          utmMedium: lead.utmMedium,
          userAgent: visitor.userAgent,
        })
        const page = identifyPage(lead.sourcePage ?? '/')
        await EventModel.create({
          type: 'form_submit',
          visitorId: lead.visitorId,
          source: classification.source,
          sourceGroup: classification.group,
          sourceBasis: classification.basis,
          pagePath: lead.sourcePage,
          pageType: page.type,
          pageSubject: page.subject,
          landingPage: lead.landingPage,
          referrer: lead.referrer,
          gclid: lead.gclid,
          fbclid: lead.fbclid,
          ttclid: lead.ttclid,
          msclkid: lead.msclkid,
          utmSource: lead.utmSource,
          utmMedium: lead.utmMedium,
          utmCampaign: lead.utmCampaign,
          utmTerm: lead.utmTerm,
          utmContent: lead.utmContent,
          ...visitor,
        })
      }
    })(),
    sendLeadNotification(lead),
  ])

  const savedOk = stored.status === 'fulfilled'
  const emailOk = notified.status === 'fulfilled' && notified.value.ok

  if (!savedOk) {
    console.error('[leads] database write failed', {
      error: stored.reason instanceof Error ? stored.reason.message : stored.reason,
      lead,
    })
  }
  if (!emailOk) {
    const reason =
      notified.status === 'fulfilled' ? notified.value : { reason: 'threw', detail: String(notified.reason) }
    console.error('[leads] email notification failed', { reason, lead })
  }

  if (!savedOk && !emailOk) {
    // Both paths are down. The lead is only in this log line now, so it is
    // logged in full above — and the customer is told to call, which always
    // works because the number is on every screen.
    return NextResponse.json(
      { ok: false, error: 'We could not send that. Please call us — someone always answers.' },
      { status: 503 },
    )
  }

  return NextResponse.json({ ok: true })
}
