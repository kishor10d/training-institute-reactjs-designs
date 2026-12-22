import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Check, Hourglass } from 'lucide-react';
import { credibility, finalCta, partnerships, projects, testimonials, trainers } from '@/shared/data/content';
import { pillars } from '@/shared/data/programs';
import { icons, type IconKey } from '@/shared/icons';
import { useKit, useTo } from '@/shared/kit';
import { Reveal } from '@/shared/motion';

/**
 * Honest placeholder for content the client has not supplied yet (brief §4, §10: nothing
 * is invented). Says what will appear here once it is verified.
 */
export function ComingSoon({ icon = 'sparkles', title = 'Coming soon', text, items, action }: { icon?: IconKey; title?: string; text: ReactNode; items?: string[]; action?: ReactNode }) {
  const { t } = useKit();
  const Icon = icons[icon];
  return (
    <Reveal className={`relative overflow-hidden ${t.card} !border-dashed`}>
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <span className={`grid h-14 w-14 shrink-0 place-items-center ${t.iconBadge}`}>
          <Icon size={24} />
        </span>
        <div className="min-w-0 flex-1">
          <span className={`${t.tag} gap-1.5`}>
            <Hourglass size={12} className="mt-px" /> {title}
          </span>
          <p className={`mt-3 max-w-2xl ${t.body}`}>{text}</p>
          {items && (
            <ul className={`mt-4 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2 ${t.muted}`}>
              {items.map((x) => (
                <li key={x} className="flex gap-2">
                  <Check size={15} className="mt-0.5 shrink-0 text-cn-sky" /> {x}
                </li>
              ))}
            </ul>
          )}
          {action && <div className="mt-6">{action}</div>}
        </div>
      </div>
    </Reveal>
  );
}

/** "To be announced" value for details the client has not confirmed. */
export function Tba({ children = 'To be announced' }: { children?: ReactNode }) {
  const { t } = useKit();
  return <span className={`italic ${t.muted}`}>{children}</span>;
}

/** Brief §3.2: the three proof-led themes. */
export function CredibilityThemes() {
  const { t } = useKit();
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {credibility.themes.map((th, i) => {
        const Icon = icons[th.icon];
        return (
          <Reveal as="li" key={th.title} delay={i * 90} className={`flex items-center gap-4 ${t.card} !p-5`}>
            <span className={`grid h-11 w-11 shrink-0 place-items-center ${t.iconBadge}`}>
              <Icon size={20} />
            </span>
            <span className={`font-semibold ${t.strong}`}>{th.title}</span>
          </Reveal>
        );
      })}
    </ul>
  );
}

