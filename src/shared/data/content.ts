import type { IconKey } from '../icons';
import type { TrackId } from './programs';

/**
 * Page copy for CampusNexus, taken from the client's "Website Developer Brief"
 * (section numbers in the comments, e.g. §3.2). Copy marked DRAFT was written to fill a
 * gap in the brief and must be approved by CampusNexus before launch (brief §10).
 */

/* ------------------------------ Audiences (§2, §3.1, §3.13) ------------------------------ */
export type AudienceId = 'student' | 'college' | 'company';

/** The hero's Student / College / Company pathways and the audience cards. */
export const audiences: Array<{
  id: AudienceId;
  label: string;
  icon: IconKey;
  kicker: string;
  /** body copy under the fixed hero headline */
  intro: string;
  primary: { label: string; to: string };
  secondary: { label: string; to: string };
  card: { title: string; text: string; to: string; cta: string };
}> = [
  {
    id: 'student',
    label: 'Student',
    icon: 'graduation',
    kicker: 'For students',
    intro:
      'Industry-oriented training, practical projects, internship opportunities and career preparation designed to help students develop the skills employers look for.',
    primary: { label: 'Explore Programs', to: '/programs' },
    secondary: { label: 'Partner With Us', to: '/for-colleges' },
    card: {
      title: 'For Students',
      text: "We Don't Just Teach Skills. We Build Careers. Technical training, internships and aptitude & employability training.",
      to: '/programs',
      cta: 'Find the Right Program',
    },
  },
  {
    id: 'college',
    label: 'College',
    icon: 'school',
    kicker: 'For colleges',
    intro:
      'We partner with educational institutions to bridge the gap between academic learning and industry expectations, with programs planned around your requirements and academic schedule.',
    primary: { label: 'Discuss Institutional Partnership', to: '/for-colleges#enquiry' },
    secondary: { label: 'Our Training Process', to: '/for-colleges#process' },
    card: {
      title: 'For Colleges',
      text: 'Your Campus. Our Expertise. Better Career Outcomes. Customised training that strengthens student competencies and placement readiness.',
      to: '/for-colleges',
      cta: 'Plan a Training Program',
    },
  },
  {
    id: 'company',
    label: 'Company',
    icon: 'building',
    kicker: 'For companies',
    // DRAFT — the brief gives no company copy beyond the "Explore an Industry Collaboration" CTA.
    intro: 'Work with CampusNexus on industry interaction, student projects and recruitment-related engagement with trained students.',
    primary: { label: 'Explore an Industry Collaboration', to: '/for-companies#enquiry' },
    secondary: { label: 'For Companies', to: '/for-companies' },
    card: {
      title: 'For Companies',
      text: 'Bringing Industry Expectations Closer to Academic Learning. Collaborate on projects, industry interaction and recruitment.',
      to: '/for-companies',
      cta: 'Explore a Collaboration',
    },
  },
];

/* ------------------------------ Hero (§3.1) ------------------------------ */
export const hero = {
  title: 'From Campus to Corporate.',
  accent: 'We Build Industry-Ready Careers.',
  /** Brief §8 homepage banner line */
  banner: 'Building Skills Today. Preparing Professionals for Tomorrow.',
};

/* ------------------------------ Credibility (§3.2) ------------------------------ */
export const credibility = {
  title: 'Bridging the Gap Between',
  accent: 'Education and Industry.',
  text: 'We work with students and educational institutions to connect academic learning with practical skills and industry expectations. Through structured training, hands-on learning and career-focused development, we aim to help students become more confident and workplace-ready.',
  themes: [
    { title: 'Industry-Relevant Learning', icon: 'target' as IconKey },
    { title: 'Practical Skill Development', icon: 'laptop' as IconKey },
    { title: 'Institutional Collaboration', icon: 'handshake' as IconKey },
  ],
};

/* ------------------------------ Why choose (§3.3) ------------------------------ */
export const whyUs: Array<{ title: string; text: string; icon: IconKey }> = [
  { title: 'Industry-Relevant Curriculum', text: 'Programs designed around relevant tools, technologies and workplace expectations.', icon: 'book' },
  { title: 'Hands-on Learning', text: 'Practical assignments, guided projects and application-based sessions.', icon: 'laptop' },
  { title: 'Qualified Trainers', text: 'Trainers with verified qualifications, experience and areas of expertise.', icon: 'users' },
  { title: 'Career-Focused Development', text: 'Technical skills, aptitude, communication and interview preparation.', icon: 'compass' },
  { title: 'College Partnerships', text: 'Programs planned around institutional requirements and academic schedules.', icon: 'school' },
  { title: 'Industry Engagement', text: 'Opportunities for industry interaction, projects and recruitment-related engagement where available.', icon: 'building' },
];

