import { Link } from 'react-router';
import { faqs, whyUs } from '@/shared/data/content';
import { useKit, useTo } from '@/shared/kit';
import { Reveal } from '@/shared/motion';
import { Container, FeatureGrid, Section, SectionHead } from '@/shared/sections/basics';
import { ProgramFinder, Quiz } from '@/shared/sections/programs';
import { AudienceCards, Constellation, FaqList, Stories } from '@/shared/sections/more';
import { OrbitHero, ProgramTicker } from '../b/HomePage';

/** Design C home: B's orbit hero and flight plan on A's light page. */
export function HomePage() {
  const { t, Journey, CtaBand } = useKit();
  const to = useTo();
  return (
    <>
      <OrbitHero light />
      <ProgramTicker light />

      <Section>
        <Container>
          <SectionHead center eyebrow="Three orbits · one nexus" title="Where students, colleges & companies" accent="meet." />
          <div className="mt-12">
            <AudienceCards />
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead eyebrow="Program finder" title="Choose your" accent="launch vehicle." />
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
            <h2 className={`mt-3 ${t.h3} !text-3xl !font-bold`}>Our graduates land here.</h2>
            <div className="mt-6">
              <Constellation />
            </div>
            <p className={`mt-2 text-xs ${t.muted}`}>Real partner logos once permission is confirmed.</p>
          </Reveal>
          <div id="quiz" className="scroll-mt-28">
            <Reveal delay={120} className="relative h-full overflow-hidden rounded-[28px] bg-cn-deep p-7 text-white md:p-9">
              <div className="fx-stars absolute inset-0 opacity-70" aria-hidden />
              <div className="relative">
                <div className="text-xs font-bold uppercase tracking-[.22em] text-cn-amber">Mission control · quiz</div>
                <h2 className="mt-3 font-poppins text-3xl font-bold">Which track fits you?</h2>
                <div className="mt-6">
                  <Quiz onDark />
                </div>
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

      <CtaBand title="Ready for lift-off?" />
    </>
  );
}
