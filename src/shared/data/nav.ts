import { programs, tracks } from './programs';

export type NavItem = { label: string; path: string; description?: string };
export type NavGroup = { label: string; path?: string; items: NavItem[] };

/** Header menus. */
export const navGroups: NavGroup[] = [
  {
    label: 'Programs',
    path: '/programs',
    items: [
      { label: 'All programs', path: '/programs', description: 'Find your track with the program finder' },
      ...tracks.map((t) => ({ label: t.label, path: `/programs?track=${t.id}`, description: programs.filter((p) => p.track === t.id).map((p) => p.name).join(' · ') })),
      { label: 'Internships', path: '/internships', description: 'Real projects with mentors' },
      { label: 'Placements', path: '/placements', description: 'From résumé to offer letter' },
    ],
  },
  {
    label: 'Partners',
    items: [
      { label: 'For colleges', path: '/colleges', description: 'MOUs, faculty development, campus drives' },
      { label: 'Hire talent', path: '/hire', description: 'Trained, assessed freshers' },
      { label: 'Corporate training', path: '/corporate-training', description: 'Upskill your teams' },
    ],
  },
  {
    label: 'About',
    items: [
      { label: 'About us', path: '/about', description: 'Our mission and values' },
      { label: 'Life at CampusNexus', path: '/life', description: 'Events, hackathons and milestones' },
      { label: 'Blog', path: '/blog', description: 'Career guides and news' },
      { label: 'FAQ', path: '/faq', description: 'Questions, answered' },
      { label: 'Verify certificate', path: '/verify', description: 'Check a CampusNexus certificate' },
    ],
  },
];

/** Footer columns. */
export const footerGroups: NavGroup[] = [
  { label: 'Students', items: [{ label: 'Programs', path: '/programs' }, { label: 'Internships', path: '/internships' }, { label: 'Placements', path: '/placements' }, { label: 'Verify certificate', path: '/verify' }] },
  { label: 'Partners', items: [{ label: 'For colleges', path: '/colleges' }, { label: 'Hire talent', path: '/hire' }, { label: 'Corporate training', path: '/corporate-training' }] },
  { label: 'Company', items: [{ label: 'About us', path: '/about' }, { label: 'Life at CampusNexus', path: '/life' }, { label: 'Blog', path: '/blog' }, { label: 'FAQ', path: '/faq' }, { label: 'Contact', path: '/contact' }] },
];

export const upcomingPages = {
  privacy: { title: 'Privacy policy', summary: 'How we collect, use and protect your information. The full policy will be published soon.' },
  terms: { title: 'Terms & conditions', summary: 'The terms of use for this website will be published soon.' },
};
