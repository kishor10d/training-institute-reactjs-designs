import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { audiences, colleges, credibility, faqs, hero, whyUs, type AudienceId } from '@/shared/data/content';
import { pillars } from '@/shared/data/programs';
import { icons } from '@/shared/icons';
import { useKit, useTo } from '@/shared/kit';
import { delay, Reveal } from '@/shared/motion';
import { Container, FeatureGrid, Section, SectionHead } from '@/shared/sections/basics';
import { CourseCatalogue } from '@/shared/sections/programs';
import { FaqList } from '@/shared/sections/more';
import { CredibilityThemes, EnquiryOptions, PartnerList, PillarCards, ProjectGrid, TestimonialList, TrainerGrid } from '@/shared/sections/proof';

/**
 * Brief §3.1 hero: fixed headline, Student / College / Company pathways that swap the
 * body copy and the two CTAs. The orbit carries the three pillars (no figures, §4).
 */
export function OrbitHero() {
  const { Button } = useKit();
  const to = useTo();
  const [who, setWho] = useState<AudienceId>('student');
  const a = audiences.find((x) => x.id === who)!;
  const sat = 'rounded-2xl border border-white/15 bg-white/[.06] px-4 py-3 text-left backdrop-blur';
  const satPos = ['left-0 top-[52%]', 'right-0 top-[40%]', 'right-[8%] bottom-[-4%]'];

  return (
    <section className="relative overflow-hidden bg-cn-deep text-white">
      <div className="fx-stars absolute inset-0" aria-hidden />
      <div className="fx-stars fx-stars-2 absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute left-1/2 top-[38%] h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cn-blue/25 blur-[160px]" aria-hidden />
      <div className="absolute bottom-[-200px] left-1/2 h-[400px] w-[1400px] -translate-x-1/2 rounded-[100%] bg-cn-orange/25 blur-[140px]" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-10 text-center md:px-8 md:pb-16 md:pt-16">
        {/* orbit system (desktop) */}
        <div className="pointer-events-none absolute left-1/2 top-[50%] hidden h-[620px] w-[1080px] -translate-x-1/2 -translate-y-1/2 xl:block" aria-hidden>
          <svg viewBox="0 0 1080 620" className="h-full w-full" fill="none">
            <defs>
              <linearGradient id="orbit-grad" x1="0" x2="1">
                <stop stopColor="#22B8F0" stopOpacity=".9" />
                <stop offset=".6" stopColor="#1E6FE0" stopOpacity=".35" />
                <stop offset="1" stopColor="#FF7A1A" stopOpacity=".9" />
              </linearGradient>
            </defs>
            <g transform="rotate(-8 540 330)">
              <ellipse className="fx-draw-in" pathLength={1} cx="540" cy="330" rx="520" ry="230" stroke="url(#orbit-grad)" strokeWidth="2" />
              <ellipse cx="540" cy="330" rx="400" ry="170" stroke="rgba(255,255,255,.10)" strokeWidth="1.5" strokeDasharray="4 8" />
              <ellipse cx="540" cy="330" rx="290" ry="120" stroke="rgba(34,184,240,.25)" strokeWidth="1.5" />
            </g>
            <circle cx="120" cy="560" r="40" fill="#FF8A1A" opacity=".18" />
            <path d="M120 528 l9 18.5 20.4 3 -14.8 14.4 3.5 20.3 -18.1-9.6 -18.1 9.6 3.5-20.3 -14.8-14.4 20.4-3z" fill="#FF8A1A" />
          </svg>
          {pillars.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <div key={p.id} className={`fx-fade-up absolute ${satPos[i]} ${sat} flex w-[200px] items-center gap-3`} style={delay(900 + i * 180)}>
                <Icon size={20} className={i === 1 ? 'shrink-0 text-cn-amber' : 'shrink-0 text-cn-sky'} />
                <span>
                  <b className="block font-sora text-sm font-semibold text-white">{p.label}</b>
                  <span className="text-xs text-slate-400">{p.short}</span>
                </span>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 mx-auto max-w-5xl">
          <span className="fx-fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[.2em] text-cn-amber backdrop-blur">
            ★ {a.kicker}
          </span>
          <h1 className="fx-fade-up mt-7 font-sora text-[34px] font-extrabold leading-[1.06] tracking-tight min-[360px]:text-[40px] sm:text-6xl lg:text-[68px]">
            {hero.title}
            <span className="mt-3 block text-[22px] font-bold leading-tight min-[360px]:text-[26px] sm:text-4xl md:text-[44px]">
              <span className="text-grad-sky">{hero.accent}</span>
            </span>
          </h1>
          <div key={who} aria-live="polite">
            <p className="fx-fade-up mx-auto mt-6 max-w-2xl text-lg text-slate-300" style={delay(150)}>
              {a.intro}
            </p>
          </div>
          <div className="fx-fade-up mt-8" style={delay(250)}>
            <div role="tablist" aria-label="I am a" className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-1.5 text-sm font-semibold backdrop-blur">
              {audiences.map((x) => (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={x.id === who}
                  onClick={() => setWho(x.id)}
                  className={`rounded-xl px-3 py-2.5 transition min-[360px]:px-4 sm:px-5 ${x.id === who ? 'bg-white text-cn-deep' : 'text-white/70 hover:text-white'}`}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </div>
          <div key={`cta-${who}`} className="fx-fade-up mt-7 flex flex-wrap justify-center gap-3" style={delay(350)}>
            <Button href={to(a.primary.to)}>
              {a.primary.label} <ArrowUpRight size={16} />
            </Button>
            <Button href={to(a.secondary.to)} variant="secondary">
              {a.secondary.label}
            </Button>
          </div>

          {/* the pillars as a list below lg (the orbit is desktop-only) */}
          <ul className="mt-12 grid gap-3 sm:grid-cols-3 xl:hidden">
            {pillars.map((p) => {
              const Icon = icons[p.icon];
              return (
                <li key={p.id} className={`${sat} flex items-center gap-3`}>
                  <Icon size={20} className="shrink-0 text-cn-sky" />
                  <span className="font-sora text-sm font-semibold text-white">{p.label}</span>
                </li>
              );
            })}
          </ul>
          <div className="hidden h-24 xl:block" />
        </div>
      </div>
    </section>
  );
}

/** Brief §8 homepage banner line, as a calm static strip. */
function BannerStrip() {
  return (
    <div className="border-y border-white/10 bg-white/[.03] px-5 py-6 text-center">
      <p className="font-sora text-lg font-bold tracking-tight text-white md:text-2xl">
        <span className="text-cn-amber">★</span> {hero.banner} <span className="text-cn-amber">★</span>
      </p>
    </div>
  );
}

export function HomePage() {
  const { t, Journey, CtaBand, Button } = useKit();
  const to = useTo();
  return (
    <>
      {/* 1. Hero */}
      <OrbitHero />
      <BannerStrip />

      {/* 2. Credibility statement */}
      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <SectionHead eyebrow="Who we are" title={credibility.title} accent={credibility.accent} />
            <Reveal>
              <p className={`${t.lead} lg:max-w-xl`}>{credibility.text}</p>
            </Reveal>
          </div>
          <div className="mt-12">
            <CredibilityThemes />
          </div>
        </Container>
      </Section>

      {/* 3. Why choose CampusNexus */}
      <Section tone="alt">
        <Container>
          <SectionHead center eyebrow="Why choose CampusNexus" title="More Than Training." accent="A Complete Career Development Approach." />
          <div className="mt-12">
            <FeatureGrid items={whyUs} />
          </div>
        </Container>
      </Section>

      {/* 4. Three pillars */}
      <Section>
        <Container>
          <SectionHead eyebrow="Our three pillars" title="Three Pillars." accent="One Career-Focused Mission." intro="We Don't Just Teach Skills. We Build Careers." />
          <div className="mt-12">
            <PillarCards />
          </div>
        </Container>
      </Section>

      {/* 5. Programs and courses */}
      <Section tone="alt" className="!pt-0 md:!pt-0">
        <Container className="pt-16 md:pt-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead eyebrow="Programs and courses" title="Learning Beyond Classrooms." accent="Skills Beyond Degrees." />
            <Link to={to('/programs')} className={`shrink-0 font-semibold ${t.link}`}>
              All programs →
            </Link>
          </div>
          <div className="mt-12">
            <CourseCatalogue />
          </div>
        </Container>
      </Section>

      {/* 6. For educational institutions — the one light section, a deliberate contrast break */}
      <section className="bg-white py-16 text-slate-600 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="text-xs font-bold uppercase tracking-[.24em] text-cn-blue">For educational institutions</div>
            <h2 className="mt-3 font-sora text-3xl font-bold tracking-tight text-cn-ink md:text-5xl md:leading-[1.08]">
              {colleges.title} <span className="bg-gradient-to-r from-cn-blue via-cn-sky to-cn-orange bg-clip-text text-transparent">{colleges.accent}</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed">{colleges.intro}</p>
            <p className="mt-4 font-sora font-semibold text-cn-navy">{colleges.message}</p>
            <Link
              to={to('/for-colleges#enquiry')}
              className="fx-btn-shine mt-8 inline-flex items-center gap-2 rounded-full bg-cn-navy px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5"
            >
              Discuss Institutional Partnership <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal delay={120} className="rounded-[28px] bg-cn-paper p-6 md:p-8">
            <div className="text-sm font-semibold text-cn-ink">Institutional solutions</div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {colleges.offerings.map((o) => {
                const Icon = icons[o.icon];
                return (
                  <li key={o.title} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cn-sky/10 text-cn-blue">
                      <Icon size={17} />
                    </span>
                    <span className="text-[15px] font-medium leading-snug text-cn-ink">{o.title}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 7. Training delivery process */}
      <Journey />

      {/* 8. Trainers */}
      <Section>
        <Container>
          <SectionHead eyebrow="Meet our trainers" title="Learn from Professionals Who Understand" accent="Industry Expectations." />
          <div className="mt-12">
            <TrainerGrid />
          </div>
        </Container>
      </Section>

      {/* 9. Projects and practical learning */}
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="Projects and practical learning" title="Turn Learning into" accent="Practical Experience." />
          <div className="mt-12">
            <ProjectGrid />
          </div>
        </Container>
      </Section>

      {/* 10. Partners and collaborations */}
      <Section>
        <Container>
          <SectionHead eyebrow="Partners and collaborations" title="Building Stronger Connections with" accent="Institutions and Industry." />
          <div className="mt-12">
            <PartnerList />
          </div>
        </Container>
      </Section>

      {/* 11. Testimonials and success stories */}
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="Testimonials and success stories" title="Real Experiences." accent="Meaningful Progress." />
          <div className="mt-12">
            <TestimonialList />
          </div>
        </Container>
      </Section>

      {/* 12. FAQs */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHead eyebrow="FAQs" title="Questions," accent="answered." intro="Clear answers about our programs, assessments, internships and placement support." />
            <div className="mt-7">
              <Button href={to('/faq')} variant="secondary">
                All FAQs <ArrowRight size={15} />
              </Button>
            </div>
            <ul className={`mt-8 space-y-2 text-sm ${t.muted}`}>
              <li className="flex gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-cn-amber" /> Training and placement assistance do not guarantee a job.
              </li>
            </ul>
          </div>
          <FaqList items={[faqs[0].items[0], faqs[0].items[5], faqs[1].items[0], ...faqs[2].items.slice(1), faqs[3].items[0]]} />
        </Container>
      </Section>

      {/* 13. Final enquiry */}
      <CtaBand text="Choose how you would like to work with us.">
        <EnquiryOptions />
      </CtaBand>
    </>
  );
}
