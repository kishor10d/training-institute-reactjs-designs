import { pillars, publishedPrograms } from './programs';

/**
 * Enquiry forms (frontend only for now): fields are validated in the browser, then the
 * visitor's email app opens with the details filled in, addressed to site.email.
 * TODO: when an API exists, post the same values to it instead (see FormView).
 */
export type FieldType = 'text' | 'email' | 'tel' | 'select' | 'textarea';
export type FieldSpec = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: readonly string[];
  wide?: boolean;
  autoComplete?: string;
};
export type FormSpec = { id: string; subject: string; submit: string; success: string; fields: FieldSpec[] };

const name: FieldSpec = { name: 'fullName', label: 'Full name', type: 'text', required: true, placeholder: 'Your full name', autoComplete: 'name' };
const email: FieldSpec = { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'you@example.com', autoComplete: 'email' };
const emailOptional: FieldSpec = { ...email, required: false };
const phone: FieldSpec = { name: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+91 98765 43210', autoComplete: 'tel' };
const mobile: FieldSpec = { ...phone, label: 'Mobile' };
const qualification: FieldSpec = { name: 'qualification', label: 'Current qualification', type: 'text', required: true, placeholder: 'e.g. B.E. Computer, 3rd year' };
const mode: FieldSpec = { name: 'mode', label: 'Preferred mode', type: 'select', required: true, options: ['Online', 'Offline', 'Either'] };
/** Areas of interest: the three pillars plus any published course. */
export const interestOptions = [...pillars.map((p) => p.label), ...publishedPrograms.map((p) => p.name), 'Not sure yet'];
const message = (label = 'Message', required = false): FieldSpec => ({ name: 'message', label, type: 'textarea', required, wide: true, placeholder: 'Anything you would like us to know…' });

export const forms = {
  /** Brief §3.13 student form: name, mobile/email, area of interest, qualification, preferred mode. */
  student: {
    id: 'student',
    subject: 'Program enquiry',
    submit: 'Send enquiry',
    success: 'Your email app should now be open with your enquiry filled in — press send and we will get back to you.',
    fields: [
      name, mobile, emailOptional,
      { name: 'interest', label: 'Course or area of interest', type: 'select', required: true, options: interestOptions },
      qualification, mode,
      message('Anything else?'),
    ],
  },
  internship: {
    id: 'internship',
    subject: 'Internship application',
    submit: 'Apply for an internship',
    success: 'Your email app should now be open with your application filled in — attach your résumé and press send.',
    fields: [
      name, mobile, emailOptional,
      { name: 'college', label: 'College / institution', type: 'text', required: true, placeholder: 'College / university', autoComplete: 'organization' },
      qualification,
      { name: 'area', label: 'Area of interest', type: 'text', required: true, placeholder: 'e.g. Web development' },
      mode,
      message('About you'),
    ],
  },
  /** Brief §3.13 college form: institution, contact person/designation, department, contact details, requirement, timeline. */
  college: {
    id: 'college',
    subject: 'Institutional partnership enquiry',
    submit: 'Discuss Institutional Partnership',
    success: 'Your email app should now be open with your enquiry filled in — press send and we will get in touch.',
    fields: [
      { name: 'institution', label: 'Institution', type: 'text', required: true, placeholder: 'College / university', autoComplete: 'organization' },
      { ...name, label: 'Contact person' },
      { name: 'designation', label: 'Designation', type: 'text', required: true, placeholder: 'e.g. Training & Placement Officer' },
      { name: 'department', label: 'Department', type: 'text', required: true, placeholder: 'e.g. Computer Engineering' },
      email, phone,
      {
        name: 'requirement',
        label: 'Requirement',
        type: 'select',
        required: true,
        options: [
          'Campus-based technical training',
          'Aptitude program',
          'Soft skills & placement preparation',
          'Internships & project-based learning',
          'Faculty development / workshop',
          'Industry engagement & recruitment support',
          'Not sure yet — let us discuss',
        ],
      },
      { name: 'timeline', label: 'Expected timeline', type: 'select', required: true, options: ['Within a month', '1–3 months', 'Next semester', 'Next academic year', 'Just exploring'] },
      message('Details'),
    ],
  },
  hire: {
    id: 'hire',
    subject: 'Hiring enquiry',
    submit: 'Send hiring request',
    success: 'Your email app should now be open with your request filled in — press send and we will share matching profiles.',
    fields: [
      name,
      { name: 'company', label: 'Company', type: 'text', required: true, autoComplete: 'organization' },
      email, phone,
      { name: 'need', label: 'I need', type: 'select', required: true, options: ['Fresher hiring', 'Campus hiring drive', 'Train-to-hire program', 'Corporate training'] },
      { name: 'roles', label: 'Roles & number of hires', type: 'text', placeholder: 'e.g. 5 React developers' },
      message('Details'),
    ],
  },
  contact: {
    id: 'contact',
    subject: 'Website enquiry',
    submit: 'Send message',
    success: 'Your email app should now be open with your message filled in — press send and we will reply soon.',
    fields: [
      name, email, phone,
      { name: 'topic', label: 'I am contacting you as a', type: 'select', required: true, options: ['Student', 'College / university', 'Company', 'Other'] },
      message('Message', true),
    ],
  },
} satisfies Record<string, FormSpec>;

