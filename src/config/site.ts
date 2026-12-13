export const site = {
  name: 'Javier Guisande Moreira',
  shortName: 'JAVIER GUISANDE',
  role: 'Developer',
  heroLines: ['Building with AI,', 'not AI building.'],
  subline:
    'Developer who cares how things work under the hood. I build across web, AI and automation, from idea to interface.',
  location: 'Vigo, Spain',
  availability: null as string | null, // TODO: 'Available for: internships / junior roles / freelance'
  cta: 'See what I do ↓',
  intro:
    'I build systems that simulate reality and make them visible: air traffic control simulators with real flight physics, AI platforms for physical businesses and autonomous agents that automate workflows. I care about architecture, not just code, and I like understanding the full system, from database to renderer. I’m finishing my DAW degree while working on Maneva, and my next target is aero/defense: I’m learning C with MISRA-C and DO-178C in mind, aiming at flight computers, simulation or mission-critical software.',
  email: 'javierguisandemoreira@gmail.com',
  links: { github: null as string | null, linkedin: null as string | null }, // TODO
  cv: null as string | null, // TODO: '/cv/Javier-Guisande-CV.pdf'
  theme: 'ice', // 'lime' | 'ember' | 'ice'
  flags: {
    preloader: true,
    smoothScroll: true,
    workFilters: true,
    headerAutoHide: false,
  },
  seo: {
    title: 'Javier Guisande Moreira — Developer (web, AI, automation)',
    description:
      'Developer in Vigo, Spain, building across web, AI and automation. Projects, a competition win, talks and an IT background.',
    ogImage: '/og/default.png',
    url: null as string | null, // TODO: production URL
  },
} as const;
