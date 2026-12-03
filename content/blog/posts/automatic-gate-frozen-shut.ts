import type { BlogPost } from '../types'

export const automaticGateFrozenShut: BlogPost = {
  slug: 'automatic-gate-frozen-shut',
  status: 'published',
  publishedAt: '2026-12-07',
  category: 'seasonal',
  title: 'Automatic Gate Frozen Shut? What to Do First',
  h1: 'Automatic Gate Frozen Shut: What to Do, and What Not to Do',
  description:
    'How to get a frozen automatic gate moving without breaking the operator, where ice actually forms, and the three things that cause most of the damage.',
  intro:
    'A frozen gate is usually ice in one small place, not ice on the whole gate. Most of the damage we repair after a freeze was done by someone trying to force it open.',
  primaryQuery: 'automatic gate frozen shut',
  image: { category: 'emergency-gate-repair', index: 2 },
  body: [
    {
      type: 'p',
      text: 'Dallas–Fort Worth gets a handful of hard freezes a year, often with rain or sleet first. That order matters: water gets into the track, the hinge knuckles and the rollers, then freezes solid overnight. In the morning the gate will not move, and the operator cannot tell the difference between ice and a parking loted in the way.',
    },
    { type: 'h2', text: 'What the operator does when the gate is frozen' },
    {
      type: 'p',
      text: 'An automatic operator is built to stop when it meets resistance. That is the safety system working. Depending on the model you will get one of these:',
    },
    {
      type: 'ul',
      items: [
        'The motor runs for a second or two and stops, then reverses.',
        'The motor hums without moving, then times out.',
        'The gate moves an inch, stops and sits there.',
        'The control board flashes an obstruction or overload code and locks out until it is reset.',
      ],
    },
    {
      type: 'p',
      text: 'All four are the operator protecting itself. The mistake is to read it as a fault and keep pressing the button. Every attempt drives the motor into a locked gate, and that is what breaks chains, shears gear teeth, bends arms and burns out motors. If the gate has stopped responding at all after several tries, see [automatic gate not working](/gate-problems/automatic-gate-not-working).',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Three button presses, then stop',
      text: 'If the gate has not moved after two or three attempts, stop. The operator has told you something is holding the gate. Nothing about pressing a fourth time changes that, and the fourth time is often the one that costs a gearbox.',
    },
    { type: 'h2', text: 'Where the ice actually is' },
    {
      type: 'p',
      text: 'It is almost never a sheet of ice across the whole gate. On the jobs we attend it is in one of five places:',
    },
    {
      type: 'table',
      head: ['Gate type', 'Where ice forms'],
      rows: [
        ['Slide gate', 'In the bottom track, where water runs and sits. Grit and leaves hold the water in place'],
        ['Slide gate', 'Around the rollers and the v-groove wheels, freezing them to the rail'],
        ['Swing gate', 'In the hinge knuckles, which hold water and seize first'],
        ['Swing gate', 'Under the leaf where it passes closest to the driveway, if the gap is tight and the concrete iced over'],
        ['Either', 'The drop rod, latch or catch, frozen into its receiver in the ground'],
      ],
    },
    {
      type: 'p',
      text: 'The drop rod is the one people miss. A swing gate with a center drop rod sunk into a ground socket will not open if that socket has filled with water and frozen, and from a distance the gate looks completely free. Check it before anything else on a double swing gate.',
    },
    { type: 'h2', text: 'Getting it moving' },
    {
      type: 'ol',
      items: [
        'Switch the operator off at the breaker or disconnect, or put it in manual release. Do not leave it live while you work at the gate.',
        'Look along the track, the hinges, the rollers and the drop rod socket and find the ice. Take the time to actually find it rather than guessing.',
        'Clear loose snow, leaves and grit out of a slide gate track with a stiff brush. Often the blockage is debris with ice around it.',
        'Pour warm water, not boiling, over the frozen point. Boiling water on cold metal or on a cold weld is a good way to crack something, and it refreezes into a worse sheet.',
        'Work the gate gently by hand in manual release. If it gives a little, keep working it until it runs free.',
        'Dry the area as best you can, then put the operator back in automatic and run one full cycle while you watch it.',
      ],
    },
    {
      type: 'callout',
      tone: 'safety',
      title: 'Do not use a heat gun, torch or de-icing salt',
      text: 'A flame or heat gun near a gate operator can damage wiring insulation, melt plastic housings and ruin paint and galvanizing. Rock salt and most de-icers attack the steel and the galvanized track, and the damage shows up months later as rust. Warm water and patience are what we use.',
    },
    { type: 'cta', variant: 'emergency' },
    { type: 'h2', text: 'What breaks when a frozen gate is forced' },
    {
      type: 'p',
      text: 'These are the repairs we see in the week after a freeze, in rough order of how often:',
    },
    {
      type: 'ul',
      items: [
        'Broken or stretched drive chain on a slide gate, which goes first because it is the weakest link by design. See [gate chain broken](/gate-problems/gate-chain-broken).',
        'Stripped gear teeth in the gearbox, which is a bigger bill than the chain.',
        'Rollers flat-spotted or seized, because they were frozen to the rail and got dragged along it. See [gate roller or wheel broken](/gate-problems/gate-roller-or-wheel-broken).',
        'A bent operator arm or mounting bracket on a swing gate, where the arm pushed against a leaf that could not move.',
        'A burned-out motor or tripped thermal cutout from repeated stalling.',
        'A gate pulled off its track, which then needs realigning as well as repairing. See [sliding gate off track](/gate-problems/sliding-gate-off-track).',
      ],
    },
    {
      type: 'p',
      text: 'Almost all of it is avoidable. The gate was not damaged by the ice. It was damaged by the motor being asked to beat the ice.',
    },
    { type: 'h2', text: 'Stopping it happening again' },
    {
      type: 'p',
      text: 'Before the next freeze, which in this area usually means sometime in January:',
    },
    {
      type: 'ul',
      items: [
        'Clear the slide gate track and keep it clear. A track with nothing in it holds far less water.',
        'Check where water drains at the gate. A low spot or a blocked drain at the gate line is what puts the water there in the first place.',
        'Move any sprinkler head that wets the gate or the track. This is worth doing anyway, because it is also the main cause of rust. See [wrought iron gate rust repair](/blog/wrought-iron-gate-rust-repair).',
        'Lubricate hinges and rollers before winter, with something suitable that does not collect grit.',
        'Know where the manual release is and how to use it, before you need it in the dark. See [how to manually open an automatic gate](/blog/how-to-manually-open-automatic-gate).',
        'If a freeze with rain is forecast and you can leave the gate open overnight, do. A gate that is already open cannot freeze shut.',
      ],
    },
    {
      type: 'p',
      text: 'If your gate has already been forced and something has given way, [emergency gate repair](/services/emergency-gate-repair) covers call-outs for gates stuck open or stuck closed, and [gate motor repair](/services/gate-motor-repair) covers the chain, gear and motor work that follows a freeze.',
    },
  ],
  faqs: [
    {
      q: 'Can I pour hot water on a frozen gate?',
      a: 'Warm water is fine and is what we use. Boiling water is not: it can crack cold metal and cold welds, it can damage paint and galvanizing, and it refreezes quickly into a thicker sheet than you started with. Warm water, poured on the one place the ice actually is, works better than a kettle poured over the whole gate.',
    },
    {
      q: 'Why does my gate open but not close in cold weather?',
      a: 'Usually ice or debris at the closed position, or a photo eye affected by condensation or frost on the lens. The gate opens freely because nothing is in the way, then meets the obstruction on the way back. Check the lenses and the latch area first, then see [gate won’t close](/gate-problems/gate-wont-close).',
    },
    {
      q: 'Should I leave my gate open during a freeze?',
      a: 'If your situation allows it, yes, and it is the simplest preventative there is. A gate parked open cannot freeze into its closed position or into a ground socket. If security means that is not an option, clear the track and the drop rod socket before the freeze arrives instead.',
    },
    {
      q: 'My gate was forced and now makes a grinding noise. What happened?',
      a: 'Grinding after a stall usually means gear or chain damage, and running it further makes it worse. Take the gate out of automatic mode and have it looked at. See [gate opener noises](/blog/gate-opener-noises-what-they-mean) for what the different sounds point to.',
    },
  ],
  related: {
    services: ['emergency-gate-repair', 'gate-motor-repair', 'sliding-gate-repair', 'swing-gate-repair'],
    symptoms: ['automatic-gate-not-working', 'gate-wont-open', 'sliding-gate-off-track', 'gate-chain-broken'],
    brands: ['all-o-matic', 'ramset'],
  },
}
