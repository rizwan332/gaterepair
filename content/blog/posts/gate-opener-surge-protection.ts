import type { BlogPost } from '../types'

export const gateOpenerSurgeProtection: BlogPost = {
  slug: 'gate-opener-surge-protection',
  status: 'published',
  publishedAt: '2026-12-24',
  category: 'buying-guides',
  title: 'Gate Opener Surge Protection: What Actually Helps',
  h1: 'Surge Protection for a Gate Opener, and Why the Board Keeps Failing',
  description:
    'Gate control boards fail from surges more often than from age. Where surges come from, why a plug-in protector will not help, and what does.',
  intro:
    'If you are on your second or third gate control board, the question is not which board to buy next. It is what keeps killing them.',
  primaryQuery: 'gate opener surge protection',
  image: { category: 'electric-gate-repair', index: 14 },
  body: [
    {
      type: 'p',
      text: 'A gate operator is in an unusually exposed position for a piece of electronics. It sits at the edge of the property, at the end of a long run of buried cable, often with a second long run to a keypad or intercom and a third to a loop in the driveway. Every one of those runs is a path for a surge to arrive on, and the board is what it arrives at.',
    },
    {
      type: 'p',
      text: 'That is why a gate board can fail two or three times on a property where nothing else in the house ever has.',
    },
    { type: 'h2', text: 'Where the surge comes from' },
    {
      type: 'p',
      text: 'Most people assume lightning, and a direct strike does happen. It is the least common of the four.',
    },
    {
      type: 'table',
      head: ['Source', 'How often', 'What it looks like afterwards'],
      rows: [
        ['Nearby strike inducing a surge on buried cable', 'Common in spring and summer storms', 'Board dead or partly dead, often with visible damage at the terminals'],
        ['Utility switching and grid faults', 'Common, and year round', 'Repeated unexplained board failures with no storm involved'],
        ['Power restored after an outage', 'Common in winter', 'Board fails on the restore rather than the cut'],
        ['Direct lightning strike', 'Rare', 'Comprehensive damage, often the motor and wiring too'],
      ],
    },
    {
      type: 'p',
      text: 'The third row is the one that surprises people. The gate survives the power cut and dies when the power comes back, because restoration brings a spike as the load reconnects. If your board failed the moment the lights came back on, that is what happened. See [gate not working after a power outage](/gate-problems/gate-not-working-after-power-outage).',
    },
    { type: 'h2', text: 'Why a plug-in surge strip does nothing here' },
    {
      type: 'p',
      text: 'This is the main thing worth taking away. A gate operator is usually hard-wired to a circuit, not plugged into an outlet, so there is nothing to plug a strip into. Even where there is an outlet in the control box, a consumer strip protects against a surge arriving on that one cord and ignores every other path.',
    },
    {
      type: 'p',
      text: 'On a gate, the surge frequently does not arrive on the mains at all. It arrives on the low-voltage wiring: the run out to the keypad, the pair going to the photo eyes, the loop wire in the driveway. Those are long conductors in the ground acting as antennas, and they connect straight to the board. Protecting the mains and leaving those unprotected is why boards keep dying on properties that already have a surge strip fitted.',
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Count the cable runs leaving your control box',
      text: 'Mains in, motor out, keypad, intercom, photo eyes, loop, exit wand. Each one is a route in. A protection scheme that covers one of seven is not really a protection scheme, and this is the single most common gap we find.',
    },
    { type: 'h2', text: 'What actually helps' },
    {
      type: 'ol',
      items: [
        'A proper ground at the gate. This is first for a reason: surge protection works by diverting energy to ground, and without a good ground rod and bond at the operator, a protector has nowhere to send it. We find ungrounded or poorly grounded gate installations regularly, and nothing else on this list works without it.',
        'A hard-wired surge protective device on the branch circuit feeding the operator, rated for the job and fitted by an electrician.',
        'Low-voltage surge suppressors on the accessory runs: keypad, intercom, photo eyes and especially the loop. These are inexpensive and they are the ones usually missing.',
        'Whole-house surge protection at the panel, which reduces what reaches the gate circuit in the first place.',
        'Getting the loop wiring right, because a badly terminated loop is both a fault source and a surge path. See [gate loop detector not working](/gate-problems/gate-loop-detector-not-working).',
        'Conduit and correct burial depth on the runs, which is as much about rodents and water as surges, but it all shows up at the same board.',
      ],
    },
    {
      type: 'p',
      text: 'Items one and three are where the value is. A ground rod and a handful of low-voltage suppressors cost a fraction of a control board, and on a property that has already lost two boards they tend to end the pattern.',
    },
    {
      type: 'callout',
      tone: 'safety',
      title: 'Grounding and branch circuit work is electrician work',
      text: 'Installing a ground rod, bonding it correctly and fitting a hard-wired protective device on the supply are electrical trades work, and getting a ground wrong can make things more dangerous rather than less. The low-voltage accessory suppressors are gate work and we fit those.',
    },
    { type: 'cta', variant: 'call' },
    { type: 'h2', text: 'How to tell a surge failure from an age failure' },
    {
      type: 'ul',
      items: [
        'Surge: the gate was working normally and stopped dead, with no gradual decline beforehand.',
        'Surge: the failure coincides with a storm, an outage or a power restoration.',
        'Surge: more than one thing died at once, for example the board and the keypad, or the board and the receiver.',
        'Surge: visible scorching, a cracked component or a blown trace on the board.',
        'Age or water: intermittent faults that came and went for weeks first, worse in wet weather. That is usually moisture, not a surge. See [water in the gate control box](/blog/water-in-gate-control-box).',
        'Age: settings drifting, limits being lost, a gate that gradually got less reliable.',
      ],
    },
    {
      type: 'p',
      text: 'The distinction is worth making before replacing the board, because a surge failure with no protection added will repeat, and a moisture failure needs the enclosure fixed rather than a suppressor.',
    },
    { type: 'h2', text: 'What to do if yours has just failed' },
    {
      type: 'p',
      text: 'Switch the operator off at the breaker rather than leaving it trying to run on a damaged board. Note what else stopped working at the same time, because that tells us which path the surge came in on. Then get it looked at before fitting a new board, so the replacement is not put in front of the same unprotected wiring.',
    },
    {
      type: 'p',
      text: 'Our [electric gate repair](/services/electric-gate-repair) work covers control board diagnosis and replacement, loop and accessory wiring, and low-voltage suppression on the accessory runs. If the board has failed more than once, that history is the useful information, so mention it when you call. Three boards in four years is a wiring and grounding problem wearing a control board’s clothes.',
    },
  ],
  faqs: [
    {
      q: 'Will a surge protector stop my gate board failing again?',
      a: 'Only if it protects the path the surge is actually using, and only if the gate is properly grounded. On most gates the vulnerable paths are the low-voltage runs to the keypad, photo eyes and driveway loop, not the mains. A mains-only protector on an ungrounded installation changes very little.',
    },
    {
      q: 'Does homeowner insurance cover a lightning-damaged gate opener?',
      a: 'Often, under the same provisions that cover other lightning damage, but it depends entirely on your policy and deductible. It is worth asking, because a comprehensive strike can take the board, motor and accessories together. Keep the failed parts and get the diagnosis in writing if you intend to claim.',
    },
    {
      q: 'My board failed right when the power came back on, not during the outage. Why?',
      a: 'Power restoration brings a voltage spike as the load reconnects, and that catches more gate boards than the outage itself does. It is a common pattern in winter here. It is also a good argument for switching the gate off at the breaker during a prolonged outage.',
    },
    {
      q: 'Is it worth protecting the loop wire?',
      a: 'Yes, and it is one of the most overlooked items. A driveway loop is a coil of wire buried in the ground connected directly to the detector and the board, which is close to an ideal surge collector. A low-voltage suppressor on the loop is cheap and it protects the most exposed input you have.',
    },
  ],
  related: {
    services: ['electric-gate-repair', 'automatic-gate-repair', 'gate-motor-repair', 'commercial-gate-repair'],
    symptoms: ['gate-circuit-board-not-working', 'gate-not-working-after-storm', 'gate-not-working-after-power-outage', 'gate-opener-has-no-power'],
    brands: ['liftmaster', 'doorking', 'hysecurity'],
  },
}
