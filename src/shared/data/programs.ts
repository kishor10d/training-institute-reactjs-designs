import type { IconKey } from '../icons';
import { features } from '../features';

/* ─────────────────────────── The three pillars (brief §3.4) ─────────────────────────── */
export type PillarId = 'technical' | 'internships' | 'aptitude';
export type Pillar = {
  id: PillarId;
  /** page URL */
  path: string;
  label: string;
  short: string;
  icon: IconKey;
  /** Brief §3.4 copy */
  text: string;
  /** Brief §8 key message for this pillar's section (if any) */
  message?: string;
  covers: string[];
  /**
   * Brief §3.4: each pillar page shows curriculum, duration, delivery mode, eligibility and
   * learning outcomes. TO CONFIRM — empty values show as "To be announced".
   */
  details: { curriculum: string[]; duration: string; mode: string; eligibility: string; outcomes: string[] };
};

export const pillars: Pillar[] = [
  {
    id: 'technical',
    path: '/programs/technical-training',
    label: 'Technical Training',
    short: 'Industry-oriented technical courses',
    icon: 'code',
    text: 'Industry-oriented technical courses, practical sessions, guided projects and skill development for students.',
    message: 'Learning Beyond Classrooms. Skills Beyond Degrees.',
    covers: ['Industry-oriented technical courses', 'Practical sessions', 'Guided projects', 'Skill development'],
    details: { curriculum: [], duration: '', mode: '', eligibility: '', outcomes: [] },
  },
  {
    id: 'internships',
    path: '/internships',
    label: 'Internships',
    short: 'Practical exposure and project experience',
    icon: 'briefcase',
    text: 'Structured internship programs designed to provide practical exposure, project experience and an understanding of professional work practices.',
    covers: ['Practical exposure', 'Project experience', 'Professional work practices'],
    details: { curriculum: [], duration: '', mode: '', eligibility: '', outcomes: [] },
  },
  {
    id: 'aptitude',
    path: '/programs/aptitude-employability',
    label: 'Aptitude & Employability Training',
    short: 'Aptitude, communication and interview skills',
    icon: 'target',
    text: 'Developing quantitative aptitude, logical reasoning, communication, confidence and interview skills to improve career readiness.',
    covers: ['Quantitative aptitude', 'Logical reasoning', 'Communication', 'Confidence', 'Interview skills'],
    details: { curriculum: [], duration: '', mode: '', eligibility: '', outcomes: [] },
  },
];
export const getPillar = (id: PillarId) => pillars.find((p) => p.id === id)!;

/* ─────────────────────────── Courses ─────────────────────────── */
/**
 * SAMPLE COURSES — the client has not supplied its course list yet, so these stay hidden
 * (features.samplePrograms = false) and the site says "course list coming soon".
 * Replace them with the confirmed catalogue (brief §3.7), then publish by setting each
 * course's `confirmed: true`. Adding a course here creates /programs/<slug>.
 * `track` groups Technical Training courses on the Programs page.
 */
export type TrackId = 'fullstack' | 'data-ai' | 'cloud' | 'design-marketing';

export const tracks: Array<{ id: TrackId; label: string; icon: IconKey; gradient: string }> = [
  { id: 'fullstack', label: 'Full Stack', icon: 'code', gradient: 'from-[#1E6FE0] to-[#22B8F0]' },
  { id: 'data-ai', label: 'Data & AI', icon: 'bot', gradient: 'from-[#6D5DF6] to-[#22B8F0]' },
  { id: 'cloud', label: 'Cloud & DevOps', icon: 'cloud', gradient: 'from-[#FF7A1A] to-[#FFB020]' },
  { id: 'design-marketing', label: 'Design & Marketing', icon: 'pen', gradient: 'from-[#0B2A6F] to-[#1E6FE0]' },
];

export type Program = {
  slug: string;
  /** set true once the client has confirmed this course (brief §3.7) */
  confirmed?: boolean;
  pillar?: PillarId;
  track: TrackId;
  name: string;
  short: string;
  summary: string;
  tools: string[];
  duration: string;
  mode: string;
  level: string;
  popular?: boolean;
  modules: Array<{ title: string; topics: string[] }>;
  projects: string[];
  roles: string[];
  /* Brief §3.7 — remaining course-page fields. Missing ones show "To be announced". */
  audience?: string;
  prerequisites?: string;
  schedule?: string;
  trainer?: string;
  /** fee text, e.g. '₹XX,XXX'; empty = "Contact us for fees" */
  fee?: string;
  assessment?: string;
  certificate?: string;
  supportIncluded?: string[];
  faqs?: Array<{ q: string; a: string }>;
};

