/**
 * CampusNexus company details. Every page reads from this file.
 * Values marked TO CONFIRM are placeholders — replace them with the client's real details.
 */
export const site = {
  name: 'CampusNexus',
  tagline: 'From Campus to Corporate.',
  promise: 'Bridging Campuses. Building Careers. Connecting Industries.',
  description:
    'CampusNexus bridges campus and corporate — industry-ready programs, live projects, internships and placement support for students, partnerships for colleges and job-ready talent for companies.',
  copyrightYear: 2026,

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
} as const;

export const phoneHref = site.phone ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : '';
export const whatsappHref = site.whatsapp ? `https://wa.me/${site.whatsapp}` : '';

/**
 * SAMPLE / TO CONFIRM — headline figures. Shown as "XX+" style placeholders
 * until real numbers are filled in (set `value`).
 */
export const stats: Array<{ value?: number; suffix: string; placeholder: string; label: string }> = [
  { placeholder: 'XX,XXX+', suffix: '+', label: 'Students trained' },
  { placeholder: 'X,XXX+', suffix: '+', label: 'Students placed' },
  { placeholder: 'XXX+', suffix: '+', label: 'Partner colleges' },
  { placeholder: 'XXX+', suffix: '+', label: 'Hiring partners' },
];
export const statsAreReal = stats.every((s) => typeof s.value === 'number');

/** TO CONFIRM — hiring partners whose logos may be shown (with permission). Empty = placeholders. */
export const partners: Array<{ name: string; logo?: string }> = [];
