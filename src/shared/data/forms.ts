import { programs } from './programs';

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
const phone: FieldSpec = { name: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+91 98765 43210', autoComplete: 'tel' };
const message = (label = 'Message', required = false): FieldSpec => ({ name: 'message', label, type: 'textarea', required, wide: true, placeholder: 'Anything you would like us to know…' });

export const forms = {
  counselling: {
    id: 'counselling',
    subject: 'Counselling request',
    submit: 'Book free counselling',
    success: 'Your email app should now be open with your request filled in — just press send and a counsellor will get back to you.',
    fields: [
      name, phone, email,
      { name: 'program', label: 'Program of interest', type: 'select', required: true, options: [...programs.map((p) => p.name), 'Not sure yet — help me choose'] },
      { name: 'status', label: 'I am a', type: 'select', required: true, options: ['Student (final year)', 'Student (other years)', 'Graduate', 'Working professional'] },
      { name: 'mode', label: 'Preferred mode', type: 'select', options: ['Classroom', 'Live online', 'Either'] },
      message(),
    ],
  },
  internship: {
    id: 'internship',
    subject: 'Internship application',
    submit: 'Apply for an internship',
    success: 'Your email app should now be open with your application filled in — attach your résumé and press send.',
    fields: [
      name, phone, email,
      { name: 'college', label: 'College', type: 'text', required: true, placeholder: 'College / university', autoComplete: 'organization' },
      { name: 'track', label: 'Internship track', type: 'select', required: true, options: ['Full Stack', 'Data & AI', 'Cloud & DevOps', 'Design & Marketing'] },
      message('About you'),
    ],
  },
  college: {
    id: 'college',
    subject: 'College partnership enquiry',
    submit: 'Request a meeting',
    success: 'Your email app should now be open with your enquiry filled in — press send and our partnerships team will reach out.',
    fields: [
      name,
      { name: 'designation', label: 'Designation', type: 'text', required: true, placeholder: 'e.g. Training & Placement Officer' },
      { name: 'college', label: 'College / university', type: 'text', required: true, autoComplete: 'organization' },
      email, phone,
      { name: 'interest', label: 'Interested in', type: 'select', required: true, options: ['Campus partnership (MOU)', 'Faculty development program', 'Centre of excellence', 'Value-added courses', 'Placement drive', 'Workshop / hackathon'] },
      message(),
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
