import type { ReactNode } from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FormView } from '@/shared/components/forms/FormView';
import type { FormSpec } from '@/shared/data/forms';
import { phoneHref, site, whatsappHref } from '@/shared/data/site';
import { useKit } from '@/shared/kit';
import { Reveal } from '@/shared/motion';
import { Container, Section, SectionHead } from '@/shared/sections/basics';

/** Contact details card (hides anything not yet supplied). */
export function ContactCard({ title = 'Talk to us' }: { title?: string }) {
  const { t } = useKit();
  const rows = [
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    ...(site.phone ? [{ icon: Phone, label: 'Phone', value: site.phone, href: phoneHref }] : []),
    ...(whatsappHref ? [{ icon: MessageCircle, label: 'WhatsApp', value: 'Chat with a counsellor', href: whatsappHref }] : []),
    { icon: MapPin, label: 'Centre', value: site.address || site.addressPlaceholder, href: '' },
  ];
  return (
    <div className={t.card}>
      <div className={`${t.h3}`}>{title}</div>
      <ul className="mt-5 space-y-4">
        {rows.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="flex gap-3">
            <span className={`grid h-10 w-10 shrink-0 place-items-center ${t.iconBadge}`}>
              <Icon size={18} />
            </span>
            <span className="min-w-0">
              <span className={`block text-xs uppercase tracking-wider ${t.muted}`}>{label}</span>
              {href ? (
                <a href={href} className={`break-words font-semibold ${t.strong} hover:underline`} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {value}
                </a>
              ) : (
                <span className={`font-semibold ${t.strong}`}>{value}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Section with a heading, an enquiry form and an aside (defaults to the contact card). */
export function FormSection({
  id = 'enquiry',
  eyebrow,
  title,
  accent,
  intro,
  spec,
  prefill,
  aside,
  tone = 'alt',
}: {
  id?: string;
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  spec: FormSpec;
  prefill?: Record<string, string>;
  aside?: ReactNode;
  tone?: 'plain' | 'alt';
}) {
  return (
    <Section tone={tone} id={id}>
      <Container className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <SectionHead eyebrow={eyebrow} title={title} accent={accent} intro={intro} />
          <div className="mt-8">
            <FormView spec={spec} prefill={prefill} />
          </div>
        </div>
        <aside className="min-w-0 space-y-5">
          <Reveal>{aside ?? <ContactCard />}</Reveal>
        </aside>
      </Container>
    </Section>
  );
}
