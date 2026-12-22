export type NavItem = { label: string; path: string };
export type NavGroup = { label: string; items: NavItem[] };

/** Brief §2: the main navigation, in this order. */
export const mainNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Programs', path: '/programs' },
  { label: 'Internships', path: '/internships' },
  { label: 'For Colleges', path: '/for-colleges' },
  { label: 'For Companies', path: '/for-companies' },
  { label: 'Our Trainers', path: '/trainers' },
  { label: 'Contact Us', path: '/contact' },
];

/**
 * Brief §6: transparency and policy pages. Each shows "coming soon" with the topics it will
 * cover until the approved text is added to `body` (one paragraph per string).
 */
export type Policy = { slug: string; title: string; summary: string; covers: string[]; body?: string[] };
export const policies: Policy[] = [
  {
    slug: 'program-terms',
    title: 'Program Terms',
    summary: 'The terms that apply to our training programs.',
    covers: ['Eligibility', 'Attendance', 'Batch changes', 'Access period', 'Learning resources', 'Completion requirements'],
  },
  {
    slug: 'fee-refund-policy',
    title: 'Fee & Refund Policy',
    summary: 'Payment, cancellation and refund terms, in plain language.',
    covers: ['Payment terms', 'Cancellation conditions', 'Refund conditions', 'Applicable deadlines'],
  },
  {
    slug: 'certificate-policy',
    title: 'Certificate Policy',
    summary: 'Who issues our certificates and how to earn one.',
    covers: ['Who issues the certificate', 'Eligibility criteria', 'Assessment and completion requirements', 'Participation or completion certificate'],
  },
  {
    slug: 'internship-policy',
    title: 'Internship Policy',
    summary: 'How our internships work.',
    covers: ['Selection', 'Duration', 'Project / work expectations', 'Supervision', 'Deliverables', 'Certificate conditions', 'Paid or unpaid'],
  },
  {
    slug: 'placement-support-disclaimer',
    title: 'Placement Support Disclaimer',
    summary: 'The placement support we offer, and what it does not include.',
    covers: ['The placement preparation and assistance offered', 'Training or placement assistance does not guarantee a job unless a specific written guarantee exists'],
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    summary: 'How we handle the information you share with us.',
    covers: ['What enquiry data is collected', 'Why it is collected', 'How it is used', 'How to contact us about your data'],
  },
  {
    slug: 'terms',
    title: 'Terms & Conditions',
    summary: 'The terms for using this website and enrolling in our programs.',
    covers: ['Website use', 'Program enrolment', 'Payments', 'Intellectual property', 'Other relevant terms'],
  },
];
export const getPolicy = (slug: string) => policies.find((p) => p.slug === slug);

/** Footer columns. */
export const footerGroups: NavGroup[] = [
  {
    label: 'Explore',
    items: [
      { label: 'Programs', path: '/programs' },
      { label: 'Technical Training', path: '/programs/technical-training' },
      { label: 'Internships', path: '/internships' },
      { label: 'Aptitude & Employability', path: '/programs/aptitude-employability' },
      { label: 'Our Trainers', path: '/trainers' },
    ],
  },
  {
    label: 'Partner',
    items: [
      { label: 'For Colleges', path: '/for-colleges' },
      { label: 'For Companies', path: '/for-companies' },
      { label: 'About Us', path: '/about' },
      { label: 'FAQs', path: '/faq' },
      { label: 'Contact Us', path: '/contact' },
    ],
  },
  { label: 'Policies', items: policies.map((p) => ({ label: p.title, path: `/${p.slug}` })) },
];
