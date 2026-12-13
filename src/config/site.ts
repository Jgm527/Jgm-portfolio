export const site = {
  name: 'Javier Guisande Moreira',
  shortName: 'JAVIER GUISANDE',
  role: 'Developer',
  heroLines: ['Building with AI,', 'not AI building.'],
  subline:
    'Developer who cares how things work under the hood. I build across web, AI and automation, from idea to interface.',
  location: 'Vigo, Spain, Planet Earth',
  availability: null as string | null, // TODO: 'Available for: internships / junior roles / freelance'
  cta: 'See what I do ↓',
  intro:
    'I’m Javier, a developer based in Vigo, Spain. I came into software through systems and IT support, and I like understanding how things work under the hood, whether it’s a database schema, an automation flow or a piece of hardware. Today I build products that combine web, AI and automation, and I also teach what I learn through talks and workshops.',
  email: 'javierguisandemoreira@gmail.com',
  links: {
    github: 'https://github.com/Jgm527' as string | null,
    linkedin:
      'https://www.linkedin.com/in/javier-guisande-moreira-b82371335/' as
        string | null,
    spotify: null as string | null, // TODO: public Spotify profile URL
  },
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
