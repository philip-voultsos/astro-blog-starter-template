export const profile = {
  name: 'Philip Voultsos',
  role: 'Sixth Form student',
  school: 'Byron College',
  location: 'Athens, Greece',
  graduation: 'Class of 2028',
  languages: 'English & Greek (Native)',
  email: 'philip@voultsos.com',
  linkedin: 'https://www.linkedin.com/in/voultsosp/',
  headshot: '/headshot.jpg',
  intro:
    "I'm a Sixth Form student at Byron College in Athens. Outside lessons, most of my time goes into student leadership, organising conferences, coaching our school's Model UN club, and getting involved in wider school life.",
  aboutLede:
    "I'm a Year 12 student in Athens, balancing Sixth Form studies with conference organising, debate coaching, and school leadership.",
  aboutSections: [
    {
      title: 'At school',
      paragraphs: [
        "I'm currently in Sixth Form at Byron College (class of 2028), taking A-Levels in Mathematics, Economics, History, and Politics alongside an Extended Project.",
        'Before Sixth Form, I completed my IGCSEs at Byron across a broad mix of subjects, including Mathematics, Physics, Computer Science, English Language and Literature, Global Perspectives, and Modern Greek.'
      ]
    },
    {
      title: 'Model UN & conference organising',
      paragraphs: [
        "I started doing Model United Nations in 2021 as a delegate and gradually moved into chairing committees and coaching younger students. Today I help run our school's weekly club and serve as Secretary-General for Byron College's international conference, which mostly comes down to keeping a large student team organised and making sure visiting students have a well-run event."
      ]
    },
    {
      title: 'Around school & beyond',
      paragraphs: [
        "Alongside MUN, I'm a Year 12 Class Representative in Senior Student Leadership, working with classmates and teachers on house events, charity initiatives, and mentoring for younger year groups.",
        "I grew up speaking both English and Greek, and outside regular schoolwork I've completed the Bronze Duke of Edinburgh's International Award, LAMDA Grade 3 in Communication and Performance, and the UKMT Intermediate Maths Challenge."
      ]
    }
  ]
} as const;

export const highlights = [
  {
    icon: 'globe',
    title: 'Conference organising',
    description:
      "Leading the student team behind Byron College's international Model UN conference, alongside chairing and debating at conferences in Greece and abroad."
  },
  {
    icon: 'forum',
    title: 'Coaching & public speaking',
    description:
      'Running weekly club sessions for younger students, helping them build confidence with research, speaking on their feet, and structured debate.'
  },
  {
    icon: 'groups',
    title: 'School community',
    description:
      'Serving as a Year 12 class representative and helping coordinate house activities, charity drives, student-run clubs, and peer mentoring.'
  }
] as const;

export const roles = [
  {
    period: '2025 – present',
    title: 'Secretary-General & Head of Organising Committee',
    organisation: 'Byron College International MUN Conference',
    description:
      'Coordinating student organisers, logistics, and study guides for an international school conference, and serving as the main link between school leadership and participants.'
  },
  {
    period: '2025 – present',
    title: 'Student Director & Instructor',
    organisation: 'Model United Nations Club, Byron College',
    description:
      'Planning and running weekly training sessions on debate procedure, research, resolution writing, and public speaking.'
  },
  {
    period: '2026 – present',
    title: 'Class Representative (Year 12)',
    organisation: 'Senior Student Leadership, Byron College',
    description:
      'Representing form group students in faculty meetings and helping organise house events, charity initiatives, and mentoring for younger students.'
  },
  {
    period: '2021 – present',
    title: 'Committee Chair & Delegate',
    organisation: 'Local & international Model UN conferences',
    description:
      'Chairing committees of up to forty delegates and competing as a delegate at conferences including Oxford GlobalVoices MUN, THIMUN, YMUNE, PLISMUN, and CGSMUN.'
  }
] as const;

export const subjects = ['Mathematics', 'Economics', 'History', 'Politics'] as const;

export const awards = [
  "Duke of Edinburgh's International Award — Bronze",
  'LAMDA Grade 3 — Communication & Performance',
  'UKMT Intermediate Maths Challenge — Bronze'
] as const;
