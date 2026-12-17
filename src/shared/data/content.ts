import type { IconKey } from '../icons';
import type { TrackId } from './programs';

/**
 * Page copy for CampusNexus. The client has supplied only the logo and its lines
 * ("From Campus to Corporate. Bridging Campuses. Building Careers. Connecting Industries."),
 * so the rest is DRAFT copy written around that promise — review it with the client.
 */

/* ------------------------------ Audiences ------------------------------ */
export type AudienceId = 'student' | 'college' | 'company';

/** Hero content per audience (the "I'm a student / college / company" switcher). */
export const audiences: Array<{
  id: AudienceId;
  label: string;
  icon: IconKey;
  kicker: string;
  title: string;
  accent: string;
  intro: string;
  primary: { label: string; to: string };
  secondary: { label: string; to: string };
  points: string[];
  card: { title: string; text: string; to: string; cta: string };
}> = [
  {
    id: 'student',
    label: 'Student',
    icon: 'graduation',
    kicker: 'For students',
    title: 'From campus',
    accent: 'to corporate.',
    intro: 'Industry-ready programs, live projects and placement support that turn your degree into your first great job.',
    primary: { label: 'Explore programs', to: '/programs' },
    secondary: { label: 'Take the 60-sec quiz', to: '/programs#quiz' },
    points: ['Placement support', 'Live industry projects', 'Industry certificates'],
    card: { title: 'Students', text: 'Job-ready programs, live projects, internships, interview preparation and placement drives.', to: '/programs', cta: 'Find your program' },
  },
  {
    id: 'college',
    label: 'College',
    icon: 'school',
    kicker: 'For colleges & universities',
    title: 'Make your campus',
    accent: 'industry-ready.',
    intro: 'Partnerships, faculty development and centres of excellence that connect your students with what industry needs.',
    primary: { label: 'Partner with us', to: '/colleges' },
    secondary: { label: 'Schedule a meeting', to: '/colleges#enquiry' },
    points: ['Campus MOUs', 'Faculty development', 'Placement drives'],
    card: { title: 'Colleges', text: 'Campus partnerships and MOUs, faculty development programs, centres of excellence and placement drives.', to: '/colleges', cta: 'Partner with us' },
  },
  {
    id: 'company',
    label: 'Company',
    icon: 'building',
    kicker: 'For companies',
    title: 'Hire talent that is',
    accent: 'ready on day one.',
    intro: 'Pre-trained, assessed freshers, campus hiring drives and corporate training — talent that contributes from the first week.',
    primary: { label: 'Hire talent', to: '/hire' },
    secondary: { label: 'Corporate training', to: '/corporate-training' },
    points: ['Assessed freshers', 'Custom hiring drives', 'Corporate upskilling'],
    card: { title: 'Companies', text: 'Hire trained, job-ready freshers, run campus hiring drives and upskill your teams.', to: '/hire', cta: 'Hire talent' },
  },
];

/* -------------------------------- Journey ------------------------------- */
export const journey: Array<{ title: string; text: string; icon: IconKey }> = [
  { title: 'Enroll', text: 'Free counselling and a skills check to find the right track for you.', icon: 'compass' },
  { title: 'Learn live', text: 'Mentor-led sessions, hands-on labs and regular code reviews.', icon: 'laptop' },
  { title: 'Build projects', text: 'Real briefs and real deadlines — a portfolio that speaks for you.', icon: 'rocket' },
  { title: 'Get certified', text: 'Assessments and certificates that show what you can do.', icon: 'certificate' },
  { title: 'Get placed', text: 'Résumé reviews, mock interviews, hiring drives and our partner network.', icon: 'star' },
];

/* ------------------------------ Why us ------------------------------ */
export const whyUs: Array<{ title: string; text: string; icon: IconKey }> = [
  { title: 'Industry-designed curriculum', text: 'Programs shaped around the skills companies actually hire for.', icon: 'target' },
  { title: 'Mentors from industry', text: 'Learn from practitioners who build and ship software every day.', icon: 'users' },
  { title: 'Live projects & internships', text: 'Work on real briefs so your first job is not your first project.', icon: 'rocket' },
  { title: 'Placement support', text: 'Résumés, mock interviews, soft skills and hiring drives.', icon: 'briefcase' },
  { title: 'Classroom & live online', text: 'Learn at a centre or join live online batches from anywhere.', icon: 'laptop' },
  { title: 'Certificates you can verify', text: 'Every certificate can be checked online by employers.', icon: 'certificate' },
];

/* ------------------------------ About ------------------------------ */
export const about = {
  title: 'Bridging campus and corporate',
  lead: 'CampusNexus exists to close the gap between what campuses teach and what companies need.',
  paragraphs: [
    'Every year, talented graduates step out of college ready to work — yet many struggle to land their first role, while companies struggle to find people who can contribute from day one.',
    'CampusNexus brings the three together: students get industry-ready skills and real projects, colleges get partnerships that keep their programs current, and companies get trained, assessed talent.',
  ],
  mission: 'To make every graduate industry-ready by bridging campuses, building careers and connecting industries.',
  vision: 'A future where no talented student is held back by the gap between campus and corporate.',
  values: [
    { title: 'Outcomes first', text: 'We measure success by careers launched, not certificates issued.', icon: 'target' as IconKey },
    { title: 'Learning by doing', text: 'Projects, labs and real briefs over lectures and slides.', icon: 'laptop' as IconKey },
    { title: 'Industry connected', text: 'Curriculum, mentors and hiring shaped with companies.', icon: 'handshake' as IconKey },
    { title: 'Student-centric', text: 'Honest counselling and support at every step of the journey.', icon: 'heart' as IconKey },
  ],
};

