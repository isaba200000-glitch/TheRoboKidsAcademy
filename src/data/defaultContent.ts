import type { AcademyContent } from '../types/academy';

export const ACADEMY_ASSETS = {
  academyLogo: '/images/robo-kids-academy-logo.jpeg',
  roboticsKit: '/src/assets/images/course_robotics_kit_1798648140851.jpg',
  pythonDesk: '/src/assets/images/course_python_coding_1798648142390.jpg',
  cppDesk: '/src/assets/images/course_cpp_programming_1798648141340.jpg',
  electronicsLab: '/src/assets/images/course_electronics_lab_1798648143103.jpg',
  palashbariSeminar: '/images/palashbari-seminar.jpeg',
  palashbariSeminarStudents: '/images/palashbari-seminar-students.jpeg',
  palashbariSeminarCppSlide: '/images/palashbari-seminar-cpp-slide.jpeg',
  palashbariSeminarStage: '/images/palashbari-seminar-stage.jpeg',
  founderIsaba: '/images/founder-mohammad-isaba-islam.jpeg',
  founderWashiq: '/images/founder-washiq-jahed-yafi.jpeg',
  teacherFahim: '/images/teacher-fahim-foysal.jpeg',
  teacherRajbir: '/images/teacher-rajbir-chakraborty.jpeg',
  quizPoster: '/images/rka-quiz-competition-poster.jpeg',
  stemQuiz2026Banner: '/images/stem-quiz-2026-banner.jpeg',
  season1WinnerWafiq: '/images/stem-olympiad-season-1-winner.jpeg',
  season1WinnerRahabi: '/images/season-1-winner-rahabi-hasan-amit.jpeg',
  season1MedalCloseUp: '/images/season-1-certificate-medal.jpeg',
  season2Poster: '/images/stem-olympiad-season-2-poster.jpeg',
} as const;

export const SEMINAR_PHOTOS = [
  {
    id: 'seminar-stage-presentation',
    title: 'Speaker Addressing Students at Palashbari Seminar',
    caption:
      'Guest presentation addressing participating students during the joint seminar organised with Scientific Knowledge of Bangladesh (SKBD) and Sylhet Robotics Club.',
    imageUrl: ACADEMY_ASSETS.palashbariSeminarStage,
  },
  {
    id: 'seminar-students-audience',
    title: 'Participating Students & Presentation Desk',
    caption:
      'Students attending the Palashbari, Gaibandha session covering introductory programming concepts and an overview of the STEM Olympiad.',
    imageUrl: ACADEMY_ASSETS.palashbariSeminarStudents,
  },
  {
    id: 'seminar-cpp-slide',
    title: 'Introduction to C++ Presentation Slide',
    caption:
      'Session slide illustrating how major technology companies use C++ and Python in real-world software engineering and robotics.',
    imageUrl: ACADEMY_ASSETS.palashbariSeminarCppSlide,
  },
  {
    id: 'seminar-hall-overview',
    title: 'Palashbari Seminar Session Overview',
    caption:
      'Wider view of the seminar room during the collaborative session in Palashbari, Gaibandha.',
    imageUrl: ACADEMY_ASSETS.palashbariSeminar,
  },
] as const;

export function getProfileObjectPosition(idOrName: string): string {
  const key = idOrName.toLowerCase();
  if (key.includes('washiq')) return 'object-[68%_54%]';
  if (key.includes('isaba')) return 'object-[50%_20%]';
  if (key.includes('fahim')) return 'object-[44%_22%]';
  if (key.includes('rajbir')) return 'object-[50%_25%]';
  return 'object-top';
}

export const STEM_OLYMPIAD_REGISTRATION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScT2zxjqSCsbb-XMMgCJmnW3z4952Y1JwThRf1U_K1C4mmvZg/viewform?usp=publish-editor';

export const CAMPUS_AMBASSADOR_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeCr4N6n3N5tyrGW6sSSzDe5dQFfpQgJXAyvLBfPnLCSWkMmw/viewform?usp=dialog';

export const CLUB_PARTNER_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSd4N7I_5e8XL4NwMG123AZJjsV5zQ6KIxiNsEIzTnF2oJMMXw/viewform?usp=dialog';

