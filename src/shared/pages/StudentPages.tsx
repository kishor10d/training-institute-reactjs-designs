import { Link } from 'react-router';
import { ArrowRight, BriefcaseBusiness, Check, Clock, GraduationCap, MonitorPlay } from 'lucide-react';
import { internships, placements } from '@/shared/data/content';
import { forms } from '@/shared/data/forms';
import { programs, trackOf, type Program } from '@/shared/data/programs';
import { useKit, useTo } from '@/shared/kit';
import { Reveal } from '@/shared/motion';
import { Container, FeatureGrid, Section, SectionHead, Steps, SampleTag } from '@/shared/sections/basics';
import { ProgramCard, ProgramFinder, Quiz } from '@/shared/sections/programs';
import { Constellation, StatsRow, Stories } from '@/shared/sections/more';
import { FormSection } from './partials';

export function ProgramsPage() {
  const { PageHero, Button, t, Journey, CtaBand } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Programs' }]}
        eyebrow="Programs"
        title="Pick your track."
        accent="We'll take it from there."
        intro="Industry-designed programs with live projects, certificates and placement support — in the classroom or live online."
        actions={
          <>
            <Button href={to('/contact#enquiry')}>Book free counselling</Button>
            <Button href="#quiz" variant="secondary">
              Take the 60-sec quiz
            </Button>
          </>
        }
      />
      <Section>
        <Container>
          <ProgramFinder syncUrl />
        </Container>
      </Section>
      <Section tone="alt" id="quiz">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHead eyebrow="Not sure yet?" title="Which track fits" accent="you?" intro="Answer three quick questions and we'll suggest a track and the programs that match." />
          <Reveal className={t.card}>
            <Quiz />
          </Reveal>
        </Container>
      </Section>
      <Journey />
      <CtaBand />
    </>
  );
}

export function ProgramPage({ program: p }: { program: Program }) {
  const { PageHero, Button, t, Journey } = useKit();
  const to = useTo();
  const track = trackOf(p);
  const related = programs.filter((x) => x.slug !== p.slug && x.track === p.track).concat(programs.filter((x) => x.track !== p.track)).slice(0, 3);
  const facts = [
    { icon: Clock, label: 'Duration', value: p.duration },
    { icon: MonitorPlay, label: 'Mode', value: p.mode },
    { icon: GraduationCap, label: 'Level', value: p.level },
    { icon: BriefcaseBusiness, label: 'Support', value: 'Placement assistance' },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Programs', to: '/programs' }, { label: p.name }]}
        eyebrow={`${track.label} program`}
        title={p.name}
        intro={p.summary}
        actions={
          <>
            <Button href="#enquiry">Enquire about this program</Button>
            <Button href="#syllabus" variant="secondary">
              View syllabus
            </Button>
          </>
        }
      />
      <Section className="!pt-10">
        <Container>
          <div className="flex justify-end">
            <SampleTag>Sample program details</SampleTag>
          </div>
          <dl className="mt-4 grid gap-4 min-[440px]:grid-cols-2 lg:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }, i) => (
              <Reveal key={label} delay={i * 80} className={`flex items-center gap-3 ${t.card} !p-5`}>
                <span className={`grid h-11 w-11 shrink-0 place-items-center ${t.iconBadge}`}>
                  <Icon size={20} />
                </span>
                <span className="min-w-0">
                  <dt className={`text-xs uppercase tracking-wider ${t.muted}`}>{label}</dt>
                  <dd className={`font-semibold ${t.strong}`}>{value}</dd>
                </span>
              </Reveal>
            ))}
          </dl>
        </Container>
      </Section>

      <Section tone="alt" id="syllabus">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHead eyebrow="What you'll learn" title="Syllabus" accent="highlights" />
            <ol className="mt-8 space-y-4">
              {p.modules.map((m, i) => (
                <Reveal as="li" key={m.title} delay={i * 80} className={t.card}>
                  <div className="flex items-start gap-4">
                    <span className={t.stepNum}>0{i + 1}</span>
                    <div>
                      <h3 className={t.h3}>{m.title}</h3>
                      <ul className={`mt-2 grid gap-1.5 text-sm sm:grid-cols-2 ${t.body}`}>
                        {m.topics.map((x) => (
                          <li key={x} className="flex gap-2">
                            <Check size={16} className="mt-0.5 shrink-0 text-[#FF7A1A]" />
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="space-y-6">
            <Reveal className={t.card}>
              <h3 className={t.h3}>Tools you'll use</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tools.map((x) => (
                  <span key={x} className={t.toolChip}>
                    {x}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal className={t.card} delay={100}>
              <h3 className={t.h3}>Projects you'll build</h3>
              <ul className={`mt-4 space-y-2 ${t.body}`}>
                {p.projects.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="text-[#FF7A1A]">★</span>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className={t.cardFeature} delay={200}>
              <h3 className={t.h3}>Roles you can apply for</h3>
              <ul className={`mt-4 space-y-2 ${t.body}`}>
                {p.roles.map((x) => (
                  <li key={x} className="flex items-center gap-2 font-medium">
                    <ArrowRight size={15} /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Journey />

      <FormSection eyebrow="Enquire" title="Interested in" accent={`${p.name}?`} intro="Share your details and a counsellor will help you decide, with no obligation." spec={forms.counselling} prefill={{ program: p.name }} />

      <Section>
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead eyebrow="Keep exploring" title="Related programs" />
            <Link to={to('/programs')} className={`font-semibold ${t.link}`}>
              All programs →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x) => (
              <ProgramCard key={x.slug} p={x} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

export function InternshipsPage() {
  const { PageHero, Button, CtaBand } = useKit();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Internships' }]}
        eyebrow="Internships"
        title={internships.title}
        accent={internships.accent}
        intro={internships.intro}
        actions={<Button href="#apply">Apply for an internship</Button>}
      />
      <Section>
        <Container>
          <SectionHead eyebrow="How it works" title="Four steps to" accent="real experience" />
          <div className="mt-10">
            <Steps steps={internships.steps} />
          </div>
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="What you get" title="More than a" accent="certificate" center />
          <div className="mt-12">
            <FeatureGrid items={internships.benefits} cols={4} />
          </div>
        </Container>
      </Section>
      <FormSection id="apply" tone="plain" eyebrow="Apply" title="Start your" accent="internship" intro="Tell us about yourself and pick a track — we'll get back with the next batch dates." spec={forms.internship} />
      <CtaBand />
    </>
  );
}

export function PlacementsPage() {
  const { PageHero, Button, Journey, CtaBand } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Placements' }]}
        eyebrow="Placements"
        title={placements.title}
        accent={placements.accent}
        intro={placements.intro}
        actions={
          <>
            <Button href={to('/programs')}>Explore programs</Button>
            <Button href={to('/hire')} variant="secondary">
              I'm hiring
            </Button>
          </>
        }
      />
      <Section>
        <Container>
          <StatsRow />
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="Placement support" title="Ready for every" accent="round" center />
          <div className="mt-12">
            <FeatureGrid items={placements.support} cols={4} />
          </div>
        </Container>
      </Section>
      <Journey />
      <Section>
        <Container>
          <SectionHead eyebrow="Hiring partners" title="Where our graduates" accent="work" center />
          <div className="mt-10">
            <Constellation />
          </div>
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="Placement stories" title="Campus today." accent="Corporate tomorrow." />
          <div className="mt-10">
            <Stories />
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
