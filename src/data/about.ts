/**
 * Content of the About page. Personal prose lives here; UI strings stay in
 * copy.ts.
 *
 * TODO: keep adding what Javier shares: things he believes, experiences,
 * what shaped him.
 */
export const about = {
  title: 'More about me',
  intro: [
    'I’m Javier. This is the part of the site that isn’t a CV: what I’m into, what I believe, and the things that shaped how I see technology.',
  ],
  blocks: [
    {
      title: 'GNÓTHI, a mirror with memory',
      paragraphs: [
        'GNÓTHI is my final project: a personal intelligence platform, private and local-first. It starts from an asymmetry I couldn’t unsee: we document everything about everyone else, and almost nothing about ourselves.',
        'The name comes from γνῶθι σεαυτόν, “know yourself”, the motto at Delphi. In Greece that wasn’t passive introspection: it was an active practice of self-government. GNÓTHI tries to bring that practice back with AI, as a mirror with memory that reveals patterns instead of judging them.',
        'Technically it’s built on a bet about how technology will evolve: on-device AI, private by default, running on your own hardware instead of someone else’s server. Today that means a hybrid MVP; the roadmap points to fully local in a few years. Designing for that future from day one is the whole point.',
      ],
    },
    {
      title: 'Aviation, and why it thinks differently',
      paragraphs: [
        'I got into aviation about five years ago, through cars and motorsport. It has taught me a lot, but the most interesting thing is not the flying.',
        'It’s crew resource management (CRM), and I don’t understand why it isn’t applied systematically in other industries. A small example: when something looks odd, the most junior person gives their opinion first, so the most experienced one doesn’t condition everyone else’s. It forces you to build your own judgement instead of borrowing someone else’s.',
        'Then there’s the engineering side: everything specified, redundancies everywhere, nothing left to chance. That attention to detail is what turned my interest in aviation into an interest in aerospace and defense.',
      ],
    },
  ],
  elsewhereLabel: 'Elsewhere',
} as const;
