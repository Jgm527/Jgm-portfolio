interface FormalEducation {
  title: string;
  place: string | null;
  dates: string | null;
  note: string;
  status?: string;
}

interface EventAttended {
  title: string;
  dates: string;
  note: string;
}

export const education: { formal: FormalEducation[]; events: EventAttended[] } =
  {
    formal: [
      {
        title: 'Higher VET in Web Application Development (DAW)',
        place: 'IES de Teis, Vigo',
        dates: 'September 2025 – June 2027', // TODO: confirm current dates
        note: 'EQF level 5. Coursework includes Terminal ATC-79 and Atlantic Airlines. The degree turns a foundation in systems and networking into full-stack web products.',
      },
      {
        title: 'Intermediate VET in Microcomputer Systems and Networks',
        place: 'IES de Teis, Vigo',
        dates: 'September 2023 – June 2025',
        note: 'EQF level 4. Hands-on with computer systems, networking, operating systems and hardware, plus a work placement at NortConsulting Soluciones.',
      },
      {
        title: 'Intermediate VET in Vehicle Electromechanics',
        place: 'CIFP Valentín Paz Andrade',
        dates: 'September 2022 – June 2023',
        note: 'Started in vehicle electromechanics before moving to software; the hands-on engineering mindset carried over.',
        status: 'Not completed',
      },
    ],
    events: [
      {
        title: 'DevFest Santiago de Compostela 2026',
        dates: '4–5 November 2026', // TODO: confirm days and hours
        note: 'The annual developer event of the GDG chapter, at the ETSE of the University of Santiago de Compostela. Talks and workshops on AI, web, mobile and cloud development.',
      },
      {
        title: 'VI Encontro CIBER.gal 2026',
        dates: '4–6 November 2026',
        note: 'Galicia’s reference cybersecurity meeting, promoted by the Xunta through AMTEGA and co-organised by the Galician Professional Association of Computer Engineering. Cidade da Cultura de Galicia, Santiago de Compostela. Talks and workshops on cybersecurity.',
      },
    ],
  };
// Left out of the site on purpose (kept in the CV): lower secondary education.
