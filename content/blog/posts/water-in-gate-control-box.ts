import type { BlogPost } from '../types'

export const waterInGateControlBox: BlogPost = {
  slug: 'water-in-gate-control-box',
  status: 'published',
  publishedAt: '2026-12-09',
  category: 'troubleshooting',
  title: 'Water in the Gate Control Box: Signs and Fixes',
  h1: 'Water in the Gate Control Box: How It Gets In and What It Does',
  description:
    'Water in a gate control box causes faults that come and go with the weather. Where it gets in, what it corrodes first, and why drying it is not enough.',
  intro:
    'A gate that misbehaves after rain and behaves itself once things dry out is telling you where to look. Water in the control box produces faults that no amount of resetting will fix.',
  primaryQuery: 'water in gate control box',
  image: { category: 'electric-gate-repair', index: 2 },
  body: [
    {
      type: 'p',
      text: 'The control box is the weak point of an outdoor gate system. Everything else is steel in the open air, built for it. The board inside the box is electronics in a plastic or metal enclosure that has to keep water out for fifteen years while sitting in full sun, and the seals, gaskets and cable entries are what eventually let it down.',
    },
    {
      type: 'p',
      text: 'This is a winter article because Dallas–Fort Worth gets most of its sustained rain between November and March, and because condensation is worse when cold nights follow warm days. The same box that was dry all summer can run damp for weeks in December.',
    },
    { type: 'h2', text: 'The symptoms that point at water' },
    {
      type: 'p',
      text: 'What makes water different from an ordinary electrical fault is that it comes and goes, and it tracks the weather rather than the usage.',
    },
    {
      type: 'ul',
      items: [
        'The gate works in dry weather and plays up after rain, then recovers a day or two later.',
        'It opens by itself, or closes by itself, with no command. Water bridging a terminal looks exactly like someone pressing a button. See [gate opens by itself](/gate-problems/gate-opens-by-itself).',
        'It responds to the keypad but not the remote, or the other way around, and which one works changes.',
        'The board resets itself mid-cycle, or the display blanks and comes back.',
        'A breaker or GFCI trips when the gate runs, or trips overnight with the gate idle.',
        'Faults clear when you open the box and leave it open, which is the clearest sign of all.',
      ],
    },
    {
      type: 'p',
      text: 'A gate that opens by itself frightens people, and understandably. It is usually one of three things: a stuck button somewhere, a loop detector fault, or moisture across a terminal block. The third is the most common after a wet week.',
    },
    { type: 'h2', text: 'How water gets in' },
    {
      type: 'table',
      head: ['Route in', 'What it looks like'],
      rows: [
        ['Cable entries from below with no drip loop', 'Water runs down the cable and straight into the box. The commonest route by far'],
        ['A perished door gasket', 'Hardened, cracked or flattened rubber around the lid. Sun does this in a few years'],
        ['Screw holes drilled in the top of the enclosure', 'Someone mounted an accessory through the lid. Every hole on a top surface leaks eventually'],
        ['A lid left unlatched or a missing screw', 'Found on a surprising number of boxes, usually after the last service call'],
        ['Condensation', 'No leak at all. Warm damp air gets in during the day and condenses on cold metal overnight'],
        ['Sprinkler spray', 'A head aimed at the gate that also hits the box twice a day'],
      ],
    },
    {
      type: 'p',
      text: 'Condensation is the one that surprises people, because the box can be genuinely watertight and still run wet inside. If you find rust and damp with no obvious entry point, that is usually what has happened, and the fix is ventilation and a drain path rather than more sealant.',
    },
    { type: 'h2', text: 'What the water damages, and in what order' },
    {
      type: 'ol',
      items: [
        'Terminal blocks and screw terminals go first. Green or white powder on the terminals, and a connection that reads fine one day and open the next.',
        'Relay contacts corrode, so a relay clicks but does not pass current. The gate hums or does nothing while the board thinks it has sent the command.',
        'The transformer and low-voltage supply, which then browns out under load and resets the board when the motor starts.',
        'Board traces, which corrode through. This is the point at which the board needs replacing rather than cleaning.',
        'The motor windings, if water has tracked down the conduit into the operator itself. This is the expensive end of the sequence.',
      ],
    },
    {
      type: 'p',
      text: 'If the board has reached stage four, no amount of drying brings it back. The copper is gone. See [gate circuit board not working](/gate-problems/gate-circuit-board-not-working) for how that failure presents.',
    },
    {
      type: 'callout',
      tone: 'safety',
      title: 'Kill the power before you open a wet box',
      text: 'A control box with water in it may have live terminals in contact with that water, and the enclosure itself can be live. Switch off at the breaker or the disconnect, not just at the operator, before you open the lid. If you are not sure which breaker it is, that is a reason to call someone rather than guess.',
    },
    { type: 'cta', variant: 'call' },
    { type: 'h2', text: 'Why drying it out does not finish the job' },
    {
      type: 'p',
      text: 'Drying a board often does get the gate working again, and that is what makes it a trap. The corrosion is still there, still spreading, and the water will come back on the next wet week. We have been called back to gates that were dried out three times before anyone looked for the entry point.',
    },
    {
      type: 'p',
      text: 'A repair that holds has three parts. Find and close the route in. Clean or replace what the water corroded. Then give the box a way to stay dry: a proper drip loop on every cable so water runs off before the entry, a new gasket if the old one has hardened, cable glands in the holes that should have them, and sealant only where it belongs, which is not over a drain hole. Boxes have weep holes at the bottom for a reason, and sealing them shut is a common and well-meant mistake.',
    },
    {
      type: 'p',
      text: 'Our [electric gate repair](/services/electric-gate-repair) work covers control board diagnosis, terminal and relay replacement and enclosure sealing, and we would rather fix the cause than dry the symptom.',
    },
    { type: 'h2', text: 'What you can do yourself' },
    {
      type: 'ul',
      items: [
        'With the power off, look at the lid gasket and whether the lid closes square on it.',
        'Check whether the cables enter from below and whether they loop downward before they enter. A cable that runs downhill into the box brings water with it.',
        'Look for holes in the top surface of the enclosure that are not sealed.',
        'Check the weep holes at the bottom are clear, and have not been sealed over.',
        'Find the sprinkler heads near the gate and watch a cycle. Move anything that wets the box or the operator.',
        'Keep vegetation off the enclosure, because it holds moisture against it.',
      ],
    },
    {
      type: 'p',
      text: 'If you find standing water, green terminals or a board with white residue on it, stop there. Those need the board assessed rather than cleaned with household products, and a gate that opens by itself should be taken out of automatic mode until it is sorted. A gate that opens unbidden onto a street is a safety problem, not just an inconvenience.',
    },
  ],
  faqs: [
    {
      q: 'Can a wet gate control board be saved?',
      a: 'Sometimes, if the water has only reached the terminals and relays and it is caught early. Once corrosion has eaten through the traces on the board itself, it has to be replaced. The deciding factor is usually how long the box has been getting wet rather than how wet it is today.',
    },
    {
      q: 'Why does my gate only play up when it rains?',
      a: 'That pattern almost always means moisture is bridging something it should not, either in the control box, in a junction, or at a photo eye or keypad. Faults that follow the weather rather than the usage are moisture faults. Dry weather dries the bridge and the gate behaves, which is why the problem seems to fix itself.',
    },
    {
      q: 'Should I seal the holes in the bottom of my gate control box?',
      a: 'No. Those are drain holes, and they are there so that any water that does get in can run out. Sealing them turns the enclosure into a bucket. Seal the top and the sides, and leave the bottom alone.',
    },
    {
      q: 'My gate works after a power cut but faults the next rainy day. Same problem?',
      a: 'Possibly. A brownout or surge and a damp board can produce similar resets. See [gate not working after a power outage](/gate-problems/gate-not-working-after-power-outage) and [gate not working after a storm](/gate-problems/gate-not-working-after-storm), and if the faults track the rain rather than the outages, look at the box.',
    },
  ],
  related: {
    services: ['electric-gate-repair', 'automatic-gate-repair', 'gate-motor-repair', 'access-control-repair'],
    symptoms: ['gate-circuit-board-not-working', 'gate-opens-by-itself', 'gate-not-working-after-storm', 'gate-opener-has-no-power'],
    brands: ['liftmaster', 'doorking'],
  },
}