/** Brief §3.4: the three pillars, each linking to its page. */
export function PillarCards() {
  const { t } = useKit();
  const to = useTo();
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {pillars.map((p, i) => {
        const Icon = icons[p.icon];
        return (
          <Reveal key={p.id} delay={i * 110}>
            <Link to={to(p.path)} className={`fx-lift fx-glow-border group relative flex h-full flex-col overflow-hidden ${i === 1 ? t.cardFeature : t.card}`}>
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border-[18px] border-current opacity-[0.06] transition-transform duration-700 group-hover:scale-125" aria-hidden />
              <span className={t.stepNum}>Pillar 0{i + 1}</span>
              <span className={`fx-icon mt-5 grid h-14 w-14 place-items-center ${t.iconBadge}`}>
                <Icon size={26} />
              </span>
              <h3 className={`mt-5 ${t.h3} !text-2xl`}>{p.label}</h3>
              <p className={`mt-3 ${t.body}`}>{p.text}</p>
              <span className={`mt-auto inline-flex items-center gap-1.5 pt-7 font-semibold ${t.link}`}>
                Learn more <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

/** Brief §3.8: real trainer profiles only, with consent. */
export function TrainerGrid() {
  const { t, Button } = useKit();
  const to = useTo();
  if (!trainers.length)
    return (
      <ComingSoon
        icon="users"
        text="Our trainer profiles are being prepared. Each profile will be published with the trainer's consent and will include:"
        items={['A real photograph', 'Name and role', 'Verified qualifications and certifications', 'Relevant industry experience', 'Training experience', 'Subject expertise and a short introduction']}
        action={
          <Button href={to('/contact')} variant="secondary">
            Ask about our trainers
          </Button>
        }
      />
    );
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {trainers.map((tr, i) => (
        <Reveal key={tr.name} delay={(i % 3) * 90} className={`${t.card} !p-0 overflow-hidden`}>
          <img src={tr.photo} alt={`${tr.name}, ${tr.role}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <div className="p-6">
            <h3 className={t.h3}>{tr.name}</h3>
            <p className={`text-sm ${t.link}`}>{tr.role}</p>
            <p className={`mt-3 text-sm ${t.body}`}>{tr.intro}</p>
            <dl className={`mt-4 space-y-2 text-sm ${t.body}`}>
              <div>
                <dt className={`text-xs uppercase tracking-wider ${t.muted}`}>Qualifications</dt>
                <dd>{tr.qualifications.join(' · ')}</dd>
              </div>
              <div>
                <dt className={`text-xs uppercase tracking-wider ${t.muted}`}>Experience</dt>
                <dd>
                  {tr.industryExperience} industry · {tr.trainingExperience} training
                </dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              {tr.expertise.map((x) => (
                <span key={x} className={t.toolChip}>
                  {x}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Brief §3.9: genuine projects; samples are labelled as samples. */
export function ProjectGrid() {
  const { t } = useKit();
  if (!projects.length)
    return (
      <ComingSoon
        icon="laptop"
        text="Project showcases will be added as permissions are confirmed. Each will clearly say whether it is a sample/demo or work completed by our students, and include:"
        items={['The problem or objective', 'Technologies and tools used', 'The student contribution', 'Learning outcomes', 'Screenshots, demo links or short videos']}
      />
    );
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((p, i) => (
        <Reveal key={p.title} delay={(i % 2) * 90} className={t.card}>
          <span className={t.tag}>{p.kind === 'sample' ? 'Sample / demo project' : 'Student project'}</span>
          <h3 className={`mt-4 ${t.h3}`}>{p.title}</h3>
          <p className={`mt-2 ${t.body}`}>{p.objective}</p>
          <p className={`mt-3 text-sm ${t.body}`}>
            <b className={t.strong}>Contribution:</b> {p.contribution}
          </p>
          <p className={`mt-1 text-sm ${t.body}`}>
            <b className={t.strong}>Outcome:</b> {p.outcome}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tools.map((x) => (
              <span key={x} className={t.toolChip}>
                {x}
              </span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Brief §3.10: only genuine partners, with permission and the nature of the work. */
export function PartnerList() {
  const { t } = useKit();
  if (!partnerships.length)
    return (
      <ComingSoon
        icon="handshake"
        text="Partner institutions and companies will be shown here once each partnership is confirmed and permission to display it has been given, along with:"
        items={['The nature of the collaboration', 'The year', 'Whether it is completed or ongoing']}
      />
    );
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {partnerships.map((p) => (
        <Reveal as="li" key={p.name} className={`${t.card} text-center`}>
          {p.logo ? <img src={p.logo} alt={p.name} className="mx-auto h-14 w-auto object-contain" /> : <div className={`${t.h3}`}>{p.name}</div>}
          <p className={`mt-3 text-sm ${t.body}`}>{p.nature}</p>
          <p className={`mt-1 text-xs ${t.muted}`}>
            {p.status === 'completed' ? 'Completed' : 'Ongoing'}
            {p.year ? ` · ${p.year}` : ''}
          </p>
        </Reveal>
      ))}
    </ul>
  );
}

/** Brief §3.11: real, consented testimonials only. */
export function TestimonialList() {
  const { t } = useKit();
  if (!testimonials.length)
    return (
      <ComingSoon
        icon="chat"
        text="Feedback from students, trainers and institutions will be published here with each person's consent, including their name, role or course, and institution or batch where permitted."
      />
    );
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((q, i) => (
        <Reveal as="figure" key={q.name + i} delay={i * 90} className={t.card}>
          <blockquote className={`${t.body}`}>“{q.quote}”</blockquote>
          <figcaption className="mt-5">
            <div className={`font-semibold ${t.strong}`}>{q.name}</div>
            <div className={`text-sm ${t.muted}`}>{[q.role, q.institution, q.batch].filter(Boolean).join(' · ')}</div>
          </figcaption>
        </Reveal>
      ))}
    </div>
  );
}

/** Brief §3.13: one enquiry route per audience. */
export function EnquiryOptions() {
  const { t, Button } = useKit();
  const to = useTo();
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {finalCta.options.map((o, i) => {
        const Icon = icons[o.icon];
        return (
          <Reveal key={o.who} delay={i * 100} className={`flex flex-col ${i === 0 ? t.cardFeature : t.card}`}>
            <span className={`grid h-12 w-12 place-items-center ${t.iconBadge}`}>
              <Icon size={22} />
            </span>
            <div className={`mt-5 ${t.eyebrow}`}>{o.who}</div>
            <h3 className={`mt-2 ${t.h3} !text-xl`}>{o.title}</h3>
            <div className="mt-auto pt-6">
              <Button href={to(o.to)} variant={i === 0 ? 'primary' : 'secondary'}>
                {o.cta} <ArrowRight size={15} />
              </Button>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