/* ------------------------------ Colleges ------------------------------ */
export const colleges = {
  title: 'Make your campus',
  accent: 'industry-ready.',
  intro: 'We partner with colleges and universities to bring industry skills, projects and hiring opportunities to campus.',
  offerings: [
    { title: 'Campus partnerships (MOUs)', text: 'A structured partnership for training, projects and placement support.', icon: 'handshake' as IconKey },
    { title: 'Faculty development programs', text: 'Hands-on FDPs that keep faculty current with industry tools and practice.', icon: 'presentation' as IconKey },
    { title: 'Centres of excellence', text: 'On-campus labs and programs in high-demand technologies.', icon: 'award' as IconKey },
    { title: 'Value-added courses', text: 'Certification courses that run alongside the regular curriculum.', icon: 'book' as IconKey },
    { title: 'Campus placement drives', text: 'Hiring drives with our partner companies for your students.', icon: 'briefcase' as IconKey },
    { title: 'Workshops & hackathons', text: 'Events that bring industry problems and mentors to campus.', icon: 'lightbulb' as IconKey },
  ],
  steps: [
    { title: 'Discovery call', text: 'We understand your students, programs and goals.' },
    { title: 'Tailored proposal', text: 'A partnership plan with training, projects and drives.' },
    { title: 'MOU & launch', text: 'Sign the MOU and launch with a kick-off on campus.' },
    { title: 'Review & grow', text: 'Regular reviews of outcomes and the next steps.' },
  ],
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
export const internships = {
  title: 'Internships that',
  accent: 'count as experience.',
  intro: 'Work on real projects with mentors, earn an internship certificate and build a portfolio employers can see.',
  steps: [
    { title: 'Apply', text: 'Pick a track and tell us about yourself.' },
    { title: 'Get onboarded', text: 'Meet your mentor and team, set up your tools.' },
    { title: 'Build', text: 'Work on a real project with weekly reviews.' },
    { title: 'Showcase', text: 'Present your work and receive your certificate.' },
  ],
  benefits: [
    { title: 'Real projects', text: 'Not toy exercises — briefs with real users and deadlines.', icon: 'rocket' as IconKey },
    { title: 'Mentor reviews', text: 'Weekly code and design reviews from industry mentors.', icon: 'users' as IconKey },
    { title: 'Certificate', text: 'A verifiable internship certificate on completion.', icon: 'certificate' as IconKey },
    { title: 'Placement boost', text: 'Strong interns get priority in hiring drives.', icon: 'trophy' as IconKey },
  ],
};

export const placements = {
  title: 'From classroom',
  accent: 'to career.',
  intro: 'Placement support is built into every program — from your first résumé to your offer letter.',
  support: [
    { title: 'Résumé & LinkedIn', text: 'Profiles that show your projects and skills clearly.', icon: 'certificate' as IconKey },
    { title: 'Mock interviews', text: 'Technical and HR mock interviews with feedback.', icon: 'mic' as IconKey },
    { title: 'Aptitude & soft skills', text: 'Practice for the rounds before the technical ones.', icon: 'chat' as IconKey },
    { title: 'Hiring drives', text: 'Drives and referrals with our hiring partners.', icon: 'briefcase' as IconKey },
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

/* ------------------------------ FAQ ------------------------------ */
/** DRAFT answers — confirm every answer with the client before launch. */
export const faqs: Array<{ group: string; items: Array<{ q: string; a: string }> }> = [
  {
    group: 'Programs',
    items: [
      { q: 'Do I need prior coding experience?', a: 'No. Most programs start from the fundamentals; a short counselling call helps you pick the right starting point.' },
      { q: 'Are classes live or recorded?', a: 'Classes are live — at the centre or online — with recordings available for revision.' },
      { q: 'Can I join from outside the city?', a: 'Yes. Live online batches follow the same curriculum, projects and placement support.' },
    ],
  },
  {
    group: 'Fees & certificates',
    items: [
      { q: 'Can I pay the fees in instalments?', a: 'Instalment options are available for most programs — ask your counsellor for details.' },
      { q: 'Will I get a certificate?', a: 'Yes. Every certificate has an ID that employers can verify on our website.' },
    ],
  },
  {
    group: 'Placements',
    items: [
      { q: 'Do you offer placement support?', a: 'Yes — résumé reviews, mock interviews, aptitude preparation and hiring drives with partner companies.' },
      { q: 'Do you guarantee a job?', a: 'We do not promise guaranteed placement; we give you the skills, projects, preparation and opportunities to earn one.' },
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
      'Not sure? Take our 60-second quiz or book a free counselling call.',
    ],
  },
];
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
