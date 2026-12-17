import { Fragment } from 'react';
import { Link } from 'react-router';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { FormKit } from '@/shared/components/forms/kit';
import { journey } from '@/shared/data/content';
import { whatsappHref } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import type { ButtonProps, DesignKit, PageHeroProps, Tokens } from '@/shared/kit';
import { useTo } from '@/shared/kit';
import { delay, DrawPath, Reveal, useScrollProgress, WordBlock, WordReveal } from '@/shared/motion';

/* ───────────────────────── Tokens ───────────────────────── */
export const tokensA: Tokens = {
  display: 'font-poppins',
  h1: 'font-poppins text-[38px] font-bold leading-[1.08] tracking-tight text-cn-ink sm:text-5xl md:text-[60px]',
  h2: 'font-poppins text-3xl font-bold tracking-tight text-cn-ink md:text-[44px] md:leading-[1.1]',
  h3: 'font-poppins text-lg font-semibold text-cn-ink',
  eyebrow: 'text-xs font-bold uppercase tracking-[.22em] text-cn-blue',
  lead: 'text-lg leading-relaxed text-slate-600',
  body: 'leading-relaxed text-slate-600',
  muted: 'text-slate-500',
  accent: 'fx-metal',
  strong: 'text-cn-ink',
  card: 'rounded-[24px] border border-slate-200 bg-white p-7 shadow-sm',
  cardFeature: 'rounded-[24px] border border-cn-amber/40 bg-gradient-to-br from-amber-50 via-white to-white p-7 shadow-sm',
  iconBadge: 'rounded-2xl bg-cn-sky/10 text-cn-blue transition-colors group-hover:bg-cn-blue group-hover:text-white',
  chip: 'rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-cn-ink transition hover:border-cn-blue hover:text-cn-blue',
  chipOn: 'rounded-full border border-cn-navy bg-cn-navy px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cn-navy/20',
  toolChip: 'rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600',
  tag: 'inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200',
  link: 'text-cn-blue',
  divider: 'border-slate-200 divide-slate-200',
  stepNum: 'font-poppins text-sm font-bold text-cn-orange',
  section: 'bg-cn-paper',
  sectionAlt: 'bg-white',
  sectionDark: 'bg-cn-navy',
  onDarkH: '!text-white',
  onDarkBody: '!text-white/75',
  photo: 'border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-amber-50 text-cn-blue',
  ring: 'focus-visible:outline-cn-blue',
};

const input =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-cn-ink outline-none transition placeholder:text-slate-400 focus:border-cn-blue focus:ring-4 focus:ring-cn-sky/20 aria-[invalid=true]:border-red-400';

export const formA: FormKit = {
  form: 'relative rounded-[28px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70 md:p-10',
  grid: 'grid gap-x-5 gap-y-2 md:grid-cols-2',
  wide: 'md:col-span-2',
  label: 'mb-1.5 block text-sm font-semibold text-cn-ink',
  required: 'text-cn-orange',
  optional: 'font-normal text-slate-400',
  hint: 'mt-1.5 text-xs text-slate-500',
  error: 'mt-1.5 min-h-4 text-xs font-medium text-red-600',
  input,
  select: `${input} cursor-pointer`,
  selectIcon: 'text-slate-400',
  textarea: `${input} resize-y`,
  consent: 'flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-cn-paper p-4 text-sm text-slate-600',
  checkbox: 'mt-0.5 h-4 w-4 shrink-0 accent-[#FF7A1A]',
  consentLink: 'font-semibold text-cn-blue hover:underline',
  submit:
    'fx-btn-shine mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cn-orange to-cn-amber px-7 py-4 font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 sm:w-auto',
  note: 'mt-3 text-xs text-slate-500',
  alert: 'mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700',
  alertLink: 'font-semibold underline',
  successPanel: 'rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-200/70 md:p-10',
  successIcon: 'mx-auto text-emerald-500',
  successTitle: 'mt-5 font-poppins text-2xl font-bold text-cn-ink',
  successText: 'mx-auto mt-3 max-w-md text-slate-600',
  successStrong: 'text-cn-ink',
  successLink: 'font-semibold text-cn-blue',
  primaryButton: 'rounded-full bg-gradient-to-r from-cn-orange to-cn-amber px-6 py-3 font-semibold text-white',
  secondaryButton: 'rounded-full border border-slate-300 px-6 py-3 font-semibold text-cn-ink hover:border-cn-blue',
};

