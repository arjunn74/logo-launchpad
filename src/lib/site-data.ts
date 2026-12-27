export const site = {
  name: "Vishnoi Chemistry Classes",
  shortName: "V Chem Classes",
  tagline: "A Motivator Institute",
  mentor: "Dr. R.K. Vishnoi",
  city: "Lucknow",
  addressLines: [
    "3rd Floor, Pratap Bhawan",
    "Behind Leela Parking, Nawal Kishor Road",
    "Hazratganj, Lucknow – 226001",
  ],
  phones: [
    { label: "+91-7054556707", href: "tel:+917054556707" },
    { label: "+91-8840743421", href: "tel:+918840743421" },
  ],
} as const;

export type Course = {
  id: string;
  code: string;
  title: string;
  audience: string;
  summary: string;
  description: string;
  focus: string[];
};

export const courses: Course[] = [
  {
    id: "neet-ug",
    code: "NEET",
    title: "NEET-UG Chemistry",
    audience: "Medical aspirants · Class XI, XII & droppers",
    summary: "NCERT-driven Chemistry, built from the basics up to NTA examination level.",
    description:
      "A track for students aiming at medical colleges. Inorganic, Organic and Physical Chemistry are taught with line-by-line NCERT alignment, and every concept is taken from the bottom to the top — so that even a student starting from scratch reaches the level the NEET paper demands.",
    focus: [
      "Line-by-line NCERT coverage of Inorganic, Organic and Physical Chemistry",
      "Concept building from the basics to NTA exam level",
      "Regular mock tests in the objective pattern",
      "Dedicated doubt-clearing sessions",
    ],
  },
  {
    id: "iit-jee",
    code: "JEE",
    title: "IIT-JEE Chemistry",
    audience: "JEE Main & JEE Advanced aspirants",
    summary: "In-depth Chemistry with problem-solving sessions and mock assessments.",
    description:
      "A track for students preparing for engineering entrances. Physical, Organic and Inorganic Chemistry are covered in depth, with class time given to working through problems together — the habit that turns a known concept into a solved question.",
    focus: [
      "In-depth Physical, Organic and Inorganic Chemistry",
      "Guided problem-solving sessions",
      "Mock assessments to track progress",
      "Conceptual clarity that carries from Main to Advanced",
    ],
  },
  {
    id: "boards",
    code: "XI–XII",
    title: "Class XI–XII Board Chemistry",
    audience: "Class XI & XII · CBSE, ICSE/ISC and other boards",
    summary: "Structured syllabus coverage with exam-oriented practice.",
    description:
      "Tuition for school and board examinations. The syllabus is covered in a structured order, with foundational clarity for students who feel they are starting from scratch, followed by practice shaped around how board papers are actually set.",
    focus: [
      "Structured coverage of the Class XI and Class XII syllabus",
      "Foundational clarity for students starting from scratch",
      "Exam-oriented practice",
      "Updated study material",
    ],
  },
  {
    id: "gsv-cot",
    code: "COT",
    title: "GSV Combined Objective Test (COT) Series",
    audience: "NEET-UG aspirants",
    summary: "A NEET test series in computer-based and pen-paper modes, with solutions and rank analysis.",
    description:
      "The Combined Objective Test series is run jointly through GSV Coaching Institute, where Dr. R.K. Vishnoi teaches Chemistry alongside the Biology and Physics faculty at the same Pratap Bhawan centre. Students can sit each test in the mode that suits them and see where they stand afterwards.",
    focus: [
      "CBT (Computer-Based Test) mode",
      "Pen-paper mode",
      "Question paper solutions after each test",
      "Rank analysis",
    ],
  },
];

export const rating = { score: "4.6", outOf: "5", count: 132, source: "Justdial" } as const;

export const reviews = [
  {
    name: "Ayush Verma",
    text: "Sir's teaching style is amazing. Sir takes each and every concept from bottom to top and that concept is truly crystal clear and breaks every NCERT...",
  },
  {
    name: "Sachin Kumar",
    text: "Vishnoi Sir ka teaching style kuchh aisa ki aap ko kuchh bhi nahi aata, aap ne 11th 12th me kuchh bhi nahi padha, sir aap ko is tarah se padhenge...",
  },
  { name: "Sanjeet Singh", text: "Personal attention. Best tutorial in Lucknow." },
  { name: "Deepali Mishra", text: "Best and most experienced teacher of chemistry in Lucknow." },
  { name: "Tanya", text: "Quality courses. AC classrooms." },
] as const;
