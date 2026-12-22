/**
 * CampusNexus company details. Every page reads from this file.
 * Values marked TO CONFIRM are placeholders — replace them with the client's real details.
 */
export const site = {
  name: 'CampusNexus',
  tagline: 'From Campus to Corporate.',
  promise: 'Bridging Campuses. Building Careers. Connecting Industries.',
  /** Brief §11: the overall positioning. */
  description:
    'CampusNexus is a professional technical training, internship and career development partner that connects campuses with corporate expectations.',
  copyrightYear: 2026,
  /** TO CONFIRM: the live address, e.g. 'https://campusnexus.in' (no trailing slash). Enables canonical URLs. */
  url: '' as string,

  /** TO CONFIRM: the enquiry forms open an email to this address. */
  email: 'info@campusnexus.in',
  /** TO CONFIRM: leave empty to hide phone/WhatsApp links everywhere. Format: '+91 98765 43210'. */
  phone: '' as string,
  /** TO CONFIRM: WhatsApp number in international format without '+' (e.g. '919876543210'); empty hides it. */
  whatsapp: '' as string,
  /** TO CONFIRM */
  address: '' as string,
  addressPlaceholder: 'Centre address will be published soon',
  /** TO CONFIRM: add the real profile URLs; empty list hides the icons. */
  socials: [] as Array<{ label: string; href: string }>,
  /** TO CONFIRM: e.g. 'Mon–Sat, 10:00 am – 6:00 pm'; empty shows "to be announced". */
  hours: '' as string,
} as const;

/** Brief §5: the parent company, shown on the About page and in the footer. */
export const parent = {
  name: 'Xcel Tech',
  tagline: 'Innovate. Transform. Excel.',
  /** TO CONFIRM: the Xcel Tech website address; empty = name shown without a link. */
  url: '' as string,
  line: 'CampusNexus is the education and career-development venture of Xcel Tech, focused on technical training, internships and employability development.',
} as const;

export const phoneHref = site.phone ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : '';
export const whatsappHref = site.whatsapp ? `https://wa.me/${site.whatsapp}` : '';

/**
 * TO CONFIRM — impact figures. Brief §4: only authentic numbers backed by records, with
 * a date or period. Nothing is shown on the site until EVERY figure has a real `value`.
 */
export const stats: Array<{ value?: number; suffix: string; placeholder: string; label: string }> = [
  { placeholder: '', suffix: '+', label: 'Students trained' },
  { placeholder: '', suffix: '+', label: 'Colleges partnered' },
  { placeholder: '', suffix: '+', label: 'Projects completed' },
  { placeholder: '', suffix: '+', label: 'Internships facilitated' },
];
export const statsAreReal = stats.every((s) => typeof s.value === 'number');

/** Used by the hidden constellation section only; real partners go in content.ts → partnerships. */
export const partners: Array<{ name: string; logo?: string }> = [];
/** TO CONFIRM — the period the figures cover, e.g. 'as of March 2027'. */
export const statsPeriod = '';