/* ------------------------------ Training delivery process (§3.6) ------------------------------ */
export const deliveryProcess: Array<{ title: string; text: string; icon: IconKey }> = [
  { title: 'Understand Institutional Requirements', text: 'Identify student levels, skill gaps, academic schedules and desired outcomes.', icon: 'search' },
  { title: 'Design a Customized Plan', text: 'Recommend course content, duration, delivery mode, batch structure and assessment approach.', icon: 'pen' },
  { title: 'Deliver Practical Training', text: 'Conduct planned sessions, activities, assignments and projects.', icon: 'presentation' },
  { title: 'Assess Student Progress', text: 'Use pre-assessments, post-assessments, attendance and periodic evaluations as appropriate.', icon: 'chart' },
  { title: 'Review and Report', text: 'Share agreed reports on attendance, participation, assessment results, feedback and completion.', icon: 'certificate' },
];
export const deliveryNote = 'The exact process and deliverables may vary by program and institutional agreement.';
/** Kept for the hidden pages that still use it. */
export const journey = deliveryProcess;

/* ------------------------------ About (§5) ------------------------------ */
export const about = {
  title: 'About',
  accent: 'CampusNexus',
  lead: 'The technical training, internship and career development venture of Xcel Tech.',
  text: 'CampusNexus is the technical training, internship and career development venture of Xcel Tech. We focus on connecting academic learning with practical industry requirements through structured training programs, hands-on learning and institutional collaborations. Our aim is to help students develop relevant skills, build confidence and prepare for professional opportunities, while supporting educational institutions in strengthening student employability.',
};

/* ------------------------------ For colleges (§3.5) ------------------------------ */
export const colleges = {
  title: 'Your Institutional',
  accent: 'Training Partner.',
  message: 'Your Campus. Our Expertise. Better Career Outcomes.',
  intro:
    'We partner with educational institutions to bridge the gap between academic learning and industry expectations. Our customized programs help colleges strengthen student competencies, support placement readiness and prepare graduates for professional opportunities.',
  offerings: [
    { title: 'Campus-based technical training', text: 'Technical training delivered on campus, planned around your academic schedule.', icon: 'code' as IconKey },
    { title: 'Department-specific aptitude programs', text: 'Aptitude programs designed for the needs of each department.', icon: 'target' as IconKey },
    { title: 'Soft skills & placement preparation', text: 'Communication, confidence and interview preparation for your students.', icon: 'chat' as IconKey },
    { title: 'Internship & project-based learning', text: 'Practical exposure through internships and guided projects.', icon: 'briefcase' as IconKey },
    { title: 'Faculty development & workshops', text: 'Faculty development programs or workshops where offered.', icon: 'presentation' as IconKey },
    { title: 'Industry engagement & recruitment support', text: 'Industry interaction and recruitment-related support where available.', icon: 'handshake' as IconKey },
  ],
  /** kept for compatibility; the colleges page now shows the delivery process */
  steps: [] as Array<{ title: string; text: string }>,
};

/* ------------------------------ Companies ------------------------------ */
export const hire = {
  title: 'Hire talent that is',
  accent: 'ready on day one.',
  intro: 'Access trained, assessed freshers and run hiring drives without the usual screening effort.',
  benefits: [
    { title: 'Pre-trained talent', text: 'Candidates trained on the tools and practices your teams use.', icon: 'graduation' as IconKey },
    { title: 'Assessed & shortlisted', text: 'Technical assessments and project reviews before you meet them.', icon: 'search' as IconKey },
    { title: 'Custom hiring drives', text: 'Drives planned around your roles, locations and timelines.', icon: 'calendar' as IconKey },
    { title: 'Train-to-hire', text: 'Programs built around your stack, ending in your interviews.', icon: 'workflow' as IconKey },
  ],
  steps: [
    { title: 'Share your roles', text: 'Tell us the roles, skills and number of hires.' },
    { title: 'We shortlist', text: 'Assessed candidates matched to your requirements.' },
    { title: 'You interview', text: 'On campus, at your office or online.' },
    { title: 'Onboard', text: 'Hire, onboard and give us feedback for the next batch.' },
  ],
};

