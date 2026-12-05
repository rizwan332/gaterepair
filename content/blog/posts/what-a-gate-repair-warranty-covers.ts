import type { BlogPost } from '../types'

export const whatAGateRepairWarrantyCovers: BlogPost = {
  slug: 'what-a-gate-repair-warranty-covers',
  status: 'published',
  publishedAt: '2026-12-20',
  category: 'buying-guides',
  title: 'What a Gate Repair Warranty Should Cover',
  h1: 'What to Ask About a Gate Repair Warranty Before the Work Starts',
  description:
    'Parts warranty, labor warranty and manufacturer warranty are three different things. The questions to ask before a gate repair, and the usual exclusions.',
  intro:
    'Most disputes about gate repair warranties come from a reasonable misunderstanding: the customer thought the repair was covered, and the warranty covered the part.',
  primaryQuery: 'gate repair warranty',
  image: { category: 'automatic-gate-repair', index: 9 },
  body: [
    {
      type: 'p',
      text: 'A gate repair usually involves three separate warranties, and they rarely run for the same length of time. Knowing which is which before the work starts saves the awkward conversation later, and it is a fair question to ask any contractor, including us.',
    },
    { type: 'h2', text: 'The three warranties' },
    {
      type: 'table',
      head: ['Warranty', 'Who provides it', 'What it covers'],
      rows: [
        ['Manufacturer parts warranty', 'The maker of the operator or component', 'The part itself failing early. Usually does not include the labor to fit the replacement'],
        ['Contractor parts warranty', 'The company doing the repair', 'Parts they supplied, often matching or extending the manufacturer term'],
        ['Labor warranty', 'The company doing the repair', 'Their workmanship. If the same fault returns because of how the work was done'],
      ],
    },
    {
      type: 'p',
      text: 'The gap in the middle is where most of the trouble lives. A manufacturer sends a free replacement board under a three-year parts warranty, and someone still has to drive out, diagnose it again and fit it. If the labor warranty has expired, that visit is chargeable even though the part was free. That is normal and not a trick, but it is worth knowing in advance.',
    },
    { type: 'h2', text: 'Questions worth asking before the work' },
    {
      type: 'ol',
      items: [
        'How long is the warranty on the part, and is that the manufacturer’s term or yours?',
        'How long is the warranty on the labor, and does it cover a return visit if the same fault comes back?',
        'Is the part new, refurbished or used? All three are legitimate in gate work, and they carry different terms.',
        'If this repair does not solve it, how is the next visit handled?',
        'Is the warranty transferable if I sell the property?',
        'What voids it?',
      ],
    },
    {
      type: 'p',
      text: 'The fourth question is the most revealing one. A repair is a diagnosis plus a fix, and diagnosis on gate systems is not always right first time, because one fault masks another. A contractor who has thought about how they handle a wrong first diagnosis will have an answer ready. We wrote about how often the obvious cause is the wrong one in [three gate repairs where the obvious diagnosis was wrong](/blog/gate-repair-misdiagnosis).',
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Get it on the invoice, not in conversation',
      text: 'A warranty described at the gate and not written down is hard for anyone to honour fairly a year later, including a contractor who fully intends to. Ask for the parts term and the labor term to appear on the paperwork. Any established company will do this without blinking.',
    },
    { type: 'h2', text: 'What warranties normally exclude' },
    {
      type: 'p',
      text: 'These exclusions are standard across the trade, and they are reasonable once you see why:',
    },
    {
      type: 'ul',
      items: [
        'Storm, flood, lightning and surge damage. That is an insurance matter, not a workmanship one. See [gate not working after a storm](/gate-problems/gate-not-working-after-storm).',
        'Impact damage. A vehicle reversing into the gate is not a failed repair.',
        'Damage from forcing a stuck gate. If a gate was jammed and the button was pressed twenty times, the broken chain is not a warranty claim.',
        'Wear items at the end of their life: batteries, rollers, chains and bulbs are consumables.',
        'Work by others on the same system afterwards.',
        'Ground movement that puts the gate out of alignment again. In clay soil this is a maintenance reality, not a defect.',
        'Corrosion from sprinkler spray, which is the most common avoidable cause of gate damage we see.',
      ],
    },
    {
      type: 'p',
      text: 'That last pair come up often in this area. A gate repaired correctly in spring can be dragging again by autumn because the post moved with the soil, and no warranty covers the weather. It is worth asking at the time of repair whether the alignment is likely to shift and what the options are, rather than discovering it later.',
    },
    { type: 'cta', variant: 'call' },
    { type: 'h2', text: 'How to keep a warranty intact' },
    {
      type: 'ul',
      items: [
        'Keep the invoice and any model or serial numbers. A warranty claim without a record of the original work is difficult for everyone.',
        'Report a recurring fault promptly rather than living with it. A fault that has been happening for months is harder to attribute.',
        'Do not force a gate that has stopped. See [how to manually open an automatic gate](/blog/how-to-manually-open-automatic-gate) for the correct way to move it.',
        'Have the annual service done, if the warranty asks for it. Some manufacturer terms on commercial operators require documented maintenance.',
        'Do not let a third party modify the system during the term without checking what it does to the cover.',
      ],
    },
    { type: 'h2', text: 'The part nobody writes down' },
    {
      type: 'p',
      text: 'A warranty is only as good as the company behind it, and gate work in any metro area has a lot of turnover. A five-year warranty from a business that does not exist in two years is worth nothing, and that is not something you can tell from the paperwork.',
    },
    {
      type: 'p',
      text: 'The things that do tell you something: how long they have been working in the area, whether they carry parts for the brands they service, whether they will put the terms in writing without being pushed, and whether they answer the phone when you call back. You can read ours on the [warranty page](/warranty), and what previous customers have said on [testimonials](/testimonials).',
    },
    {
      type: 'p',
      text: 'If you have a repair coming up, the short version is to ask two questions and get the answers on the invoice: how long on the part, how long on the labor. Everything else on this page follows from those. Our [automatic gate repair](/services/automatic-gate-repair) and [gate motor repair](/services/gate-motor-repair) work is quoted with the terms stated up front, and if you want them explained before you book, that is what the [contact page](/contact) is for.',
    },
  ],
  faqs: [
    {
      q: 'Does a gate repair warranty cover a return visit?',
      a: 'That depends on the labor warranty, which is separate from the parts warranty. A parts warranty replaces the part; it does not always pay for the visit to fit it. Ask specifically whether a return visit for the same fault is covered, and for how long, and get that written on the invoice.',
    },
    {
      q: 'Is a refurbished gate control board acceptable?',
      a: 'It can be, and for discontinued operators it is sometimes the only board available. The things to establish are that you are told it is refurbished before the work, and what warranty it carries, which is usually shorter than a new part. A refurbished board fitted without being disclosed is the problem, not refurbishment itself.',
    },
    {
      q: 'My gate broke again a month after a repair. Is that covered?',
      a: 'If the same fault has returned, that is what a labor warranty is for, and a reputable company will come back. If it is a different fault on an old system, it is probably a separate repair. The distinction matters, so describe the symptoms precisely when you call rather than saying it broke again.',
    },
    {
      q: 'Does the manufacturer warranty transfer if I sell the house?',
      a: 'Some do and some do not, and the same goes for contractor warranties. If you are buying a property with an automated gate, ask for the original paperwork, and if you are selling, it is worth finding it. Without a record there is usually no claim.',
    },
  ],
  related: {
    services: ['automatic-gate-repair', 'gate-motor-repair', 'electric-gate-repair', 'commercial-gate-repair'],
    symptoms: ['gate-not-working-after-storm', 'gate-circuit-board-not-working', 'gate-motor-not-working'],
    brands: ['liftmaster', 'faac'],
  },
}
