import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Building2, Check, Landmark } from 'lucide-react';
import { audiences, faqs, whyUs, type AudienceId } from '@/shared/data/content';
import { stats, statsAreReal } from '@/shared/data/site';
import { CountUp } from '@/shared/components/CountUp';
import { icons } from '@/shared/icons';
import { useKit, useTo } from '@/shared/kit';
import { delay, Reveal } from '@/shared/motion';
import { Container, FeatureGrid, Section, SectionHead } from '@/shared/sections/basics';
import { ProgramFinder, Quiz } from '@/shared/sections/programs';
import { AudienceCards, Constellation, FaqList, Stories } from '@/shared/sections/more';

/** Student / College / Company switcher. */
export function AudienceTabs({ active, onChange, dark = false }: { active: AudienceId; onChange: (a: AudienceId) => void; dark?: boolean }) {
  return (
    <div
      role="tablist"
      aria-label="I am a"
      className={`inline-flex whitespace-nowrap rounded-full p-1 text-xs font-semibold sm:text-sm ${dark ? 'border border-white/15 bg-white/5 backdrop-blur' : 'border border-slate-200 bg-white shadow-sm'}`}
    >
      {audiences.map((a) => {
        const Icon = icons[a.icon];
        const on = a.id === active;
        return (
          <button
            key={a.id}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(a.id)}
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-2 transition min-[360px]:px-3 sm:px-4 ${
              on ? (dark ? 'bg-white text-cn-deep' : 'bg-cn-navy text-white shadow') : dark ? 'text-white/70 hover:text-white' : 'text-cn-ink/70 hover:text-cn-ink'
            }`}
          >
            <Icon size={15} className="hidden min-[360px]:block" /> {a.label}
          </button>
        );
      })}
    </div>
  );
}

/** The logo's swoosh as a path from Campus to Corporate, drawn on load. */
function JourneyVisual() {
  const points = [
    { x: 120, y: 404, label: 'Enroll', lx: 70, ly: 382, c: '#1E6FE0' },
    { x: 222, y: 292, label: 'Learn live', lx: 140, ly: 276, c: '#1E6FE0' },
    { x: 350, y: 244, label: 'Build projects', lx: 360, ly: 282, c: '#22B8F0' },
    { x: 458, y: 140, label: 'Get certified', lx: 440, ly: 128, c: '#FF9A1A', end: true },
  ];
  return (
    <div className="relative mx-auto h-[400px] w-full max-w-[600px] md:h-[470px]" aria-hidden>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 480" fill="none">
        <defs>
          <linearGradient id="hp" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#1E6FE0" />
            <stop offset=".55" stopColor="#22B8F0" />
            <stop offset="1" stopColor="#FF7A1A" />
          </linearGradient>
        </defs>
        <path d="M40 430 C 140 420, 170 300, 270 270 S 430 210, 470 110 S 545 40, 560 40" stroke="#E3ECF7" strokeWidth="22" strokeLinecap="round" />
        <path className="fx-draw-in" pathLength={1} d="M40 430 C 140 420, 170 300, 270 270 S 430 210, 470 110 S 545 40, 560 40" stroke="url(#hp)" strokeWidth="8" strokeLinecap="round" />
        <path d="M300 72 C 380 72, 470 60, 540 48" stroke="#FFB020" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" />
        <g fontFamily="Poppins" fontWeight="600" fill="#0B1B3A" className="text-[20px] sm:text-[13px]">
          {points.map((p, i) => (
            <g key={p.label} className="fx-fade-up" style={delay(700 + i * 260)}>
              <circle cx={p.x} cy={p.y} r="11" fill={p.c} stroke="#fff" strokeWidth="4" />
              <text x={p.lx} y={p.ly} textAnchor={'end' in p ? 'end' : 'start'}>
                {p.label}
              </text>
            </g>
          ))}
        </g>
        <path className="fx-twinkle-star" d="M560 14 l8.2 16.6 18.3 2.7 -13.2 12.9 3.1 18.2 -16.4-8.6 -16.4 8.6 3.1-18.2 -13.2-12.9 18.3-2.7z" fill="#FF8A1A" />
      </svg>
      <div className="fx-fade-up absolute bottom-0 left-0 w-48 rounded-2xl border border-white bg-white/90 p-4 shadow-xl shadow-slate-300/60 backdrop-blur" style={delay(500)}>
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-cn-sky/15 text-cn-blue">
            <Landmark size={20} />
          </span>
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-400">Start</div>
            <div className="font-poppins font-semibold text-cn-ink">Campus</div>
          </div>
        </div>
      </div>
      <div className="fx-fade-up absolute left-[22%] top-4 w-56 rounded-2xl border border-white bg-white/90 p-4 shadow-xl shadow-slate-300/60 backdrop-blur" style={delay(1700)}>
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-cn-orange/15 text-cn-orange">
            <Building2 size={20} />
          </span>
          <div>
            <div className="text-xs uppercase tracking-wider text-slate-400">Destination ★</div>
            <div className="font-poppins font-semibold text-cn-ink">Corporate — get placed</div>
          </div>
        </div>
      </div>
      <div className="fx-fade-up absolute bottom-0 right-0 hidden w-64 rounded-2xl bg-cn-navy p-5 text-white shadow-2xl shadow-cn-navy/40 sm:block" style={delay(1300)}>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-white/60">
          <span>Placement story</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5">sample</span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-cn-sky to-cn-blue font-poppins font-bold">PS</span>
          <div className="text-sm">
            <div className="font-semibold">Final-year B.E.</div>
            <div className="text-cn-amber">→ Associate Engineer</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroA() {
  const { Button } = useKit();
  const to = useTo();
  const [who, setWho] = useState<AudienceId>('student');
  const a = audiences.find((x) => x.id === who)!;
  return (
    <section className="relative overflow-hidden bg-cn-paper">
      <div className="dots-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_40%_30%,#000_30%,transparent_75%)]" aria-hidden />
      <div className="fx-blob -left-40 -top-40 h-[520px] w-[520px] bg-cn-sky/25" aria-hidden />
      <div className="fx-blob -right-20 top-40 h-[420px] w-[420px] bg-cn-amber/25" style={{ animationDuration: '15s' }} aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <div className="fx-fade-up">
            <AudienceTabs active={who} onChange={setWho} />
          </div>
          {/* key = audience, so the copy re-animates on switch */}
          <div key={who} aria-live="polite">
            <h1 className="fx-fade-up mt-7 font-poppins text-[34px] font-bold leading-[1.08] tracking-tight text-cn-ink min-[360px]:text-[40px] sm:text-5xl md:text-[66px]">
              {a.title}
              <br />
              <span className="relative inline-block sm:whitespace-nowrap">
                <span className="fx-metal">{a.accent}</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 20" fill="none" preserveAspectRatio="none" aria-hidden>
                  <path className="fx-draw-in" pathLength={1} d="M3 15 C 80 3, 200 3, 297 10" stroke="#FF9A1A" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            {who === 'student' && (
              <p className="fx-fade-up mt-5 font-poppins text-2xl font-semibold text-cn-blue md:text-3xl" style={delay(120)}>
                We build the bridge.
              </p>
            )}
            <p className="fx-fade-up mt-5 max-w-xl text-lg leading-relaxed text-slate-600" style={delay(200)}>
              {a.intro}
            </p>
            <div className="fx-fade-up mt-8 flex flex-wrap gap-3" style={delay(300)}>
              <Button href={to(a.primary.to)}>
                {a.primary.label} <ArrowRight size={16} />
              </Button>
              <Button href={to(a.secondary.to)} variant="secondary">
                {a.secondary.label}
              </Button>
            </div>
            <ul className="fx-fade-up mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-cn-ink/80" style={delay(400)}>
              {a.points.map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-cn-orange/15 text-cn-orange">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <JourneyVisual />
      </div>
    </section>
  );
}

/** Headline numbers on orbit rings. */
export function OrbitStats() {
  return (
    <section className="relative z-10 bg-cn-paper">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal variant="scale">
          <dl className="grid grid-cols-2 gap-y-6 rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/70 md:grid-cols-4 md:p-10">
            {stats.map((s, i) => (
              <div key={s.label} className="relative grid place-items-center py-6 text-center">
                <svg className="fx-orbit absolute h-36 w-36 md:h-44 md:w-44" viewBox="0 0 100 100" aria-hidden style={{ animationDuration: `${50 + i * 10}s` }}>
                  <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(34,184,240,.45)" strokeWidth=".8" strokeDasharray="2 3" />
                  <circle cx="84" cy="16" r="3.4" fill={i === 3 ? '#FF7A1A' : '#FFB020'} />
                </svg>
                <dd className={`relative font-poppins text-2xl font-bold md:text-4xl ${i === 3 ? 'text-cn-orange' : 'text-cn-navy'}`}>
                  {typeof s.value === 'number' ? <CountUp value={s.value} suffix={s.suffix} /> : s.placeholder}
                </dd>
                <dt className="relative mt-1 text-sm text-slate-500">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
        {!statsAreReal && <p className="mt-3 text-center text-xs text-slate-400">Figures to be supplied by CampusNexus</p>}
      </div>
    </section>
  );
}

export function HomePage() {
  const { t, Journey, CtaBand } = useKit();
  const to = useTo();
  return (
    <>
      <HeroA />
      <OrbitStats />

      <Section>
        <Container>
          <SectionHead center eyebrow="One bridge · three journeys" title="Built for everyone" accent="on the path" />
          <div className="mt-12">
            <AudienceCards />
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead eyebrow="Program finder" title="Pick your track." accent="We'll take it from there." />
            <Link to={to('/programs')} className={`shrink-0 font-semibold ${t.link}`}>
              View all programs →
            </Link>
          </div>
          <div className="mt-10">
            <ProgramFinder limit={6} />
          </div>
        </Container>
      </Section>

      <Journey />

      <Section>
        <Container>
          <SectionHead center eyebrow="Why CampusNexus" title="Everything between you and" accent="your first offer" />
          <div className="mt-12">
            <FeatureGrid items={whyUs} />
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className={t.card}>
            <div className={t.eyebrow}>Hiring partners</div>
            <h2 className={`mt-3 ${t.h3} !text-3xl !font-bold`}>A constellation of companies</h2>
            <div className="mt-6">
              <Constellation />
            </div>
            <p className={`mt-2 text-xs ${t.muted}`}>Real partner logos once permission is confirmed.</p>
          </Reveal>
          <div id="quiz" className="scroll-mt-28">
          <Reveal delay={120} className="relative h-full overflow-hidden rounded-[28px] bg-gradient-to-br from-cn-navy to-cn-blue p-7 text-white md:p-9">
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full border-[24px] border-white/10" aria-hidden />
            <div className="text-xs font-bold uppercase tracking-[.22em] text-cn-amber">60-second quiz</div>
            <h2 className="mt-3 font-poppins text-3xl font-bold">Not sure which track fits you?</h2>
            <div className="relative mt-6 rounded-2xl bg-white/10 p-5 backdrop-blur">
              <Quiz onDark />
            </div>
          </Reveal>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHead eyebrow="Placement stories" title="Campus today." accent="Corporate tomorrow." />
          <div className="mt-12">
            <Stories />
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHead eyebrow="FAQ" title="Questions," accent="answered." intro="Still unsure? Talk to a counsellor — it's free." />
            <Link to={to('/faq')} className={`mt-6 inline-flex font-semibold ${t.link}`}>
              All FAQs →
            </Link>
          </div>
          <FaqList items={faqs.flatMap((g) => g.items).slice(0, 5)} />
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
