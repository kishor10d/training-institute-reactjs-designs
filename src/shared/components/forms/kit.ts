/**
 * Styling slots for the shared FormView. Each design provides one FormKit —
 * the fields, validation and messages stay identical across designs.
 */
export type FormKit = {
  /** <form> wrapper */
  form: string;
  grid: string;
  label: string;
  required: string;
  optional: string;
  hint: string;
  error: string;
  input: string;
  /** extra classes for <select> (the view adds appearance-none + a chevron icon) */
  select: string;
  selectIcon: string;
  textarea: string;
  /** privacy consent box */
  consent: string;
  checkbox: string;
  consentLink: string;
  /** submit + notes */
  submit: string;
  note: string;
  alert: string;
  alertLink: string;
  /** success panel */
  successPanel: string;
  successIcon: string;
  successTitle: string;
  successText: string;
  successStrong: string;
  successLink: string;
  primaryButton: string;
  secondaryButton: string;
  /** full-width field (spans both grid columns) */
  wide: string;
};
