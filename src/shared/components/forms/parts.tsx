import type { InputHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';
import { ChevronDown } from 'lucide-react';
import type { FormKit } from './kit';

/** Fixed-height error slot so the layout never jumps when errors appear. */
export function FieldError({ kit, id, msg }: { kit: FormKit; id?: string; msg?: string }) {
  return (
    <p id={id} className={kit.error} aria-live="polite">
      {msg}
    </p>
  );
}

export function Field({
  kit,
  id,
  label,
  required = false,
  error,
  hint,
  wide = false,
  children,
}: {
  kit: FormKit;
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`min-w-0 ${wide ? kit.wide : ''}`}>
      <label htmlFor={id} className={kit.label}>
        {label} {required ? <span className={kit.required}>*</span> : <span className={kit.optional}>(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className={kit.hint}>{hint}</p>}
      <FieldError kit={kit} id={`${id}-error`} msg={error} />
    </div>
  );
}

/** Native select with the kit's chevron (if the kit sets `selectIcon`). */
export function Select({ kit, children, ...props }: { kit: FormKit; children: ReactNode } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  if (!kit.selectIcon) return <select className={kit.select} {...props}>{children}</select>;
  return (
    <div className="relative">
      <select className={`${kit.select} appearance-none pr-10`} {...props}>
        {children}
      </select>
      <ChevronDown size={16} className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 ${kit.selectIcon}`} aria-hidden />
    </div>
  );
}

/** Privacy-policy consent checkbox (the client may remove it later). */
export function ConsentBox({
  kit,
  privacyHref,
  error,
  inputProps,
}: {
  kit: FormKit;
  privacyHref: string;
  error?: string;
  inputProps: InputHTMLAttributes<HTMLInputElement>;
}) {
  return (
    <div className={`min-w-0 ${kit.wide}`}>
      <label className={kit.consent}>
        <input type="checkbox" className={kit.checkbox} aria-invalid={!!error} {...inputProps} />
        <span>
          I agree to the{' '}
          <Link to={privacyHref} target="_blank" className={kit.consentLink}>
            privacy policy
          </Link>{' '}
          and allow CampusNexus to contact me about this enquiry.
        </span>
      </label>
      <FieldError kit={kit} msg={error} />
    </div>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
      <label>
        Website
        <input type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
}