export const corporateTraining = {
  title: 'Upskill your teams',
  accent: 'for what is next.',
  intro: 'Custom corporate training in modern technologies — delivered online, at your office or in a hybrid format.',
  offerings: [
    { title: 'Technology upskilling', text: 'Full stack, cloud, data, AI and testing tracks for working teams.', icon: 'code' as IconKey },
    { title: 'Fresher onboarding', text: 'Bootcamps that get new hires productive faster.', icon: 'rocket' as IconKey },
    { title: 'Custom curriculum', text: 'Programs built around your stack, projects and goals.', icon: 'target' as IconKey },
    { title: 'Flexible delivery', text: 'Online, on-site or hybrid — on your schedule.', icon: 'laptop' as IconKey },
  ],
};

/* ------------------------------ Students ------------------------------ */
// DRAFT — the brief gives the internship pillar copy (§3.4) and the policy topics (§6);
// selection, duration, stipend and certificate terms come from the client.
export const internships = {
  title: 'Internships',
  accent: 'for practical exposure.',
  intro: 'Structured internship programs designed to provide practical exposure, project experience and an understanding of professional work practices.',
  steps: [
    { title: 'Apply', text: 'Share your details, qualification and area of interest.' },
    { title: 'Selection', text: 'Selection follows the criteria in our Internship Policy.' },
    { title: 'Work on projects', text: 'Practical, supervised work with defined deliverables.' },
    { title: 'Complete', text: 'Certificate on meeting the completion conditions.' },
  ],
  benefits: [
    { title: 'Practical exposure', text: 'Experience of real tasks and professional work practices.', icon: 'rocket' as IconKey },
    { title: 'Project experience', text: 'Guided project work you can show and explain.', icon: 'laptop' as IconKey },
    { title: 'Supervision', text: 'Work reviewed and guided by a supervisor.', icon: 'users' as IconKey },
    { title: 'Certificate', text: 'Issued on meeting the certificate conditions.', icon: 'certificate' as IconKey },
  ],
  /** Brief §6 Internship Policy topics, shown as "to be announced" until the policy exists. */
  terms: ['Selection process', 'Duration', 'Project / work expectations', 'Supervision', 'Deliverables', 'Certificate conditions', 'Paid or unpaid'],
};

/** Hidden page (features.placementsPage). Brief §7: preparation & assistance, never a guarantee. */
export const placements = {
  title: 'Placement preparation',
  accent: '& assistance.',
  intro: 'Preparation for recruitment processes and help connecting with opportunities where available. Placement assistance does not guarantee a job.',
  support: [
    { title: 'Résumé & profile', text: 'Profiles that show your projects and skills clearly.', icon: 'certificate' as IconKey },
    { title: 'Mock interviews', text: 'Technical and HR mock interviews with feedback.', icon: 'mic' as IconKey },
    { title: 'Aptitude & soft skills', text: 'Practice for aptitude and communication rounds.', icon: 'chat' as IconKey },
    { title: 'Opportunities', text: 'Recruitment-related engagement where available.', icon: 'briefcase' as IconKey },
  ],
};

/* ------------------------------ Trainers (§3.8) ------------------------------ */
/**
 * TO CONFIRM — real trainers only, with consent (brief §3.8). Empty = "coming soon".
 * photo: file in /public/trainers/.
 */
export const trainers: Array<{
  name: string;
  role: string;
  photo: string;
  qualifications: string[];
  industryExperience: string;
  trainingExperience: string;
  expertise: string[];
  intro: string;
}> = [];

/* ------------------------------ Projects (§3.9) ------------------------------ */
/** TO CONFIRM — genuine projects with permission. `kind` must say whether it is a sample/demo or student work. */
export const projects: Array<{ title: string; kind: 'student' | 'sample'; objective: string; tools: string[]; contribution: string; outcome: string; image?: string; link?: string }> = [];

/* ------------------------------ Partners (§3.10) ------------------------------ */
/** TO CONFIRM — genuine partners only, with permission. */
export const partnerships: Array<{ name: string; logo?: string; nature: string; year?: string; status: 'completed' | 'ongoing' }> = [];