/* ───────────────────────── Components ───────────────────────── */
const isExternal = (href: string) => /^(tel:|mailto:|https?:|#)/.test(href);

export function ButtonA({ href, children, variant = 'primary', className = '' }: ButtonProps) {
  const styles = {
    primary: 'bg-gradient-to-r from-cn-orange to-cn-amber text-white shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50',
    secondary: 'border-2 border-cn-navy/15 bg-white text-cn-navy hover:border-cn-blue hover:text-cn-blue',
    onDark: 'bg-white text-cn-navy hover:bg-amber-50',
  }[variant];
  const cls = `fx-btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition duration-300 hover:-translate-y-0.5 ${styles} ${className}`;
  return isExternal(href) ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <Link to={href} className={cls}>
      {children}
    </Link>
  );
}

export function PageHeroA({ crumbs, eyebrow, title, accent, intro, actions }: PageHeroProps) {
  const to = useTo();
  const words = title.split(' ').length;
  return (
    <section className="relative overflow-hidden bg-cn-paper">
      <div className="dots-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_30%,#000_30%,transparent_75%)]" aria-hidden />
      <div className="fx-blob -left-40 -top-40 h-[460px] w-[460px] bg-cn-sky/20" aria-hidden />
      <div className="fx-blob -right-24 top-24 h-[380px] w-[380px] bg-cn-amber/20" style={{ animationDuration: '15s' }} aria-hidden />
      {/* decorative swoosh + star */}
      <svg className="pointer-events-none absolute -right-10 top-10 hidden h-[340px] w-[460px] lg:block" viewBox="0 0 460 340" fill="none" aria-hidden>
        <defs>
          <linearGradient id="ph-sw" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#1E6FE0" stopOpacity=".25" />
            <stop offset="1" stopColor="#FF7A1A" />
          </linearGradient>
        </defs>
        <path className="fx-draw-in" d="M10 320 C 120 300, 180 180, 280 150 S 400 60, 420 40" stroke="url(#ph-sw)" strokeWidth="6" strokeLinecap="round" pathLength={1} />
        <path className="fx-twinkle-star" d="M420 8 l8 16 18 2.6 -13 12.7 3 17.9 -16-8.5 -16 8.5 3-17.9 -13-12.7 18-2.6z" fill="#FF8A1A" />
      </svg>
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">
        <nav className="fx-fade-up text-sm text-slate-500" aria-label="Breadcrumb">
          <Link to={to('/')} className="hover:text-cn-blue">
            Home
          </Link>
          {crumbs.map((c) => (
            <Fragment key={c.label}>
              <span className="mx-2 text-slate-300">/</span>
              {c.to ? (
                <Link to={to(c.to)} className="hover:text-cn-blue">
                  {c.label}
                </Link>
              ) : (
                <span className="font-medium text-cn-ink">{c.label}</span>
              )}
            </Fragment>
          ))}
        </nav>
        <div className="fx-fade-up mt-8 text-xs font-bold uppercase tracking-[.22em] text-cn-blue" style={delay(80)}>
          {eyebrow}
        </div>
        <h1 className="mt-4 max-w-4xl font-poppins text-[30px] font-bold leading-[1.08] tracking-tight text-cn-ink min-[360px]:text-[36px] sm:text-5xl md:text-6xl">
          <WordReveal text={title} start={120} />
          {accent && (
            <>
              {' '}
              <WordBlock at={120 + words * 70}>
                <span className="fx-metal">{accent}</span>
              </WordBlock>
            </>
          )}
        </h1>
        {intro && (
          <div className="fx-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-slate-600" style={delay(650)}>
            {intro}
          </div>
        )}
        {actions && (
          <div className="fx-fade-up mt-9 flex flex-wrap gap-3" style={delay(800)}>
            {actions}
          </div>
        )}
      </div>
    </section>
  );
}