export interface SeasonHighlightPhoto {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  caption: string;
  matClass: string;
}

export const SEASON_1_HIGHLIGHTS: SeasonHighlightPhoto[] = [
  {
    id: 'wafiq-jahed-eshan',
    title: 'Wafiq Jahed Eshan',
    subtitle: 'Silver Award Recipient · STEM Quiz Competition 2026',
    imageUrl: ACADEMY_ASSETS.season1WinnerWafiq,
    caption:
      'Wafiq Jahed Eshan holding his Silver Award medal and Certificate of Achievement from the STEM Quiz Competition 2026, organised by Robo Kids Academy in collaboration with Urdhogami Aerospace.',
    matClass: 'bg-[#F2EFE8]',
  },
  {
    id: 'md-rahabi-hasan-amit',
    title: 'Md. Rahabi Hasan Amit',
    subtitle: 'Silver Award Recipient · STEM Quiz Competition 2026',
    imageUrl: ACADEMY_ASSETS.season1WinnerRahabi,
    caption:
      'Md. Rahabi Hasan Amit pictured with his Silver Award medal and Certificate of Achievement awarded for outstanding achievement in the STEM Quiz Competition 2026.',
    matClass: 'bg-[#F4F1EA]',
  },
  {
    id: 'silver-award-certificate-medal',
    title: 'Silver Award Medal & Certificate',
    subtitle: 'Official Award Recognition · Season 1',
    imageUrl: ACADEMY_ASSETS.season1MedalCloseUp,
    caption:
      'Close-up view of the STEM Quiz Competition Silver Award medal and official Certificate of Achievement signed by Washiq Yafi (Founder & Co-CEO, Robo Kids Academy), Md. Shahariya Fahim (Co-Founder & CEO, Urdhogami Aerospace), and Isaba Islam (Co-Founder & CEO, Robo Kids Academy).',
    matClass: 'bg-[#F2EFE8]',
  },
];

export const SEASON_2_POSTER_HIGHLIGHTS = [
  { label: 'Tentative Date', value: '6 February 2027' },
  { label: 'Venue', value: 'Online' },
  { label: 'Registration Deadline', value: '20 January 2027' },
  { label: 'Entry Fee', value: '৳150' },
  { label: 'Tracks', value: 'Project Showcase & STEM Quiz' },
  { label: 'Recognition', value: 'Champion, Runner-up, Special Awards & Certificate for all' },
] as const;

export const HOMEPAGE_SHOWCASE_SLIDES = [
  {
    id: 'official-quiz-poster',
    category: 'Official Academy Poster',
    title: 'Robo Kids Academy Quiz Competition',
    description:
      'An official Robo Kids Academy poster inviting students across Junior (Grades 1–5), Teenage (Grades 6–8), and Senior (Grades 9–12) categories to think, learn, compete, and build confidence.',
    imageUrl: ACADEMY_ASSETS.quizPoster,
    linkTo: '/gallery',
    linkLabel: 'Explore the Gallery',
    isContain: true,
    matClass: 'bg-[#F7F9FC]',
  },
  {
    id: 'season-1-banner',
    category: 'Season 1 Highlight',
    title: 'STEM Quiz Competition 2026 · Robo Kids Academy × Urdhogami Aerospace',
    description:
      'Our collaborative STEM Quiz Competition 2026 united science, technology, engineering, and mathematics learners, recognising Silver Award recipients with medals and official certificates.',
    imageUrl: ACADEMY_ASSETS.stemQuiz2026Banner,
    linkTo: '/events/stem-olympiad-season-1',
    linkLabel: 'View Season 1 Winners',
    isContain: true,
    matClass: 'bg-[#F4F6FA]',
  },
  {
    id: 'palashbari-seminar',
    category: 'Community Outreach',
    title: 'Educational Seminar in Palashbari, Gaibandha',
    description:
      'Conducted alongside Scientific Knowledge of Bangladesh (SKBD) and Sylhet Robotics Club, introducing students to C++ programming and the upcoming STEM Olympiad in the presence of local district leadership.',
    imageUrl: ACADEMY_ASSETS.palashbariSeminar,
    linkTo: '/events/educational-seminars-and-community-stem',
    linkLabel: 'Read Seminar Story',
    isContain: false,
    matClass: 'bg-[#101C35]/5',
  },
  {
    id: 'season-2-announcement',
    category: 'Upcoming Competition',
    title: 'STEM Olympiad Season 2 — Registration Open',
    description:
      'Jointly presented by Robo Kids Academy and Sylhet Robotics Club. Participate online in STEM Quiz or Project Showcase across Primary, Junior, and Senior categories.',
    imageUrl: ACADEMY_ASSETS.season2Poster,
    linkTo: '/events/stem-olympiad-season-2',
    linkLabel: 'View Season 2 Details',
    isContain: true,
    matClass: 'bg-[#0C1D42]',
  },
] as const;