/* ------------------------------ Testimonials (§3.11) ------------------------------ */
/** TO CONFIRM — real, consented testimonials only. */
export const testimonials: Array<{ name: string; role: string; institution?: string; batch?: string; quote: string }> = [];

/* ------------------------------ Final enquiry (§3.13) ------------------------------ */
export const finalCta = {
  title: 'Take the Next Step with',
  accent: 'CampusNexus.',
  options: [
    { who: 'Students', title: 'Find the Right Program for You.', to: '/contact#student', cta: 'Enquire as a student', icon: 'graduation' as IconKey },
    { who: 'Colleges', title: 'Plan a Training Program for Your Institution.', to: '/for-colleges#enquiry', cta: 'Enquire as a college', icon: 'school' as IconKey },
    { who: 'Companies', title: 'Explore an Industry Collaboration.', to: '/for-companies#enquiry', cta: 'Enquire as a company', icon: 'building' as IconKey },
  ],
};

/** SAMPLE stories — replace with real placed students (with their written consent). */
export const stories: Array<{ initials: string; name: string; degree: string; from: string; to: string; quote: string }> = [
  { initials: 'AK', name: 'Student name', degree: 'B.Sc. Computer Science', from: 'Final year', to: 'Software Engineer', quote: 'A short quote from a placed student goes here, with their consent.' },
  { initials: 'RS', name: 'Student name', degree: 'B.E. Mechanical', from: 'Career switch', to: 'Data Analyst', quote: 'A short quote from a placed student goes here, with their consent.' },
  { initials: 'NP', name: 'Student name', degree: 'BCA', from: 'Graduate', to: 'UI Designer', quote: 'A short quote from a placed student goes here, with their consent.' },
];

/* ------------------------------ Quiz ------------------------------ */
export const quiz: Array<{ q: string; options: Array<{ label: string; emoji: string; track: TrackId }> }> = [
  {
    q: 'What do you enjoy most?',
    options: [
      { label: 'Building things people use', emoji: '🧩', track: 'fullstack' },
      { label: 'Finding patterns in data', emoji: '📊', track: 'data-ai' },
      { label: 'Keeping systems running smoothly', emoji: '⚙️', track: 'cloud' },
      { label: 'Designing how things look and feel', emoji: '🎨', track: 'design-marketing' },
    ],
  },
  {
    q: 'Pick a project you would love to show in an interview:',
    options: [
      { label: 'A web app with real users', emoji: '🌐', track: 'fullstack' },
      { label: 'A model that predicts sales', emoji: '🤖', track: 'data-ai' },
      { label: 'An automated deployment pipeline', emoji: '☁️', track: 'cloud' },
      { label: 'A campaign or an app redesign', emoji: '📣', track: 'design-marketing' },
    ],
  },
  {
    q: 'How do you like to work?',
    options: [
      { label: 'Writing code and solving puzzles', emoji: '💻', track: 'fullstack' },
      { label: 'With numbers and spreadsheets', emoji: '🔢', track: 'data-ai' },
      { label: 'Tinkering with tools and servers', emoji: '🛠️', track: 'cloud' },
      { label: 'Sketching, writing and creating', emoji: '✏️', track: 'design-marketing' },
    ],
  },
];

/* ------------------------------ FAQ (§3.12) ------------------------------ */
/**
 * DRAFT — the questions are from the brief; the answers say only what the brief itself
 * states and must be checked against the real program policies before launch.
 */