/** Five-step journey on a navy band; the dotted swoosh draws itself as you scroll. */
export function JourneyA({ title, eyebrow = 'Your journey' }: { title?: React.ReactNode; eyebrow?: string }) {
  const [ref, p] = useScrollProgress<HTMLDivElement>(0.9, 0.5);
  return (
    <section className="relative overflow-hidden bg-cn-navy py-16 text-white md:py-24">
      <div className="fx-stars absolute inset-0 opacity-50" aria-hidden />
      <div className="fx-glow absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="text-xs font-bold uppercase tracking-[.22em] text-cn-amber">{eyebrow}</div>
          <h2 className="mt-3 max-w-2xl font-poppins text-3xl font-bold tracking-tight md:text-[44px] md:leading-[1.1]">
            {title ?? (
              <>
                Five steps from classroom to <span className="fx-metal-light">career.</span>
              </>
            )}
          </h2>
        </Reveal>
        <div ref={ref} className="relative mt-10">
          <svg className="absolute inset-x-0 top-0 hidden h-16 w-full md:block" viewBox="0 0 1200 100" preserveAspectRatio="none" fill="none" aria-hidden>
            <defs>
              <linearGradient id="jA" x1="0" x2="1">
                <stop stopColor="#22B8F0" />
                <stop offset="1" stopColor="#FFB020" />
              </linearGradient>
            </defs>
            <path d="M10 88 C 250 88, 300 18, 600 36 S 950 90, 1190 10" stroke="rgba(255,255,255,.1)" strokeWidth="3" strokeLinecap="round" />
            <DrawPath d="M10 88 C 250 88, 300 18, 600 36 S 950 90, 1190 10" progress={p} stroke="url(#jA)" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <ol className="relative grid gap-4 sm:grid-cols-2 md:grid-cols-5 md:pt-20">
            {journey.map((s, i) => {
              const Icon = icons[s.icon];
              const lit = p >= (i + 0.5) / journey.length;
              const last = i === journey.length - 1;
              return (
                <li
                  key={s.title}
                  className={`rounded-2xl border p-5 backdrop-blur transition-all duration-500 ${
                    lit ? (last ? 'border-cn-amber/70 bg-cn-amber/15' : 'border-cn-sky/50 bg-white/10') : 'border-white/10 bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-poppins text-sm font-bold ${last ? 'text-cn-amber' : 'text-cn-sky'}`}>0{i + 1}</span>
                    <Icon size={20} className={lit ? (last ? 'text-cn-amber' : 'text-cn-sky') : 'text-white/40'} />
                  </div>
                  <h3 className="mt-3 font-poppins text-lg font-semibold">
                    {s.title}
                    {last ? ' ★' : ''}
                  </h3>
                  <p className="mt-1 text-sm text-white/70">{s.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function CtaBandA({ title, text }: { title?: React.ReactNode; text?: string }) {
  const to = useTo();
  return (
    <section className="bg-cn-paper py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-r from-cn-orange via-[#FF8F1F] to-cn-amber p-8 text-white md:p-16">
            <svg className="fx-twinkle-star pointer-events-none absolute -right-8 -top-6 h-64 w-64 opacity-25" viewBox="0 0 100 100" aria-hidden>
              <path d="M50 4 l13.7 27.8 30.6 4.4 -22.1 21.6 5.2 30.5 -27.4-14.4 -27.4 14.4 5.2-30.5 -22.1-21.6 30.6-4.4z" fill="#fff" />
            </svg>
            <div className="fx-blob -bottom-24 left-10 h-64 w-64 bg-white/20" aria-hidden />
            <h2 className="relative max-w-2xl font-poppins text-3xl font-bold leading-tight md:text-5xl">{title ?? 'Your corporate chapter starts on campus.'}</h2>
            <p className="relative mt-4 max-w-xl text-white/90">{text ?? 'Talk to a counsellor and map your path from campus to corporate — free, with no obligation.'}</p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <ButtonA href={to('/contact#counselling')} variant="onDark">
                Book free counselling <ArrowRight size={16} />
              </ButtonA>
              {whatsappHref ? (
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-6 py-3.5 font-semibold transition hover:bg-white/10">
                  <MessageCircle size={17} /> WhatsApp us
                </a>
              ) : (
                <Link to={to('/programs')} className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-6 py-3.5 font-semibold transition hover:bg-white/10">
                  Explore programs
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export const kitA: Omit<DesignKit, 'base'> = {
  id: 'a',
  t: tokensA,
  form: formA,
  Button: ButtonA,
  PageHero: PageHeroA,
  Journey: JourneyA,
  CtaBand: CtaBandA,
};