export const DEFAULT_ACADEMY_CONTENT: AcademyContent = {
  courses: [
    {
      id: 'robotics',
      slug: 'robotics',
      name: 'Robotics',
      shortDescription:
        'A welcoming, hands-on journey into engineering, sensors, actuators, and microcontrollers. Students build real understanding from foundational parts up to guided robot movement and practical control.',
      description:
        'A beginner-friendly robotics course designed to introduce students to robotics, engineering concepts, and practical robot development. Students start from the fundamentals and gradually progress to hands-on robot control and applied robotics exercises.',
      duration: '3–6 months',
      feeAmount: '2,500 BDT',
      feeBasis: 'unspecified',
      teacherName: 'Fahim Foysal',
      teacherSlug: 'fahim-foysal',
      topics: [
        'Introduction to robotics',
        'Basic engineering concepts',
        'Electronic components',
        'Sensors and actuators',
        'Microcontroller fundamentals',
        'Robot movement and control',
        'Basic programming for robotics',
        'Practical robotics exercises',
      ],
      audience:
        'School students and beginners curious about how robots are designed, wired, programmed, and controlled—no prior robotics experience required.',
      learningApproach:
        'Structured lessons moving step by step from core mechanical and electronic fundamentals into guided, practical robotics exercises.',
      imageUrl: ACADEMY_ASSETS.roboticsKit,
      imageCaption: 'Illustrative educational robotics kit for course overview.',
      sortOrder: 1,
    },
    {
      id: 'python-programming',
      slug: 'python-programming',
      name: 'Python Programming',
      shortDescription:
        'Designed to turn complete beginners into thoughtful young programmers. Learners practice logical reasoning, loops, functions, and data collections step by step with teacher-guided coding exercises.',
      description:
        'Learn Python programming from the foundations and develop logical thinking and programming skills through practical exercises. Students progress carefully from basic syntax and data types toward functions, collections, and introductory advanced concepts.',
      duration: '3–6 months',
      feeAmount: '3,000 BDT',
      feeBasis: 'unspecified',
      teacherName: 'Rajbir Chakraborty',
      teacherSlug: 'rajbir-chakraborty',
      topics: [
        'Introduction to programming',
        'Variables and data types',
        'Input and output',
        'Operators',
        'Conditional statements',
        'Loops',
        'Functions',
        'Lists and dictionaries',
        'Problem-solving',
        'Practical programming exercises',
        'Introduction to more advanced Python concepts',
      ],
      audience:
        'Beginners, school students, and young learners who want a clear, structured introduction to writing real programs and solving logical problems.',
      learningApproach:
        'Concept-by-concept instruction paired with hands-on coding exercises so learners practice writing, reading, and debugging Python code directly.',
      imageUrl: ACADEMY_ASSETS.pythonDesk,
      imageCaption: 'Illustrative Python programming study setup.',
      sortOrder: 2,
    },
    {
      id: 'cpp-programming',
      slug: 'cpp-programming',
      name: 'C++ Programming',
      shortDescription:
        'Strong foundational computer science for curious students and future problem-solvers. Covers syntax, arrays, pointers, object-oriented programming, and structured algorithmic challenges.',
      description:
        'A structured programming course that teaches students C++ from the fundamentals to more advanced programming concepts. Learners build strong algorithmic thinking through consistent practice and practical programming challenges.',
      duration: '4–7 months',
      feeAmount: '3,000 BDT',
      feeBasis: 'per month',
      teacherName: 'Rajbir Chakraborty',
      teacherSlug: 'rajbir-chakraborty',
      topics: [
        'Introduction to C++',
        'Variables and data types',
        'Input and output',
        'Operators',
        'Conditional statements',
        'Loops',
        'Functions',
        'Arrays',
        'Strings',
        'Pointers and references',
        'Object-oriented programming',
        'Problem-solving',
        'Practical programming challenges',
      ],
      audience:
        'Students and aspiring programmers ready to build strong foundational computer science and structured problem-solving skills in C++.',
      learningApproach:
        'Teacher-guided lessons progressing systematically from basic input/output to object-oriented design and practical programming challenges.',
      imageUrl: ACADEMY_ASSETS.cppDesk,
      imageCaption: 'Illustrative C++ and algorithmic problem-solving workspace.',
      sortOrder: 3,
    },
    {
      id: 'electronics',
      slug: 'electronics',
      name: 'Electronics',
      shortDescription:
        'Understand how everyday electronics actually work from the inside out. Students explore voltage, current, resistors, breadboards, circuit diagrams, and safe hands-on circuit construction.',
      description:
        'An introductory electronics course that teaches students how electronic components and circuits work, starting from the basics. Learners move steadily from electrical principles to reading circuit diagrams and constructing practical circuits.',
      duration: '3–6 months',
      feeAmount: '2,000 BDT',
      feeBasis: 'unspecified',
      teacherName: 'Fahim Foysal',
      teacherSlug: 'fahim-foysal',
      topics: [
        'Introduction to electronics',
        'Voltage, current and resistance',
        'Basic electronic components',
        'Resistors and capacitors',
        'LEDs and switches',
        'Breadboards',
        'Circuit diagrams',
        'Series and parallel circuits',
        'Sensors',
        'Basic circuit construction',
        'Practical electronics exercises',
      ],
      audience:
        'School students and beginners who want to understand everyday electronics safely from scratch before stepping into microcontrollers and robotics.',
      learningApproach:
        'Hands-on circuit exploration starting from voltage, current, and resistance and advancing through breadboard wiring and practical exercises.',
      imageUrl: ACADEMY_ASSETS.electronicsLab,
      imageCaption: 'Illustrative breadboard and circuit schematic workspace.',
      sortOrder: 4,
    },
  ],
  teachers: [
    {
      id: 'fahim-foysal',
      slug: 'fahim-foysal',
      name: 'Fahim Foysal',
      teachingAreas: ['Robotics', 'Electronics'],
      summary:
        'Leads instruction across Robotics and Electronics at Robo Kids Academy, guiding students from foundational components, circuits, and engineering principles toward practical breadboard assembly, sensors, and robot control.',
      bio: 'Student of Electrical and Electronic Engineering (EEE) at Shahjalal University of Science and Technology (SUST), Sylhet.',
      photoUrl: ACADEMY_ASSETS.teacherFahim,
      sortOrder: 1,
    },
    {
      id: 'rajbir-chakraborty',
      slug: 'rajbir-chakraborty',
      name: 'Rajbir Chakraborty',
      teachingAreas: ['Python Programming', 'C++ Programming'],
      summary:
        'Teaches Python Programming and C++ Programming, focusing on clear programming foundations, logical thinking, structured syntax, and step-by-step problem-solving through practical exercises and challenges.',
      bio: '',
      photoUrl: ACADEMY_ASSETS.teacherRajbir,
      sortOrder: 2,
    },
  ],
  founders: [
    {
      id: 'mohammad-isaba-islam',
      name: 'Mohammad Isaba Islam',
      role: 'Founder & Co-CEO',
      bio: '',
      photoUrl: ACADEMY_ASSETS.founderIsaba,
      sortOrder: 1,
    },
    {
      id: 'washiq-jahed-yafi',
      name: 'Washiq Jahed Yafi',
      role: 'Founder & Co-CEO',
      bio: '',
      photoUrl: ACADEMY_ASSETS.founderWashiq,
      sortOrder: 2,
    },
  ],
  events: [
    {
      id: 'educational-seminars-stem',
      slug: 'educational-seminars-and-community-stem',
      title: 'Educational Seminars and Community STEM Activities',
      location: 'Rajshahi & Palashbari, Gaibandha',
      dateLabel: 'Collaborative Initiative',
      summary:
        'A joint seminar held in Palashbari, Gaibandha introducing students to C++ programming and previewing the upcoming STEM Olympiad, attended by the Deputy Commissioner of Gaibandha District and the UNO of Palashbari Upazila.',
      description:
        'In Palashbari, Gaibandha, Robo Kids Academy and Sylhet Robotics Club partnered with Scientific Knowledge of Bangladesh (SKBD) to host an educational seminar for local students.\n\nThe session walked learners through the fundamentals of C++ programming and introduced the upcoming STEM Olympiad, helping participants understand what to expect and how to get involved.\n\nThe programme was graced by the Deputy Commissioner (DC) of Gaibandha District and the Upazila Nirbahi Officer (UNO) of Palashbari Upazila.\n\nOrganisers extend sincere gratitude to SKBD, the attending guests, volunteers, and every student who participated. Together, the partners remain committed to expanding practical opportunities in programming, robotics, science, and technology across Bangladesh.',
      collaborators: [
        'Scientific Knowledge of Bangladesh (SKBD)',
        'Sylhet Robotics Club',
        'Robo Kids Academy',
      ],
      imageUrl: ACADEMY_ASSETS.palashbariSeminar,
      imageStatusNote: 'Seminar session at Palashbari, Gaibandha.',
      sortOrder: 1,
    },
    {
      id: 'stem-olympiad-season-1',
      slug: 'stem-olympiad-season-1',
      title: 'STEM Olympiad Season 1 — STEM Quiz Competition 2026',
      location: 'Robo Kids Academy × Urdhogami Aerospace',
      dateLabel: 'Completed',
      summary:
        'Organised by Robo Kids Academy in collaboration with Urdhogami Aerospace, Season 1 challenged students across science, technology, engineering, and mathematics and celebrated Silver Award winners with medals and official certificates.',
      description:
        'STEM Olympiad Season 1 was held as the STEM Quiz Competition 2026, proudly organised by Robo Kids Academy in collaboration with Urdhogami Aerospace.\n\nThe competition invited young learners to test their curiosity and knowledge across Science, Technology, Engineering, and Mathematics—encouraging analytical thinking, confidence, and practical interest in future-ready disciplines.\n\nOutstanding participants were awarded Silver Award medals alongside official Certificates of Achievement signed by Washiq Yafi (Founder & Co-CEO, Robo Kids Academy), Md. Shahariya Fahim (Co-Founder & CEO, Urdhogami Aerospace), and Isaba Islam (Co-Founder & CEO, Robo Kids Academy).\n\nRecognised Silver Award recipients featured below include Wafiq Jahed Eshan and Md. Rahabi Hasan Amit.',
      collaborators: ['Robo Kids Academy', 'Urdhogami Aerospace'],
      imageUrl: ACADEMY_ASSETS.stemQuiz2026Banner,
      imageStatusNote:
        'Robo Kids Academy × Urdhogami Aerospace collaboration banner for STEM Quiz Competition 2026.',
      sortOrder: 2,
    },
    {
      id: 'stem-olympiad-season-2',
      slug: 'stem-olympiad-season-2',
      title: 'STEM Olympiad Season 2',
      location: 'Online · Robo Kids Academy × Sylhet Robotics Club',
      dateLabel: 'Upcoming · Registration Open',
      summary:
        'Jointly presented by Robo Kids Academy and Sylhet Robotics Club. Registration is open now for Project Showcase and STEM Quiz across Primary (Grades 1–5), Junior (Grades 6–8), and Senior (Grades 9–12) categories.',
      description:
        'STEM Olympiad Season 2 is coming up and registration is open now.\n\nPresented jointly by Robo Kids Academy and Sylhet Robotics Club, the online competition invites students across Bangladesh to build, test, and compete in Science, Technology, Engineering, and Mathematics through two engaging tracks: Project Showcase and STEM Quiz.\n\nKey information from the official announcement poster:\n• Tentative Date: 6 February 2027\n• Venue: Online\n• Registration Deadline: 20 January 2027\n• Entry Fee: ৳150\n• Categories: Primary (Grades 1–5), Junior (Grades 6–8), and Senior (Grades 9–12)\n• Awards: Champion, Runner-up, and Special Awards in every category, plus a Certificate for every participant\n• Event Contact: +880 1811-389672 (WhatsApp & Call) · +880 1731-332411 (Call) · @robokidsacademy\n\nComplete competition details, Campus Ambassador applications, and Club Partner registration links are available on the dedicated STEM Olympiad page.',
      collaborators: ['Robo Kids Academy', 'Sylhet Robotics Club'],
      imageUrl: ACADEMY_ASSETS.season2Poster,
      imageStatusNote: 'Official STEM Olympiad Season 2 announcement poster (Robo Kids Academy × Sylhet Robotics Club).',
      sortOrder: 3,
    },
  ],
  gallery: [
    {
      id: 'palashbari-seminar-photo',
      title: 'C++ Programming & STEM Olympiad Seminar — Palashbari, Gaibandha',
      category: 'Seminars',
      caption:
        'Joint seminar by Scientific Knowledge of Bangladesh (SKBD), Sylhet Robotics Club, and Robo Kids Academy introducing C++ programming and the upcoming STEM Olympiad.',
      imageUrl: ACADEMY_ASSETS.palashbariSeminar,
      isIllustrative: false,
      sortOrder: 1,
    },
    {
      id: 'palashbari-seminar-stage-photo',
      title: 'Seminar Presentation — Palashbari, Gaibandha',
      category: 'Seminars',
      caption:
        'Speaker addressing participating students during the collaborative seminar hosted with SKBD and Sylhet Robotics Club.',
      imageUrl: ACADEMY_ASSETS.palashbariSeminarStage,
      isIllustrative: false,
      sortOrder: 2,
    },
    {
      id: 'palashbari-seminar-students-photo',
      title: 'Students Attending the Palashbari Seminar',
      category: 'Seminars',
      caption:
        'Students seated during the interactive session on introductory C++ programming and STEM Olympiad participation.',
      imageUrl: ACADEMY_ASSETS.palashbariSeminarStudents,
      isIllustrative: false,
      sortOrder: 3,
    },
    {
      id: 'palashbari-seminar-cpp-slide-photo',
      title: 'Introduction to C++ Session Slide — Palashbari Seminar',
      category: 'Seminars',
      caption:
        'Presentation slide highlighting real-world C++ and Python usage across major technology companies.',
      imageUrl: ACADEMY_ASSETS.palashbariSeminarCppSlide,
      isIllustrative: false,
      sortOrder: 4,
    },
    {
      id: 'stem-quiz-2026-banner-gallery',
      title: 'STEM Quiz Competition 2026 — Robo Kids Academy × Urdhogami Aerospace',
      category: 'STEM Events',
      caption:
        'Official collaboration banner for the STEM Quiz Competition 2026 celebrating Science, Technology, Engineering, and Mathematics.',
      imageUrl: ACADEMY_ASSETS.stemQuiz2026Banner,
      isIllustrative: false,
      sortOrder: 5,
    },
    {
      id: 'stem-olympiad-season-1-award',
      title: 'Season 1 Silver Award — Wafiq Jahed Eshan',
      category: 'STEM Events',
      caption:
        'Wafiq Jahed Eshan holding his Silver Award medal and Certificate of Achievement from the STEM Quiz Competition 2026, organised by Robo Kids Academy in collaboration with Urdhogami Aerospace.',
      imageUrl: ACADEMY_ASSETS.season1WinnerWafiq,
      isIllustrative: false,
      sortOrder: 6,
    },
    {
      id: 'season-1-rahabi-hasan-amit',
      title: 'Season 1 Silver Award — Md. Rahabi Hasan Amit',
      category: 'STEM Events',
      caption:
        'Md. Rahabi Hasan Amit holding his Silver Award medal and Certificate of Achievement from the STEM Quiz Competition 2026.',
      imageUrl: ACADEMY_ASSETS.season1WinnerRahabi,
      isIllustrative: false,
      sortOrder: 7,
    },
    {
      id: 'season-1-certificate-medal',
      title: 'Silver Award Medal & Certificate of Achievement',
      category: 'STEM Events',
      caption:
        'Official STEM Quiz Competition 2026 Silver Award medal and Certificate of Achievement signed by Washiq Yafi, Md. Shahariya Fahim, and Isaba Islam.',
      imageUrl: ACADEMY_ASSETS.season1MedalCloseUp,
      isIllustrative: false,
      sortOrder: 8,
    },
    {
      id: 'stem-olympiad-season-2-poster',
      title: 'STEM Olympiad Season 2 — Official Announcement Poster',
      category: 'Posters',
      caption:
        'Jointly presented by Robo Kids Academy and Sylhet Robotics Club. Online competition featuring Project Showcase and STEM Quiz across Primary, Junior, and Senior categories.',
      imageUrl: ACADEMY_ASSETS.season2Poster,
      isIllustrative: false,
      sortOrder: 9,
    },
    {
      id: 'rka-quiz-competition-poster',
      title: 'Robo Kids Academy Quiz Competition — Official Poster',
      category: 'Posters',
      caption:
        'Think · Learn · Compete · Win. Official academy poster covering Junior (Grades 1–5), Teenage (Grades 6–8), and Senior (Grades 9–12) categories.',
      imageUrl: ACADEMY_ASSETS.quizPoster,
      isIllustrative: false,
      sortOrder: 10,
    },
    {
      id: 'robotics-lab-preview',
      title: 'Robotics Course Learning Setup',
      category: 'Robotics',
      caption: 'Illustrative educational visual representing our Robotics curriculum focus.',
      imageUrl: ACADEMY_ASSETS.roboticsKit,
      isIllustrative: true,
      sortOrder: 11,
    },
    {
      id: 'python-study-preview',
      title: 'Python Programming Study Environment',
      category: 'Programming',
      caption: 'Illustrative educational visual representing our Python Programming track.',
      imageUrl: ACADEMY_ASSETS.pythonDesk,
      isIllustrative: true,
      sortOrder: 12,
    },
    {
      id: 'cpp-study-preview',
      title: 'C++ Programming & Problem-Solving Desk',
      category: 'Programming',
      caption: 'Illustrative educational visual representing our C++ Programming track.',
      imageUrl: ACADEMY_ASSETS.cppDesk,
      isIllustrative: true,
      sortOrder: 13,
    },
    {
      id: 'electronics-lab-preview',
      title: 'Electronics Breadboard & Circuit Fundamentals',
      category: 'Electronics',
      caption: 'Illustrative educational visual representing our Electronics track.',
      imageUrl: ACADEMY_ASSETS.electronicsLab,
      isIllustrative: true,
      sortOrder: 14,
    },
  ],
  olympiad: {
    eventName: 'STEM Olympiad',
    subtitle: 'Jointly organised by Robo Kids Academy and Sylhet Robotics Club',
    intro:
      'STEM Olympiad encourages school and college students across Bangladesh to explore science, technology, engineering, mathematics, creativity, and structured problem-solving through quiz competition and project showcasing.',
    individualFee: '150 BDT per student',
    teamFee: 'Teams of 1–3 students — 150 BDT per participant',
    registrationUrl: STEM_OLYMPIAD_REGISTRATION_URL,
    ambassadorUrl: CAMPUS_AMBASSADOR_URL,
    clubPartnerUrl: CLUB_PARTNER_URL,
  },
  contact: {
    whatsappDisplay: '+880 1345-717462',
    whatsappNumber: '8801345717462',
    email: '',
    officeAddress: '',
  },
};

export const OLYMPIAD_CATEGORIES = [
  {
    name: 'Primary',
    classes: 'Classes 1–5',
    focus: 'Foundational curiosity in science, mathematics, and creative thinking.',
  },
  {
    name: 'Secondary',
    classes: 'Classes 6–8',
    focus: 'Applied STEM concepts, logic, and practical problem-solving.',
  },
  {
    name: 'Higher Secondary',
    classes: 'Classes 9–12',
    focus: 'Analytical reasoning, engineering design, and technology projects.',
  },
] as const;

export const OLYMPIAD_PRIZES = {
  champions: [
    'Trophy',
    'Crest',
    'Medal',
    'Certificate',
    '50% Robo Kids Academy course discount',
  ],
  runnersUp: [
    'Crest',
    'Medal',
    'Certificate',
    '50% Robo Kids Academy course discount',
  ],
  additional: [
    'National-level recognition as described by the organisers',
    'Free Sylhet Robotics Club membership for winners',
  ],
} as const;