export const faqs: Array<{ group: string; items: Array<{ q: string; a: string }> }> = [
  {
    group: 'Programs',
    items: [
      { q: 'Who can join?', a: 'Eligibility depends on the program and is listed on each program page. If you are unsure, send us an enquiry and we will help you choose.' },
      { q: 'What are the prerequisites?', a: 'Prerequisites are listed on each program page. Some programs start from the fundamentals; others need prior knowledge.' },
      { q: 'Is the program online or offline?', a: 'The delivery mode is listed on each program page. Ask us about the current options for the program you are interested in.' },
      { q: 'What is the duration and schedule?', a: 'Duration and schedule vary by program and are listed on each program page, or shared when you enquire.' },
      { q: 'What is included in the fee?', a: 'Fees and what they include are shown on each program page. Where a fee is not listed, contact us and we will share the details.' },
      { q: 'Are projects included?', a: 'Yes. Our training includes practical assignments, guided projects and application-based sessions. The projects for each program are listed on its page.' },
    ],
  },
  {
    group: 'Assessment & certificates',
    items: [
      { q: 'How are students assessed?', a: 'Depending on the program, through pre-assessments, post-assessments, attendance and periodic evaluations.' },
      { q: 'What are the certificate criteria?', a: 'Who issues the certificate, the eligibility and completion requirements, and whether it is a participation or completion certificate are set out in our Certificate Policy.' },
    ],
  },
  {
    group: 'Internships & placement support',
    items: [
      { q: 'Is internship placement guaranteed?', a: 'No. Internships follow a selection process. The selection criteria, duration and terms are set out in our Internship Policy.' },
      { q: 'Is a job guaranteed?', a: 'No. Training and placement assistance improve your readiness for recruitment, but they do not guarantee a job, unless a specific written guarantee has been given to you.' },
      {
        q: 'What kind of placement support is offered?',
        a: 'Placement preparation means building your aptitude, communication and interview skills. Placement assistance means help connecting with recruitment opportunities where available. Neither is a guaranteed placement. The support included in each program is listed on its page.',
      },
    ],
  },
  {
    group: 'For colleges',
    items: [
      { q: 'Can a college request a customized program?', a: 'Yes. We plan programs around each institution’s requirements and academic schedule, starting with an understanding of student levels, skill gaps and desired outcomes.' },
    ],
  },
];

/* ------------------------------ Life ------------------------------ */
export const lifeCategories = [
  { id: 'events', label: 'Events & fests' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'campus', label: 'Campus drives' },
  { id: 'milestones', label: 'Milestones' },
] as const;
export type LifeCategory = (typeof lifeCategories)[number]['id'];
/** PLACEHOLDER photos: add files to /public/life/ and set `src`; the caption is the alt text. */
export const lifeGallery: Array<{ src?: string; caption: string; category: LifeCategory }> = [
  { caption: 'Annual tech fest', category: 'events' },
  { caption: '24-hour hackathon', category: 'hackathons' },
  { caption: 'Campus hiring drive', category: 'campus' },
  { caption: 'Batch graduation day', category: 'milestones' },
  { caption: 'Project demo day', category: 'events' },
  { caption: 'Hackathon winners', category: 'hackathons' },
  { caption: 'College MOU signing', category: 'campus' },
  { caption: 'New centre opening', category: 'milestones' },
  { caption: 'Guest talk by industry mentors', category: 'events' },
];

/* ------------------------------ Blog ------------------------------ */
/** SAMPLE articles — replace with the client's posts. */
export const posts: Array<{ slug: string; title: string; excerpt: string; date: string; readMins: number; tag: string; body: string[] }> = [
  {
    slug: 'build-a-portfolio-recruiters-notice',
    title: 'How to build a portfolio recruiters actually notice',
    excerpt: 'Three projects, clear write-ups and a live link beat a dozen half-finished tutorials.',
    date: '2026-12-01',
    readMins: 4,
    tag: 'Careers',
    body: [
      'Recruiters spend less than a minute on a portfolio. Make that minute count with two or three complete projects instead of many unfinished ones.',
      'For each project, explain the problem, your role, the tools you used and what you would improve next. Link to the live version and the code.',
      'Finally, keep it current: replace your weakest project whenever you finish a stronger one.',
    ],
  },
  {
    slug: 'first-technical-interview',
    title: 'Your first technical interview: what to expect',
    excerpt: 'From aptitude rounds to the project discussion — a calm, step-by-step guide.',
    date: '2026-11-20',
    readMins: 5,
    tag: 'Interviews',
    body: [
      'Most fresher hiring processes have an aptitude round, a technical round and an HR conversation. Knowing the format removes half the stress.',
      'In the technical round, think aloud. Interviewers care about how you approach a problem as much as the final answer.',
      'Be ready to walk through one of your projects in depth — the decisions you made, what went wrong and how you fixed it.',
    ],
  },
  {
    slug: 'choosing-a-tech-track',
    title: 'Full stack, data or cloud? Choosing your first tech track',
    excerpt: 'A practical way to choose based on what you enjoy and where the jobs are.',
    date: '2026-11-05',
    readMins: 4,
    tag: 'Guidance',
    body: [
      'Start with what you enjoy: building products, finding patterns in data or keeping systems running.',
      'Then look at roles in your city and online. All three tracks have strong demand for freshers who can show real projects.',
      'Not sure? Send us an enquiry and we will help you choose.',
    ],
  },
];
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
