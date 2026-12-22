import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Send } from 'lucide-react';
import { site } from '@/shared/data/site';
import type { FieldSpec, FormSpec } from '@/shared/data/forms';
import { useKit, useTo } from '@/shared/kit';
import { ConsentBox, Field, Honeypot, Select } from './parts';

const PHONE = /^\+?\d{10,15}$/;

/** Build the zod schema for a form from its field list. */
function schemaFor(fields: FieldSpec[]) {
  const shape: Record<string, z.ZodType> = {};
  for (const f of fields) {
    let s: z.ZodType;
    if (f.type === 'email') {
      s = z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address'));
      if (!f.required) s = z.literal('').or(s);
    } else if (f.type === 'tel') {
      s = z
        .string()
        .trim()
        .transform((v) => v.replace(/[\s()-]/g, ''))
        .pipe(z.string().regex(PHONE, 'Enter a valid phone number (10–15 digits)'));
      if (!f.required) s = z.literal('').or(s);
    }
    else if (f.type === 'select') s = f.required ? z.string().min(1, `Please choose ${f.label.toLowerCase()}`) : z.string().optional();
    else {
      const max = f.type === 'textarea' ? 2000 : 120;
      const base = z.string().trim().max(max, 'This is too long');
      s = f.required ? base.min(2, `Please enter ${f.label.toLowerCase()}`) : base.optional().or(z.literal(''));
    }
    shape[f.name] = s;
  }
  shape.consent = z.boolean().refine((v) => v === true, 'Please accept the privacy policy to continue');
  shape.website = z.string().max(200).optional(); // honeypot
  return z.object(shape);
}

function mailtoFor(spec: FormSpec, values: Record<string, unknown>) {
  const lines = spec.fields.map((f) => `${f.label}: ${String(values[f.name] ?? '').trim() || '—'}`);
  const who = String(values.fullName ?? '').trim();
  const subject = `${spec.subject}${who ? ` — ${who}` : ''}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Generic enquiry form. Frontend only: validates, then opens the visitor's email app
 * with the details filled in. TODO(api): POST `values` to the API instead.
 */
export function FormView({ spec, prefill }: { spec: FormSpec; prefill?: Record<string, string> }) {
  const { form: kit } = useKit();
  const to = useTo();
  const schema = useMemo(() => schemaFor(spec.fields), [spec]);
  const defaults = useMemo(() => {
    const d: Record<string, unknown> = { consent: false, website: '' };
    for (const f of spec.fields) d[f.name] = prefill?.[f.name] ?? '';
    return d;
  }, [spec, prefill]);
  const { register, handleSubmit, formState, reset } = useForm({ resolver: zodResolver(schema), defaultValues: defaults, mode: 'onTouched' });
  const errors = formState.errors as Record<string, { message?: string } | undefined>;
  const [done, setDone] = useState<string | null>(null);

  const submit = handleSubmit((values) => {
    if ((values as Record<string, unknown>).website) return; // bot
    const href = mailtoFor(spec, values as Record<string, unknown>);
    setDone(href);
    window.location.href = href;
  });

  if (done) {
    return (
      <div className={kit.successPanel}>
        <CheckCircle2 size={52} className={kit.successIcon} />
        <h3 className={kit.successTitle}>Almost done!</h3>
        <p className={kit.successText}>{spec.success}</p>
        <p className={`${kit.successText} text-sm`}>
          Email app didn&apos;t open? Write to{' '}
          <a href={`mailto:${site.email}`} className={kit.successLink}>
            {site.email}
          </a>
          .
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={done} className={kit.primaryButton}>
            Open email again
          </a>
          <button
            onClick={() => {
              reset(defaults);
              setDone(null);
            }}
            className={kit.secondaryButton}
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  const id = (n: string) => `${spec.id}-${n}`;
  return (
    <form onSubmit={submit} noValidate className={kit.form}>
      <div className={kit.grid}>
        {spec.fields.map((f) => {
          const err = errors[f.name]?.message;
          const common = {
            id: id(f.name),
            'aria-invalid': !!err,
            'aria-describedby': `${id(f.name)}-error`,
            autoComplete: f.autoComplete,
            ...register(f.name),
          };
          return (
            <Field key={f.name} kit={kit} id={id(f.name)} label={f.label} required={f.required} error={err} wide={f.wide}>
              {f.type === 'select' ? (
                <Select kit={kit} {...common} defaultValue="">
                  <option value="" disabled>
                    Select…
                  </option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </Select>
              ) : f.type === 'textarea' ? (
                <textarea rows={4} className={kit.textarea} placeholder={f.placeholder} {...common} />
              ) : (
                <input type={f.type} className={kit.input} placeholder={f.placeholder} {...common} />
              )}
            </Field>
          );
        })}
        <ConsentBox kit={kit} privacyHref={to('/privacy')} error={errors.consent?.message} inputProps={register('consent')} />
      </div>
      <Honeypot {...register('website')} />
      <button type="submit" className={kit.submit}>
        <Send size={17} /> {spec.submit}
      </button>
      <p className={kit.note}>
        We use these details only to respond to your enquiry. Submitting opens your email app with a message to {site.email}.
      </p>
    </form>
  );
}
