import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { FormKit } from '@/shared/components/forms/kit';
import { deliveryNote, deliveryProcess } from '@/shared/data/content';
import { whatsappHref } from '@/shared/data/site';
import { icons } from '@/shared/icons';
import type { ButtonProps, DesignKit, PageHeroProps, Tokens } from '@/shared/kit';
import { useTo } from '@/shared/kit';
import { delay, Reveal, useScrollProgress, WordBlock, WordReveal } from '@/shared/motion';

/* ───────────────────────── Tokens (dark "space") ───────────────────────── */
export const tokensB: Tokens = {
  display: 'font-sora',
  h1: 'font-sora text-[40px] font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl md:text-[68px]',
  h2: 'font-sora text-3xl font-bold tracking-tight text-white md:text-5xl md:leading-[1.08]',
  h3: 'font-sora text-lg font-semibold text-white',
  eyebrow: 'text-xs font-bold uppercase tracking-[.24em] text-cn-amber',
  lead: 'text-lg leading-relaxed text-slate-300',
  body: 'leading-relaxed text-slate-400',
  muted: 'text-slate-400',
  accent: 'text-grad-sky',
  strong: 'text-white',
  card: 'rounded-[26px] border border-white/10 bg-white/[.04] p-7 backdrop-blur',
  cardFeature: 'rounded-[26px] border border-cn-amber/40 bg-cn-amber/[.07] p-7 backdrop-blur',
  iconBadge: 'rounded-2xl bg-cn-sky/10 text-cn-sky ring-1 ring-cn-sky/25 transition-colors group-hover:bg-cn-sky group-hover:text-cn-deep',
  chip: 'rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-cn-sky hover:text-white',
  chipOn: 'rounded-full border border-white bg-white px-4 py-2 text-sm font-semibold text-cn-deep shadow-[0_0_24px_rgba(34,184,240,.35)]',
  toolChip: 'rounded-md bg-white/[.07] px-2.5 py-1 text-xs font-medium text-slate-300',
  tag: 'inline-flex rounded-full border border-cn-amber/40 px-3 py-1 text-xs font-semibold text-cn-amber',
  link: 'text-cn-sky',
  divider: 'border-white/10 divide-white/10',
  stepNum: 'font-sora text-sm font-bold text-cn-amber',
  section: 'bg-cn-deep',
  sectionAlt: 'bg-[#071233]',
  sectionDark: 'bg-[#0A1A4A]',
  onDarkH: '!text-white',
  onDarkBody: '!text-slate-300',
  photo: 'border border-white/10 bg-gradient-to-br from-cn-blue/25 via-cn-deep to-cn-orange/15 text-cn-sky',
  ring: 'focus-visible:outline-cn-sky',
};

const input =
  'w-full rounded-xl border border-white/15 bg-white/[.05] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cn-sky focus:ring-4 focus:ring-cn-sky/20 aria-[invalid=true]:border-red-400 [color-scheme:dark]';

export const formB: FormKit = {
  form: 'relative rounded-[28px] border border-white/10 bg-white/[.04] p-6 backdrop-blur md:p-10',
  grid: 'grid gap-x-5 gap-y-2 md:grid-cols-2',
  wide: 'md:col-span-2',
  label: 'mb-1.5 block text-sm font-semibold text-white',
  required: 'text-cn-amber',
  optional: 'font-normal text-slate-500',
  hint: 'mt-1.5 text-xs text-slate-400',
  error: 'mt-1.5 min-h-4 text-xs font-medium text-red-300',
  input,
  select: `${input} cursor-pointer [&>option]:bg-cn-deep`,
  selectIcon: 'text-slate-400',
  textarea: `${input} resize-y`,
  consent: 'flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/[.03] p-4 text-sm text-slate-300',
  checkbox: 'mt-0.5 h-4 w-4 shrink-0 accent-[#FFB020]',
  consentLink: 'font-semibold text-cn-sky hover:underline',
  submit:
    'fx-btn-shine mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cn-orange to-cn-amber px-7 py-4 font-semibold text-white shadow-[0_0_34px_rgba(255,122,26,.4)] transition hover:-translate-y-0.5 sm:w-auto',
  note: 'mt-3 text-xs text-slate-500',
  alert: 'mb-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200',
  alertLink: 'font-semibold underline',
  successPanel: 'rounded-[28px] border border-white/10 bg-white/[.04] p-8 text-center backdrop-blur md:p-10',
  successIcon: 'mx-auto text-emerald-400',
  successTitle: 'mt-5 font-sora text-2xl font-bold text-white',
  successText: 'mx-auto mt-3 max-w-md text-slate-300',
  successStrong: 'text-white',
  successLink: 'font-semibold text-cn-sky',
  primaryButton: 'rounded-full bg-gradient-to-r from-cn-orange to-cn-amber px-6 py-3 font-semibold text-white',
  secondaryButton: 'rounded-full border border-white/20 px-6 py-3 font-semibold text-white hover:border-white/60',
};

