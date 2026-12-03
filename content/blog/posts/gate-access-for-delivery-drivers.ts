import type { BlogPost } from '../types'

export const gateAccessForDeliveryDrivers: BlogPost = {
  slug: 'gate-access-for-delivery-drivers',
  status: 'published',
  publishedAt: '2026-12-11',
  category: 'buying-guides',
  title: 'Gate Access for Delivery Drivers and Guests',
  h1: 'Letting Delivery Drivers and Holiday Guests Through the Gate',
  description:
    'December brings more deliveries and visitors than any month. The ways to let them in without handing out your code, and what each one costs you in hassle.',
  intro:
    'The December problem with a gated driveway is not security. It is that twenty people you have never met need to get in this month, and most of them will arrive while you are out.',
  primaryQuery: 'gate access for delivery drivers',
  image: { category: 'access-control', index: 7 },
  body: [
    {
      type: 'p',
      text: 'Every December we get calls from people whose gate has become a nuisance. Parcels left at the curb, a driver who propped the gate with a brick, a keypad that has been given the same four digits for six years and is now known to half of Plano. None of it is a gate fault. It is an access problem that only shows up when the traffic through the gate triples.',
    },
    {
      type: 'p',
      text: 'There are five practical ways to let someone in, and they trade convenience against control differently. Most households end up using two.',
    },
    { type: 'h2', text: 'The five options, compared' },
    {
      type: 'table',
      head: ['Method', 'Good for', 'The catch'],
      rows: [
        ['A shared keypad code', 'Repeat visitors, cleaners, family', 'A code given once is a code forever. It spreads and nobody tells you'],
        ['A second, temporary code', 'Contractors, a single delivery window', 'Only if your keypad supports multiple codes. Many do, and most are never set up that way'],
        ['A video intercom or app', 'Letting someone in while you are at work', 'Needs power, a network connection and someone to answer'],
        ['A delivery-driver access code held by the carrier', 'Regular parcels', 'You are trusting the carrier’s system, and only that carrier uses it'],
        ['Leaving the gate open on a schedule', 'A known delivery window, a party', 'Everything a gate is for, switched off for that period'],
      ],
    },
    {
      type: 'p',
      text: 'The one worth setting up properly is the second code. Most keypads and most access control boards installed in the last ten years can hold more than one code, and often dozens, each of which can be deleted on its own. Almost nobody uses that. It means the cleaner, the dog walker and the builder each get their own code, and when the builder finishes you delete theirs and nothing else changes.',
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Find out what your keypad can already do',
      text: 'Before buying anything, check the model of your existing keypad or controller and read what it supports. We regularly find systems that already handle multiple codes, timed codes and a one-time code, sitting there with a single master code programd. That is a configuration job, not a purchase.',
    },
    { type: 'h2', text: 'If you are giving out one code anyway' },
    {
      type: 'p',
      text: 'Plenty of households just want one code and an easy life. That is a reasonable choice, and it works better with a few habits:',
    },
    {
      type: 'ul',
      items: [
        'Change it in January, after the December traffic has been through. Once a year is enough for most homes.',
        'Do not use the house number, the year, or four of the same digit. Those are the first things tried.',
        'Keep it off anything written: no note taped inside the mailbox, no delivery instruction field that says the code.',
        'If a contractor has had it, change it when they finish.',
      ],
    },
    {
      type: 'p',
      text: 'The delivery instruction field is the one people do not think about. A gate code typed into a retailer’s notes box gets stored, printed on labels and read by every driver on that route for as long as the account exists.',
    },
    { type: 'h2', text: 'Keeping the gate working through the traffic' },
    {
      type: 'p',
      text: 'December is also the month gates get worked harder than any other, and the faults that follow are mechanical rather than electronic. A residential operator is usually rated for a certain number of cycles a day, and a driveway that normally sees eight cycles can see thirty in the week before Christmas.',
    },
    {
      type: 'p',
      text: 'What that produces, in the order we see it: a motor that gets hot and trips its thermal cutout after a run of cycles, a drive chain that stretches, rollers that wear, and a gate that starts reversing because the operator’s obstruction sensing is reacting to the extra load. If your gate is doing any of that in a busy week rather than a quiet one, the traffic is the clue. See [gate reverses when closing](/gate-problems/gate-reverses-when-closing) and [gate stops halfway](/gate-problems/gate-stops-halfway).',
    },
    {
      type: 'p',
      text: 'For an entrance that sees this volume all year rather than one month, the answer is a different class of operator. We went through that in [choosing a gate operator for a high-traffic entrance](/blog/high-traffic-gate-operator).',
    },
    { type: 'cta', variant: 'call' },
    { type: 'h2', text: 'The things that go wrong at the gate in December' },
    {
      type: 'ol',
      items: [
        'A driver props the gate open with a brick, a plant pot or a wheelie bin. The operator tries to close against it, the obstruction sensing fights it, and sometimes the arm or chain loses.',
        'A keypad gets the wrong code entered repeatedly and locks out, which some units do deliberately after a number of failed attempts.',
        'Someone reverses into the gate or the post in the dark. See [gate post leaning](/gate-problems/gate-post-leaning).',
        'The intercom has not been used since last Christmas and nobody notices it stopped working in August.',
        'A keypad that has been fine all year fails in the first cold snap, which is usually its battery or a damp connection rather than the keypad. See [gate keypad not working](/gate-problems/gate-keypad-not-working).',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Never let anyone prop the gate open',
      text: 'A gate held open by an object is a gate that will keep trying to close against it. Depending on the operator that means repeated stalling, a stretched chain, a bent arm or a burned-out motor. If the gate needs to stay open for an hour, use the hold-open function or the manual release, not a brick.',
    },
    { type: 'h2', text: 'What to check this week' },
    {
      type: 'ul',
      items: [
        'Press the intercom from outside and make sure it actually reaches you. Test it, do not assume it.',
        'Try every code you have given out and delete the ones you no longer recognize.',
        'Look at the photo eyes and wipe the lenses. A dirty or misaligned eye is the most common cause of a gate that will not close, and December brings leaves and grit.',
        'Make sure whoever is at home knows where the manual release is.',
        'Check the gate opens fully, not nearly fully. A gate that stops an inch short will catch a wide vehicle.',
      ],
    },
    {
      type: 'p',
      text: 'If the keypad, intercom or card reader has stopped doing what it should, [access control repair](/services/access-control-repair) covers keypads, intercoms, telephone entry and loop detectors, and we can usually program additional codes on an existing system rather than replacing it. For a wider look at what the different systems do, see [gate access control options](/blog/gate-access-control-options).',
    },
  ],
  faqs: [
    {
      q: 'Can I give a delivery driver a code that expires?',
      a: 'On many access control systems, yes. Temporary codes, codes valid for a set number of uses and codes restricted to certain hours are common features on telephone entry systems and better keypads. Whether yours can do it depends on the model, so check the manual before buying anything new.',
    },
    {
      q: 'Is it safe to leave my gate open for a delivery window?',
      a: 'It is a trade-off only you can make, but mechanically it is the kindest thing you can do to the gate. Use the operator’s hold-open or timer function rather than blocking the gate with an object, and close it again afterwards rather than leaving it open overnight.',
    },
    {
      q: 'My keypad has stopped working in the cold. Is it broken?',
      a: 'Often not. A wireless keypad in cold weather is usually a flat battery, and a wired one is usually a damp connection or a corroded terminal. Both are quick to put right. See [gate keypad not working](/gate-problems/gate-keypad-not-working).',
    },
    {
      q: 'How often should I change my gate code?',
      a: 'Once a year suits most homes, and January is a sensible time because the December visitors have all been through. Change it immediately if a contractor who had it has finished, or if you have any reason to think it has spread further than you intended.',
    },
  ],
  related: {
    services: ['access-control-repair', 'automatic-gate-repair', 'commercial-gate-repair', 'gate-motor-repair'],
    symptoms: ['gate-keypad-not-working', 'gate-reverses-when-closing', 'gate-stops-halfway', 'gate-photo-eye-not-working'],
    brands: ['doorking', 'liftmaster'],
  },
}
