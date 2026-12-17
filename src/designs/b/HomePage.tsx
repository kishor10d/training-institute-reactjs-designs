import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Clock, MonitorPlay } from 'lucide-react';
import { audiences, colleges, hire, whyUs, type AudienceId } from '@/shared/data/content';
import { getProgram, programs, trackOf, tracks } from '@/shared/data/programs';
import { stats, statsAreReal } from '@/shared/data/site';
import { CountUp } from '@/shared/components/CountUp';
import { icons } from '@/shared/icons';
import { useKit, useTo } from '@/shared/kit';
import { delay, Marquee, Reveal } from '@/shared/motion';
import { Container, FeatureGrid, Section, SectionHead } from '@/shared/sections/basics';
import { Quiz } from '@/shared/sections/programs';
import { AudienceCards, Constellation, Stories } from '@/shared/sections/more';

const statValue = (i: number) => {
  const s = stats[i];
  return typeof s.value === 'number' ? <CountUp value={s.value} suffix={s.suffix} /> : s.placeholder;
};

/** Hero: an orbit system with the stats as satellites. `light` = Design C's light page. */
export function OrbitHero({ light = false }: { light?: boolean }) {
  const { Button } = useKit();
  const to = useTo();
  const [who, setWho] = useState<AudienceId>('student');
  const a = audiences.find((x) => x.id === who)!;
  const [title, accent] = who === 'student' ? ['Launch your career', 'from campus.'] : [a.title, a.accent];
  const sat = light
    ? 'rounded-2xl border border-white bg-white/90 px-4 py-3 text-left shadow-xl shadow-slate-300/60 backdrop-blur'
    : 'rounded-2xl border border-white/15 bg-white/[.06] px-4 py-3 text-left backdrop-blur';
  const satPos = ['left-[3%] top-[26%]', 'right-[2%] top-[56%]', 'left-[10%] bottom-[4%]', 'right-[14%] bottom-[-2%]'];

  return (
    <section className={`relative overflow-hidden ${light ? 'bg-cn-paper' : 'bg-cn-deep text-white'}`}>
      {light ? (
        <>
          <div className="dots-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_40%,#000_30%,transparent_75%)]" aria-hidden />
          <div className="absolute left-1/2 top-[30%] h-[560px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cn-sky/20 blur-[130px]" aria-hidden />
          <div className="absolute -bottom-48 left-1/2 h-[360px] w-[1200px] -translate-x-1/2 rounded-[100%] bg-cn-amber/25 blur-[130px]" aria-hidden />
        </>
      ) : (
        <>
          <div className="fx-stars absolute inset-0" aria-hidden />
          <div className="fx-stars fx-stars-2 absolute inset-0 opacity-60" aria-hidden />
          <div className="absolute left-1/2 top-[38%] h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cn-blue/25 blur-[160px]" aria-hidden />
          <div className="absolute bottom-[-200px] left-1/2 h-[400px] w-[1400px] -translate-x-1/2 rounded-[100%] bg-cn-orange/25 blur-[140px]" aria-hidden />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-10 text-center md:px-8 md:pb-16 md:pt-16">
        {/* orbit system (desktop) */}
        <div className="pointer-events-none absolute left-1/2 top-[50%] hidden h-[620px] w-[1080px] -translate-x-1/2 -translate-y-1/2 lg:block" aria-hidden>
          <svg viewBox="0 0 1080 620" className="h-full w-full" fill="none">
            <defs>
              <linearGradient id={light ? 'oc1' : 'ob1'} x1="0" x2="1">
                <stop stopColor={light ? '#1E6FE0' : '#22B8F0'} stopOpacity=".9" />
                <stop offset=".6" stopColor={light ? '#22B8F0' : '#1E6FE0'} stopOpacity=".35" />
                <stop offset="1" stopColor="#FF7A1A" stopOpacity=".9" />
              </linearGradient>
            </defs>
            <g transform="rotate(-8 540 330)">
              <ellipse className="fx-draw-in" pathLength={1} cx="540" cy="330" rx="520" ry="230" stroke={`url(#${light ? 'oc1' : 'ob1'})`} strokeWidth="2" />
              <ellipse cx="540" cy="330" rx="400" ry="170" stroke={light ? 'rgba(11,42,111,.14)' : 'rgba(255,255,255,.10)'} strokeWidth="1.5" strokeDasharray="4 8" />
              <ellipse cx="540" cy="330" rx="290" ry="120" stroke={light ? 'rgba(30,111,224,.22)' : 'rgba(34,184,240,.25)'} strokeWidth="1.5" />
              {/* a small comet travelling the outer orbit */}
              <circle r="5" fill="#FFB020">
                <animateMotion dur="14s" repeatCount="indefinite" path="M20 330 a520 230 0 1 0 1040 0 a520 230 0 1 0 -1040 0" />
              </circle>
            </g>
            <circle cx="1010" cy="182" r="40" fill="#FF8A1A" opacity=".18" />
            <path className="fx-twinkle-star" d="M1010 150 l9 18.5 20.4 3 -14.8 14.4 3.5 20.3 -18.1-9.6 -18.1 9.6 3.5-20.3 -14.8-14.4 20.4-3z" fill="#FF8A1A" />
          </svg>
          {stats.map((s, i) => (
            <div key={s.label} className={`fx-fade-up absolute ${satPos[i]} ${sat}`} style={delay(900 + i * 180)}>
              <b className={`block font-sora text-xl font-bold ${light ? (i === 3 ? 'text-cn-orange' : 'text-cn-navy') : 'text-white'}`}>{statValue(i)}</b>
              <span className={`text-xs ${light ? 'text-slate-500' : 'text-slate-400'}`}>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <span
            className={`fx-fade-up inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[.2em] backdrop-blur ${
              light ? 'border-cn-navy/10 bg-white/70 text-cn-orange' : 'border-white/15 bg-white/5 text-cn-amber'
            }`}
          >
            ★ {a.kicker}
          </span>
          <div key={who} aria-live="polite">
            <h1 className={`fx-fade-up mt-7 font-sora text-[34px] font-extrabold leading-[1.04] tracking-tight min-[360px]:text-[40px] sm:text-6xl md:text-[80px] ${light ? 'text-cn-ink' : 'text-white'}`}>
              {title}
              <br />
              <span className={light ? 'fx-metal' : 'text-grad-sky'}>{accent}</span>
            </h1>
            <p className={`fx-fade-up mx-auto mt-6 max-w-2xl text-lg ${light ? 'text-slate-600' : 'text-slate-300'}`} style={delay(150)}>
              {a.intro}
            </p>
          </div>
          <div className="fx-fade-up mt-9" style={delay(250)}>
            <div
              role="tablist"
              aria-label="I am a"
              className={`inline-flex rounded-2xl border p-1.5 text-sm font-semibold backdrop-blur ${light ? 'border-slate-200 bg-white/80 shadow-sm' : 'border-white/10 bg-white/5'}`}
            >
              {audiences.map((x) => (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={x.id === who}
                  onClick={() => setWho(x.id)}
                  className={`rounded-xl px-3 py-2.5 transition min-[360px]:px-4 sm:px-5 ${
                    x.id === who ? (light ? 'bg-cn-navy text-white' : 'bg-white text-cn-deep') : light ? 'text-cn-ink/70 hover:text-cn-ink' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </div>
          <div className="fx-fade-up mt-7 flex flex-wrap justify-center gap-3" style={delay(350)}>
            <Button href={to(a.primary.to)}>
              {a.primary.label} <ArrowUpRight size={16} />
            </Button>
            <Button href={to(a.secondary.to)} variant="secondary">
              {a.secondary.label}
            </Button>
          </div>

          {/* stats as a grid below lg (the orbit is desktop-only) */}
          <dl className="mt-12 grid grid-cols-2 gap-3 lg:hidden">
            {stats.map((s, i) => (
              <div key={s.label} className={sat}>
                <dd className={`font-sora text-xl font-bold ${light ? 'text-cn-navy' : 'text-white'}`}>{statValue(i)}</dd>
                <dt className={`text-xs ${light ? 'text-slate-500' : 'text-slate-400'}`}>{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className={`mt-6 text-xs lg:mt-32 ${light ? 'text-slate-400' : 'text-white/40'}`}>{statsAreReal ? '' : 'Figures on the orbit to be supplied by CampusNexus'}</p>
        </div>
      </div>
    </section>
  );
}

/** Outline-text ticker of program names. */
export function ProgramTicker({ light = false }: { light?: boolean }) {
  const names = ['Full Stack', 'Data & AI', 'Cloud & DevOps', 'UI / UX', 'Digital Marketing', 'Java', 'Data Analytics', 'Software Testing'];
  return (
    <div className={`relative border-y py-5 ${light ? 'border-cn-navy/10 bg-cn-navy' : 'border-white/10 bg-white/[.03]'}`}>
      <Marquee duration={36} gap="gap-10">
        {names.map((n, i) => (
          <span key={n} className="flex items-center gap-10 whitespace-nowrap font-sora text-2xl font-bold uppercase tracking-tight">
            <span className={i % 2 ? 'text-white' : 'outline-text'}>{n}</span>
            <span className="text-cn-amber">★</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/** Bento grid: featured program with a code snippet + three tiles + "all programs". */
export function ProgramsBento() {
  const to = useTo();
  const featured = getProgram('full-stack-mern')!;
  const tiles = ['data-science-ai', 'cloud-devops', 'ui-ux-design'].map((s) => getProgram(s)!);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-4 md:grid-rows-2">
      <Reveal className="md:col-span-2 md:row-span-2">
        <Link to={to(`/programs/${featured.slug}`)} className="fx-lift group relative block h-full overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-cn-blue/40 via-cn-navy to-cn-deep p-7 md:p-8">
          <span className="rounded-full bg-cn-orange px-3 py-1 text-xs font-bold text-white">★ Popular</span>
          <h3 className="mt-6 font-sora text-3xl font-bold text-white">{featured.name}</h3>
          <p className="mt-3 max-w-sm text-slate-300">{featured.short}</p>
          <pre className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-[11.5px] leading-6 sm:p-5 sm:text-[13px] text-slate-300">
            <span className="text-cn-sky">const</span> career = <span className="text-cn-amber">await</span> campus{'\n'}
            {'  '}.learn(<span className="text-emerald-300">'MERN'</span>){'\n'}
            {'  '}.build(<span className="text-emerald-300">'projects'</span>){'\n'}
            {'  '}.launch(); <span className="text-slate-500">// 🚀 placed</span>
          </pre>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
            <span className="flex items-center gap-1.5">
              <Clock size={15} /> {featured.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <MonitorPlay size={15} /> {featured.mode}
            </span>
          </div>
          <span className="mt-6 inline-flex items-center gap-1 font-semibold text-cn-sky">
            View program <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </span>
        </Link>
      </Reveal>
      {tiles.map((p, i) => {
        const Icon = icons[trackOf(p).icon];
        return (
          <Reveal key={p.slug} delay={(i + 1) * 90}>
            <Link to={to(`/programs/${p.slug}`)} className="fx-lift group block h-full rounded-[24px] border border-white/10 bg-white/[.04] p-6 transition hover:border-cn-sky/50">
              <Icon size={24} className="text-cn-sky" />
              <h3 className="mt-4 font-sora text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{p.tools.slice(0, 3).join(' · ')}</p>
            </Link>
          </Reveal>
        );
      })}
      <Reveal delay={360}>
        <Link to={to('/programs')} className="fx-lift group block h-full rounded-[24px] border border-cn-amber/40 bg-cn-amber/10 p-6">
          <span className="font-sora text-3xl font-bold text-cn-amber">{programs.length}</span>
          <h3 className="mt-2 font-sora text-lg font-semibold text-white">All programs</h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-cn-amber">
            {tracks.length} tracks · explore <ArrowUpRight size={14} />
          </p>
        </Link>
      </Reveal>
    </div>
  );
}

export function HomePage() {
  const { t, Journey, CtaBand, Button } = useKit();
  const to = useTo();
  return (
    <>
      <OrbitHero />
      <ProgramTicker />

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <SectionHead eyebrow="Three orbits, one nexus" title="Where students, colleges & companies" accent="meet." />
            <Reveal>
              <p className={`${t.lead} !text-slate-400 lg:max-w-xl`}>CampusNexus sits at the centre — training students, empowering colleges and delivering job-ready talent to industry.</p>
            </Reveal>
          </div>
          <div className="mt-12">
            <AudienceCards />
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead eyebrow="Programs" title="Choose your" accent="launch vehicle." />
            <span className={`${t.tag} self-start md:self-auto`}>Sample programs</span>
          </div>
          <div className="mt-12">
            <ProgramsBento />
          </div>
        </Container>
      </Section>

      <Journey />

      {/* the one light section: a deliberate contrast break */}
      <section className="bg-white py-16 text-slate-600 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:px-8 lg:grid-cols-3">
          {[
            { k: 'For colleges', kc: 'text-cn-blue', h: 'Make your campus industry-ready.', items: colleges.offerings.slice(0, 3), cta: 'Partner with us', href: '/colleges', btn: 'bg-cn-navy' },
            { k: 'For companies', kc: 'text-cn-orange', h: "Hire talent that's ready on day one.", items: hire.benefits.slice(0, 3), cta: 'Hire from us', href: '/hire', btn: 'bg-gradient-to-r from-cn-orange to-cn-amber' },
          ].map((c, i) => (
            <Reveal key={c.k} delay={i * 100} className="flex flex-col rounded-[28px] bg-cn-paper p-8">
              <div className={`text-xs font-bold uppercase tracking-[.24em] ${c.kc}`}>{c.k}</div>
              <h3 className="mt-3 font-sora text-2xl font-bold text-cn-ink">{c.h}</h3>
              <ul className="mt-5 space-y-2 text-[15px]">
                {c.items.map((it) => (
                  <li key={it.title} className="flex gap-2">
                    <span className="text-cn-amber">✦</span> {it.title}
                  </li>
                ))}
              </ul>
              <Link to={to(c.href)} className={`mt-auto inline-flex self-start rounded-full px-5 py-3 text-sm font-semibold text-white ${c.btn} [margin-top:1.75rem]`}>
                {c.cta}
              </Link>
            </Reveal>
          ))}
          <Reveal delay={200} className="relative overflow-hidden rounded-[28px] bg-cn-deep p-7 text-white md:p-8">
            <div className="fx-stars absolute inset-0 opacity-70" aria-hidden />
            <div className="relative" id="quiz">
              <div className="text-xs font-bold uppercase tracking-[.24em] text-cn-amber">Mission control · quiz</div>
              <h3 className="mt-3 font-sora text-2xl font-bold">Which track fits you?</h3>
              <div className="mt-5">
                <Quiz onDark />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Section className="!pb-10">
        <div className="fx-stars absolute inset-0 opacity-60" aria-hidden />
        <Container className="relative">
          <SectionHead center eyebrow="Why CampusNexus" title="Everything you need for" accent="orbit." />
          <div className="mt-12">
            <FeatureGrid items={whyUs} />
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="relative">
          <SectionHead center eyebrow="Hiring partners" title="Our graduates" accent="land here." />
          <div className="mx-auto mt-10 max-w-5xl">
            <Constellation />
            <p className="mt-4 text-center text-xs text-white/40">Real partner logos once permission is confirmed</p>
          </div>
          <div className="mt-20">
            <SectionHead eyebrow="Placement stories" title="Campus today." accent="Corporate tomorrow." />
            <div className="mt-10">
              <Stories />
            </div>
            <div className="mt-10">
              <Button href={to('/placements')} variant="secondary">
                Placement support <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