/* ───────────────────────── Components ───────────────────────── */
const isExternal = (href: string) => /^(tel:|mailto:|https?:|#)/.test(href);

export function ButtonB({ href, children, variant = 'primary', className = '' }: ButtonProps) {
  const styles = {
    primary: 'bg-gradient-to-r from-cn-orange to-cn-amber text-white shadow-[0_0_34px_rgba(255,122,26,.4)] hover:shadow-[0_0_48px_rgba(255,122,26,.6)]',
    secondary: 'border border-white/20 text-white hover:border-white/60 hover:bg-white/5',
    onDark: 'bg-white text-cn-deep hover:bg-sky-50',
  }[variant];
  const cls = `fx-btn-shine inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold transition duration-300 hover:-translate-y-0.5 ${styles} ${className}`;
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

/** Starfield page header with a small orbit — also used by Design C's inner pages. */
export function SpaceHero({ crumbs, eyebrow, title, accent, intro, actions }: PageHeroProps) {
  const to = useTo();
  const words = title.split(' ').length;
  return (
    <section className="relative overflow-hidden bg-cn-deep text-white">
      <div className="fx-stars absolute inset-0" aria-hidden />
      <div className="fx-stars fx-stars-2 absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute -top-40 left-1/3 h-[520px] w-[820px] rounded-full bg-cn-blue/25 blur-[140px]" aria-hidden />
      <div className="absolute -bottom-60 right-0 h-[380px] w-[700px] rounded-full bg-cn-orange/15 blur-[140px]" aria-hidden />
      <svg className="pointer-events-none absolute -right-24 top-1/2 hidden h-[420px] w-[640px] -translate-y-1/2 lg:block" viewBox="0 0 640 420" fill="none" aria-hidden>
        <defs>
          <linearGradient id="sh-o" x1="0" x2="1">
            <stop stopColor="#22B8F0" stopOpacity=".8" />
            <stop offset=".6" stopColor="#1E6FE0" stopOpacity=".25" />
            <stop offset="1" stopColor="#FF7A1A" stopOpacity=".8" />
          </linearGradient>
        </defs>
        <g transform="rotate(-10 320 210)">
          <ellipse cx="320" cy="210" rx="300" ry="130" stroke="url(#sh-o)" strokeWidth="1.6" />
          <ellipse cx="320" cy="210" rx="210" ry="88" stroke="rgba(255,255,255,.1)" strokeDasharray="4 8" />
        </g>
        <circle cx="320" cy="210" r="5" fill="#22B8F0" />
        <circle cx="320" cy="210" r="22" fill="#22B8F0" opacity=".12" />
        <path className="fx-twinkle-star" d="M596 96 l7 14 15.6 2.3 -11.3 11 2.7 15.5 -14-7.3 -14 7.3 2.7-15.5 -11.3-11 15.6-2.3z" fill="#FF8A1A" />
      </svg>
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">
        <nav className="fx-fade-up text-sm text-white/50" aria-label="Breadcrumb">
          <Link to={to('/')} className="hover:text-white">
            Home
          </Link>
          {crumbs.map((c) => (
            <Fragment key={c.label}>
              <span className="mx-2 text-white/25">/</span>
              {c.to ? (
                <Link to={to(c.to)} className="hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span className="text-white/90">{c.label}</span>
              )}
            </Fragment>
          ))}
        </nav>
        <div className="fx-fade-up mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[.2em] text-cn-amber backdrop-blur" style={delay(80)}>
          ★ {eyebrow}
        </div>
        <h1 className="mt-6 max-w-4xl font-sora text-[30px] font-extrabold leading-[1.06] tracking-tight min-[360px]:text-[36px] sm:text-5xl md:text-[64px]">
          <WordReveal text={title} start={120} />
          {accent && (
            <>
              {' '}
              <WordBlock at={120 + words * 70}>
                <span className="text-grad-sky">{accent}</span>
              </WordBlock>
            </>
          )}
        </h1>
        {intro && (
          <div className="fx-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-slate-300" style={delay(650)}>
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

/**
 * Vertical timeline (brief §3.6 training delivery process by default). The centre line fills
 * as you scroll and each step lights up when the line reaches it.
 */
export function FlightPlan({
  title,
  eyebrow = 'Training delivery process',
  steps = deliveryProcess,
  note = deliveryNote,
  id,
}: {
  title?: ReactNode;
  eyebrow?: string;
  steps?: Array<{ title: string; text: string; icon: keyof typeof icons }>;
  note?: string;
  id?: string;
}) {
  const [ref, p] = useScrollProgress<HTMLOListElement>(0.8, 0.35);
  const journey = steps;
  const n = journey.length;
  return (
    <section id={id} className="relative scroll-mt-24 overflow-hidden border-y border-white/10 bg-cn-deep py-16 text-white md:py-24">
      <div className="fx-stars absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute left-1/2 top-0 h-[400px] w-[900px] -translate-x-1/2 rounded-full bg-cn-blue/20 blur-[140px]" aria-hidden />
      <div className="relative mx-auto max-w-5xl px-5 md:px-8">
        <Reveal className="text-center">
          <div className="text-xs font-bold uppercase tracking-[.24em] text-cn-amber">{eyebrow}</div>
          <h2 className="mt-3 font-sora text-3xl font-bold tracking-tight md:text-5xl">
            {title ?? (
              <>
                A Structured Approach to <span className="text-grad-sky">Measurable Learning.</span>
              </>
            )}
          </h2>
        </Reveal>
        <ol ref={ref} className="relative mt-14 space-y-6 md:mt-16 md:space-y-0">
          {/* track + fill */}
          <span className="absolute bottom-6 left-[19px] top-6 w-px bg-white/10 md:left-1/2" aria-hidden />
          <span
            className="absolute left-[19px] top-6 w-px origin-top bg-gradient-to-b from-cn-sky via-cn-blue to-cn-orange shadow-[0_0_12px_rgba(34,184,240,.8)] md:left-1/2"
            style={{ height: 'calc(100% - 3rem)', transform: `scaleY(${p})` }}
            aria-hidden
          />
          {journey.map((s, i) => {
            const Icon = icons[s.icon];
            const lit = p >= i / (n - 1) - 0.02;
            const last = i === n - 1;
            const left = i % 2 === 0;
            return (
              <li key={s.title} className="relative grid grid-cols-[40px_1fr] gap-4 md:grid-cols-2 md:gap-16 md:py-4">
                <span
                  className={`relative z-10 mt-5 grid h-10 w-10 place-items-center rounded-full border transition-all duration-500 md:absolute md:left-1/2 md:top-1/2 md:mt-0 md:-translate-x-1/2 md:-translate-y-1/2 ${
                    lit
                      ? last
                        ? 'border-cn-amber bg-cn-amber text-cn-deep shadow-[0_0_28px_rgba(255,176,32,.8)]'
                        : 'border-cn-sky bg-cn-deep text-cn-sky shadow-[0_0_22px_rgba(34,184,240,.7)]'
                      : 'border-white/15 bg-cn-deep text-white/30'
                  }`}
                >
                  <Icon size={17} />
                </span>
                <div
                  className={`rounded-2xl border p-5 backdrop-blur transition-all duration-500 md:p-6 ${left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'} ${
                    lit ? (last ? 'border-cn-amber/50 bg-cn-amber/10' : 'border-white/15 bg-white/[.06]') : 'border-white/5 bg-white/[.02] opacity-60'
                  }`}
                >
                  <b className={`text-xs uppercase tracking-[.2em] ${last ? 'text-cn-amber' : 'text-cn-sky'}`}>Step {i + 1}</b>
                  <h3 className="mt-1 font-sora text-xl font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
        {note && <p className="mt-10 text-center text-sm text-slate-400">{note}</p>}
      </div>
    </section>
  );
}

/** Sunrise over the planet's horizon. */
export function Sunrise({ title, text, children }: { title?: ReactNode; text?: string; children?: ReactNode }) {
  const to = useTo();
  return (
    <section className="relative overflow-hidden bg-cn-deep pt-20 text-white md:pt-24">
      <div className="fx-stars absolute inset-0 opacity-70" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-[420px] bg-gradient-to-t from-cn-orange/60 via-cn-orange/20 to-transparent" aria-hidden />
      <div className="absolute bottom-[-680px] left-1/2 h-[820px] w-[1700px] -translate-x-1/2 rounded-[100%] border-t-2 border-cn-amber/80 bg-cn-deep shadow-[0_-20px_80px_rgba(255,176,32,.35)]" aria-hidden />
      <Reveal className={`relative mx-auto px-5 pb-48 text-center md:pb-60 ${children ? "max-w-6xl" : "max-w-4xl"}`}>
        <h2 className="font-sora text-[30px] font-extrabold tracking-tight min-[360px]:text-4xl md:text-6xl">
          {title ?? (
            <>
              Take the Next Step with <span className="text-grad-sky">CampusNexus.</span>
            </>
          )}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">{text ?? 'Tell us what you are looking for — a program, an institutional partnership or an industry collaboration.'}</p>
        {children ? (
          <div className="mt-10 text-left">{children}</div>
        ) : (
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonB href={to('/contact')} variant="onDark">
            Enquire now <ArrowRight size={16} />
          </ButtonB>
          {whatsappHref ? (
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold hover:bg-white/10">
              <MessageCircle size={17} /> WhatsApp us
            </a>
          ) : (
            <ButtonB href={to('/programs')} variant="secondary">
              Explore programs
            </ButtonB>
          )}
        </div>
        )}
      </Reveal>
    </section>
  );
}

export const kitB: DesignKit = {
  id: 'b',
  base: '',
  dark: true,
  t: tokensB,
  form: formB,
  Button: ButtonB,
  PageHero: SpaceHero,
  Journey: (props) => <FlightPlan {...props} />,
  CtaBand: Sunrise,
};
