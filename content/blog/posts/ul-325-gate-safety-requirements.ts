import type { BlogPost } from '../types'

export const ul325GateSafetyRequirements: BlogPost = {
  slug: 'ul-325-gate-safety-requirements',
  status: 'published',
  publishedAt: '2026-12-18',
  category: 'hoa-commercial',
  title: 'UL 325 Gate Safety Requirements in Plain English',
  h1: 'UL 325 and Gate Safety: What an HOA or Business Needs to Know',
  description:
    'What UL 325 asks of an automated gate, what the four gate classes mean, and the compliance gaps we find most often on HOA and commercial entrances.',
  intro:
    'UL 325 is the standard behind the safety devices on your gate. Most of the gaps we find are not missing equipment. They are equipment that was fitted once and has stopped working since.',
  primaryQuery: 'ul 325 gate safety requirements',
  image: { category: 'commercial-gate-repair', index: 6 },
  body: [
    {
      type: 'p',
      text: 'If you manage an HOA entrance or a commercial yard gate, UL 325 is the standard your operator was built to and the one an inspector or an insurer will ask about. It is a product safety standard for gate operators, and alongside it sits ASTM F2200, which covers how the gate itself is built and installed. Together they are what people mean by gate safety compliance.',
    },
    {
      type: 'p',
      text: 'This is a plain-English summary of what it asks for and where entrances fail it. It is not legal advice, and the authority that matters for your property is your local jurisdiction and your insurer.',
    },
    { type: 'h2', text: 'The core requirement: two independent means of protection' },
    {
      type: 'p',
      text: 'The principle is that a powered gate must not be able to trap or crush someone, and that one safety system failing must not leave the gate unprotected. In practice that means the operator has primary entrapment protection built in, and at least one additional independent device per entrapment zone.',
    },
    {
      type: 'ul',
      items: [
        'Primary protection is usually inherent obstruction sensing: the operator detects resistance and stops or reverses.',
        'Secondary protection is a separate device, most often a photo eye, or an edge sensor on the gate itself.',
        'The two have to be independent, so that one failing does not disable the other.',
        'Every entrapment zone needs covering, not just the main opening. The zones include where the gate closes, where it opens towards a wall or post, and the area a slide gate retracts into.',
      ],
    },
    {
      type: 'p',
      text: 'That last point is the one most often missed. A slide gate that retracts along a fence line creates a pinch zone at the back of its travel that people rarely think about, because nobody drives there. Children and pets do go there.',
    },
    { type: 'h2', text: 'The four operator classes' },
    {
      type: 'table',
      head: ['Class', 'Where it applies', 'Typical example'],
      rows: [
        ['Class I', 'One to four single-family homes', 'A private residential driveway'],
        ['Class II', 'Multi-family housing and commercial where the general public has access', 'An apartment complex or HOA entrance, a retail parking lot'],
        ['Class III', 'Commercial and industrial where the general public is not expected', 'A warehouse yard, a service entrance'],
        ['Class IV', 'Industrial with restricted access and supervision', 'A secured facility with trained personnel and monitoring'],
      ],
    },
    {
      type: 'p',
      text: 'Fitting the wrong class is a real and common problem. An HOA entrance is Class II, and a residential operator rated Class I on a community gate is both a compliance gap and an operator that will not survive the cycle count. We have found Class I units on apartment entrances running hundreds of cycles a day.',
    },
    {
      type: 'callout',
      tone: 'safety',
      title: 'Disabled safety devices are the most serious thing we find',
      text: 'Photo eyes get bypassed because they nuisance-trip, and the bypass gets left in. A gate with its secondary protection jumpered out is a gate with one system between it and an injury, and if that system is the operator’s own obstruction sensing, it has no backup at all. If a photo eye trips constantly, fix the photo eye.',
    },
    { type: 'h2', text: 'What we find on compliance checks' },
    {
      type: 'ol',
      items: [
        'Photo eyes misaligned, so the beam clears the gate opening instead of crossing it. Common after any impact to a post.',
        'Photo eye lenses fogged, dirty or full of insects, so the device is working but seeing nothing reliably. See [gate photo eye not working](/gate-problems/gate-photo-eye-not-working).',
        'One photo eye where the layout needs two, with the retract-side zone uncovered.',
        'Warning placards missing. UL 325 expects warning signs on both sides of the gate, and they fade, get painted over or get removed during landscaping.',
        'Manual release inaccessible, obstructed by vegetation or padlocked, which matters in a fire or a power failure.',
        'Gaps in the gate that can trap a hand or a foot, or a gate that can be climbed where ASTM F2200 asks that it cannot be.',
        'No documented inspection history, which is the one that causes the insurance problem rather than the injury.',
      ],
    },
    {
      type: 'p',
      text: 'Items one, two and three account for most of what we correct, and they are maintenance rather than money. A photo eye that has drifted out of alignment is a ten-minute adjustment. The reason it matters is that the gate reads as compliant on paper and is not compliant in fact.',
    },
    { type: 'cta', variant: 'call' },
    { type: 'h2', text: 'Loop detectors are not safety devices' },
    {
      type: 'p',
      text: 'This comes up often enough to be worth stating plainly. A vehicle loop in the driveway is a convenience and traffic control device. It detects metal, so it detects vehicles, and it does not detect a person or a dog. A loop does not count as entrapment protection and never has.',
    },
    {
      type: 'p',
      text: 'Loops do matter for keeping the gate off vehicles, and a failed one causes its own problems, including gates closing on cars. See [gate loop detector not working](/gate-problems/gate-loop-detector-not-working). They are just not the device that protects people.',
    },
    { type: 'h2', text: 'A practical inspection routine' },
    {
      type: 'p',
      text: 'For a Class II entrance, monthly is a reasonable interval for the quick checks and annually for the full review. The quick version takes a few minutes:',
    },
    {
      type: 'ul',
      items: [
        'Break each photo eye beam with an object while the gate closes and confirm the gate stops or reverses. Test every eye, not one of them.',
        'Check the edge sensors, if fitted, respond to pressure.',
        'Confirm the warning placards are present and legible on both sides.',
        'Confirm the manual release is reachable and works.',
        'Watch a full cycle for drag, noise or a gate that slams its stops.',
        'Write down that you did it, with the date. The record is part of the compliance.',
      ],
    },
    {
      type: 'p',
      text: 'The documentation is the part HOA boards tend to skip and then regret. An entrance that has been inspected and has no record of it is, from an insurer’s point of view, an entrance that has not been inspected.',
    },
    {
      type: 'p',
      text: 'Our [commercial gate repair](/services/commercial-gate-repair) work covers safety device testing and replacement, operator class assessment and photo eye and edge sensor installation on HOA and business entrances across Dallas–Fort Worth. If you also want the mechanical side on a schedule, the [HOA gate maintenance checklist](/blog/hoa-gate-maintenance-checklist) sets out what a community entrance needs through the year.',
    },
  ],
  faqs: [
    {
      q: 'Does UL 325 apply to a private home gate?',
      a: 'Your operator will have been built to UL 325 as a Class I device, and the two-means-of-protection principle applies. The inspection and documentation expectations that come with a public-access entrance do not, so a home gate is mostly a matter of keeping the safety devices working rather than maintaining records.',
    },
    {
      q: 'How many photo eyes does a gate need?',
      a: 'It depends on the entrapment zones your layout creates, not on a fixed number. A simple swing gate opening into open space may need one pair. A slide gate that retracts along a fence, or a gate that opens towards a wall, creates additional zones that need covering. The layout decides it, which is why it is worth having someone look rather than assuming one pair is enough.',
    },
    {
      q: 'Can an HOA be liable if a gate injures someone?',
      a: 'That is a question for your attorney and your insurer, and the answer turns on the facts. What we can say is what we see in practice: the entrances that cause problems are the ones with bypassed safety devices, missing placards or no inspection record, and all three are avoidable with a routine.',
    },
    {
      q: 'Our photo eyes trip constantly so we disabled them. What should we do?',
      a: 'Re-enable them and fix the cause. Nuisance tripping is usually misalignment, a dirty or fogged lens, sun hitting the receiver at certain times of day, or a failing device. All are fixable. A gate running with its secondary protection disabled is the single most serious gap we find.',
    },
  ],
  related: {
    services: ['commercial-gate-repair', 'access-control-repair', 'automatic-gate-repair', 'gate-motor-repair'],
    symptoms: ['gate-photo-eye-not-working', 'gate-reverses-when-closing', 'gate-loop-detector-not-working', 'gate-wont-close'],
    brands: ['doorking', 'hysecurity', 'liftmaster'],
  },
}