const MODE = 'Classroom · Live online';
const DURATION = ''; // TO CONFIRM per course

export const programs: Program[] = [
  {
    slug: 'full-stack-mern',
    track: 'fullstack',
    name: 'Full Stack Development (MERN)',
    short: 'Build and deploy modern web apps end to end.',
    summary: 'Go from HTML and JavaScript to production-ready MERN applications — front end, APIs, databases and deployment — with a portfolio of real projects.',
    tools: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Git'],
    duration: DURATION,
    mode: MODE,
    level: 'Beginner friendly',
    popular: true,
    modules: [
      { title: 'Web foundations', topics: ['HTML5 & semantic markup', 'Modern CSS & responsive layouts', 'JavaScript essentials'] },
      { title: 'Front end with React', topics: ['Components, state & hooks', 'Routing & forms', 'Calling APIs'] },
      { title: 'Back end with Node.js', topics: ['Express REST APIs', 'Authentication', 'MongoDB data modelling'] },
      { title: 'Ship it', topics: ['Git & code reviews', 'Testing basics', 'Deployment to the cloud'] },
    ],
    projects: ['E-commerce storefront', 'Real-time chat app', 'Capstone project with a live client brief'],
    roles: ['Full Stack Developer', 'Front-end Developer', 'Node.js Developer'],
  },
  {
    slug: 'java-full-stack',
    track: 'fullstack',
    name: 'Java Full Stack',
    short: 'Enterprise apps with Java, Spring Boot and React.',
    summary: 'Learn the stack used by large enterprises — core Java, Spring Boot microservices and a React front end — and build systems the way industry teams do.',
    tools: ['Java', 'Spring Boot', 'SQL', 'React', 'REST', 'Git'],
    duration: DURATION,
    mode: MODE,
    level: 'Beginner friendly',
    modules: [
      { title: 'Core Java', topics: ['OOP & collections', 'Exceptions & streams', 'Problem solving'] },
      { title: 'Databases', topics: ['SQL & joins', 'JDBC & JPA'] },
      { title: 'Spring Boot', topics: ['REST APIs', 'Security', 'Microservices basics'] },
      { title: 'Front end', topics: ['React fundamentals', 'Connecting to Spring APIs'] },
    ],
    projects: ['Banking API', 'Employee management system', 'Capstone microservices project'],
    roles: ['Java Developer', 'Backend Developer', 'Software Engineer'],
  },
  {
    slug: 'data-science-ai',
    track: 'data-ai',
    name: 'Data Science & AI',
    short: 'Python, machine learning and generative AI.',
    summary: 'Turn data into decisions — statistics, Python, machine learning and practical generative AI, applied to real datasets and business problems.',
    tools: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'SQL', 'GenAI'],
    duration: DURATION,
    mode: MODE,
    level: 'Intermediate',
    popular: true,
    modules: [
      { title: 'Python for data', topics: ['Python fundamentals', 'Pandas & NumPy', 'Visualisation'] },
      { title: 'Statistics', topics: ['Descriptive & inferential statistics', 'Experiment design'] },
      { title: 'Machine learning', topics: ['Regression & classification', 'Model evaluation', 'Feature engineering'] },
      { title: 'Generative AI', topics: ['Prompting & LLM APIs', 'Retrieval-augmented apps'] },
    ],
    projects: ['Sales forecasting model', 'Customer churn prediction', 'GenAI document assistant'],
    roles: ['Data Scientist', 'ML Engineer (junior)', 'AI Developer'],
  },
  {
    slug: 'data-analytics',
    track: 'data-ai',
    name: 'Data Analytics',
    short: 'Excel, SQL, Power BI and storytelling with data.',
    summary: 'Learn the analyst toolkit companies hire for — spreadsheets, SQL, dashboards and clear data storytelling.',
    tools: ['Excel', 'SQL', 'Power BI', 'Python basics'],
    duration: DURATION,
    mode: MODE,
    level: 'Beginner friendly',
    modules: [
      { title: 'Spreadsheets', topics: ['Formulas & pivots', 'Data cleaning'] },
      { title: 'SQL', topics: ['Queries & joins', 'Aggregations & windows'] },
      { title: 'Dashboards', topics: ['Power BI modelling', 'Interactive reports'] },
      { title: 'Storytelling', topics: ['Insight writing', 'Presenting to stakeholders'] },
    ],
    projects: ['Retail sales dashboard', 'HR attrition analysis'],
    roles: ['Data Analyst', 'Business Analyst', 'MIS Executive'],
  },
  {
    slug: 'cloud-devops',
    track: 'cloud',
    name: 'Cloud & DevOps (AWS)',
    short: 'Deploy, automate and scale on AWS.',
    summary: 'Linux, networking, AWS services, containers and CI/CD pipelines — the skills to run modern applications reliably in the cloud.',
    tools: ['Linux', 'AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
    duration: DURATION,
    mode: MODE,
    level: 'Intermediate',
    modules: [
      { title: 'Foundations', topics: ['Linux & shell', 'Networking basics'] },
      { title: 'AWS', topics: ['EC2, S3, IAM, VPC', 'Databases & monitoring'] },
      { title: 'Containers', topics: ['Docker', 'Kubernetes basics'] },
      { title: 'Automation', topics: ['CI/CD pipelines', 'Infrastructure as code'] },
    ],
    projects: ['Highly available web deployment', 'CI/CD pipeline for a microservice'],
    roles: ['DevOps Engineer', 'Cloud Engineer', 'Site Reliability Engineer (junior)'],
  },
  {
    slug: 'software-testing',
    track: 'cloud',
    name: 'Software Testing & Automation',
    short: 'Manual testing, Selenium and API automation.',
    summary: 'Quality is a career — learn manual testing, automation with Selenium and API testing, and how QA fits into agile teams.',
    tools: ['Manual testing', 'Selenium', 'Java', 'Postman', 'JIRA'],
    duration: DURATION,
    mode: MODE,
    level: 'Beginner friendly',
    modules: [
      { title: 'Testing fundamentals', topics: ['SDLC & STLC', 'Test cases & bug reports'] },
      { title: 'Automation', topics: ['Selenium WebDriver', 'Test frameworks'] },
      { title: 'API testing', topics: ['Postman', 'REST assertions'] },
    ],
    projects: ['Automation suite for a web app', 'API test collection'],
    roles: ['QA Engineer', 'Automation Tester'],
  },
  {
    slug: 'ui-ux-design',
    track: 'design-marketing',
    name: 'UI/UX Design',
    short: 'Research, wireframes and polished interfaces in Figma.',
    summary: 'Design products people love — user research, information architecture, wireframes, visual design and prototyping in Figma.',
    tools: ['Figma', 'User research', 'Wireframing', 'Prototyping'],
    duration: DURATION,
    mode: MODE,
    level: 'Beginner friendly',
    modules: [
      { title: 'UX foundations', topics: ['Research & personas', 'User journeys'] },
      { title: 'Interface design', topics: ['Layout, type & colour', 'Design systems'] },
      { title: 'Prototyping', topics: ['Interactive prototypes', 'Usability testing'] },
    ],
    projects: ['Mobile app redesign', 'Design system starter kit'],
    roles: ['UI/UX Designer', 'Product Designer (junior)'],
  },
  {
    slug: 'digital-marketing',
    track: 'design-marketing',
    name: 'Digital Marketing',
    short: 'SEO, social, ads and analytics.',
    summary: 'Grow brands online — SEO, content, social media, paid ads and analytics, with live campaigns for your portfolio.',
    tools: ['SEO', 'Google Ads', 'Meta Ads', 'Analytics', 'Content'],
    duration: DURATION,
    mode: MODE,
    level: 'Beginner friendly',
    modules: [
      { title: 'Foundations', topics: ['Marketing funnels', 'Content strategy'] },
      { title: 'Search', topics: ['SEO', 'Google Ads'] },
      { title: 'Social', topics: ['Organic social', 'Meta Ads'] },
      { title: 'Measure', topics: ['Analytics & reporting'] },
    ],
    projects: ['Live ad campaign', 'SEO audit of a real website'],
    roles: ['Digital Marketing Executive', 'SEO Analyst', 'Social Media Manager'],
  },
];

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);
export const trackOf = (p: Program) => tracks.find((t) => t.id === p.track)!;

/** Courses visible on the site: confirmed ones, or all samples in preview mode. */
export const publishedPrograms = programs.filter((p) => p.confirmed || features.samplePrograms);
export const getPublishedProgram = (slug: string) => publishedPrograms.find((p) => p.slug === slug);
