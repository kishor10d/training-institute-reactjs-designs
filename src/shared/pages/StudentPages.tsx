import { Link } from 'react-router';
import { ArrowRight, Award, BadgeCheck, Check, Clock, GraduationCap, IndianRupee, ListChecks, MonitorPlay, UserRound, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { internships, placements } from '@/shared/data/content';
import { forms } from '@/shared/data/forms';
import { getPillar, publishedPrograms, trackOf, type Pillar, type Program } from '@/shared/data/programs';
import { features } from '@/shared/features';
import { useKit, useTo } from '@/shared/kit';
import { Reveal } from '@/shared/motion';
import { Container, FeatureGrid, Section, SectionHead, Steps, SampleTag } from '@/shared/sections/basics';
import { ProgramCard, ProgramFinder, Quiz, CourseCatalogue } from '@/shared/sections/programs';
import { FaqList, StatsRow } from '@/shared/sections/more';
import { ComingSoon, PillarCards, Tba } from '@/shared/sections/proof';
import { FormSection } from './partials';

/** A labelled fact; shows "To be announced" when the client has not confirmed it. */
function Fact({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value?: ReactNode }) {
  const { t } = useKit();
  return (
    <div className={`flex items-start gap-3 ${t.card} !p-5`}>
      <span className={`grid h-11 w-11 shrink-0 place-items-center ${t.iconBadge}`}>
        <Icon size={20} />
      </span>
      <span className="min-w-0">
        <span className={`block text-xs uppercase tracking-wider ${t.muted}`}>{label}</span>
        <span className={`block font-semibold ${t.strong}`}>{value || <Tba />}</span>
      </span>
    </div>
  );
}

function BulletList({ items, empty }: { items?: string[]; empty?: string }) {
  const { t } = useKit();
  if (!items?.length) return <Tba>{empty}</Tba>;
  return (
    <ul className={`space-y-2 ${t.body}`}>
      {items.map((x) => (
        <li key={x} className="flex gap-2">
          <Check size={16} className="mt-1 shrink-0 text-cn-amber" />
          {x}
        </li>
      ))}
    </ul>
  );
}

export function ProgramsPage() {
  const { PageHero, Button, t, Journey } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Programs' }]}
        eyebrow="Programs"
        title="Three pillars."
        accent="One career-focused mission."
        intro="Technical training, internships and aptitude & employability training, designed to help students develop the skills employers look for."
        actions={
          <>
            <Button href={to('/contact#student')}>Find the Right Program</Button>
            <Button href={to('/for-colleges#enquiry')} variant="secondary">
              Discuss Institutional Partnership
            </Button>
          </>
        }
      />
      <Section>
        <Container>
          <PillarCards />
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="Programs and courses" title="Courses by" accent="pillar" intro="Every course page lists its syllabus, duration, mode, trainer, fees, assessment and certificate details." />
          <div className="mt-12">{publishedPrograms.length ? <ProgramFinder syncUrl /> : <CourseCatalogue />}</div>
        </Container>
      </Section>
      {features.quiz && publishedPrograms.length > 0 && (
        <Section id="quiz">
          <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <SectionHead eyebrow="Not sure yet?" title="Which track fits" accent="you?" intro="Answer three quick questions and we'll suggest a track and the programs that match." />
            <Reveal className={t.card}>
              <Quiz />
            </Reveal>
          </Container>
        </Section>
      )}
      <Journey />
      <FormSection id="enquiry" eyebrow="Enquire" title="Find the Right" accent="Program for You." intro="Share a few details and we will help you choose." spec={forms.student} />
    </>
  );
}

/** Brief §3.4: a pillar page — curriculum, duration, delivery mode, eligibility, outcomes, enquiry. */
export function PillarPage({ pillar: pl, children }: { pillar: Pillar; children?: ReactNode }) {
  const { PageHero, Button, t } = useKit();
  const to = useTo();
  const courses = publishedPrograms.filter((p) => (p.pillar ?? 'technical') === pl.id);
  const d = pl.details;
  const isInternship = pl.id === 'internships';
  return (
    <>
      <PageHero
        crumbs={isInternship ? [{ label: pl.label }] : [{ label: 'Programs', to: '/programs' }, { label: pl.label }]}
        eyebrow={isInternship ? 'Internships' : 'Programs'}
        title={pl.label}
        intro={pl.text}
        actions={
          <>
            <Button href="#enquiry">{isInternship ? 'Apply for an internship' : 'Enquire now'}</Button>
            {!isInternship && (
              <Button href={to('/programs')} variant="secondary">
                All programs
              </Button>
            )}
          </>
        }
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHead eyebrow="Overview" title="What it" accent="covers" intro={pl.message} />
            <div className="mt-8">
              <BulletList items={pl.covers} />
            </div>
            <h3 className={`mt-12 ${t.h3}`}>Curriculum</h3>
            <div className="mt-4">
              <BulletList items={d.curriculum} empty="Curriculum details coming soon." />
            </div>
            <h3 className={`mt-10 ${t.h3}`}>Learning outcomes</h3>
            <div className="mt-4">
              <BulletList items={d.outcomes} empty="Learning outcomes coming soon." />
            </div>
          </div>
          <div className="space-y-4">
            <Fact icon={Clock} label="Duration" value={d.duration} />
            <Fact icon={MonitorPlay} label="Delivery mode" value={d.mode} />
            <Fact icon={GraduationCap} label="Eligibility" value={d.eligibility} />
            <Reveal className={t.card}>
              <h3 className={t.h3}>{isInternship ? 'Internship areas' : 'Courses'}</h3>
              {courses.length ? (
                <ul className={`mt-4 divide-y ${t.divider}`}>
                  {courses.map((c) => (
                    <li key={c.slug}>
                      <Link to={to(`/programs/${c.slug}`)} className={`flex items-center justify-between gap-3 py-3 font-medium ${t.strong} hover:underline`}>
                        {c.name} <ArrowRight size={15} />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm">
                  <Tba>Coming soon. Enquire for current options.</Tba>
                </p>
              )}
            </Reveal>
          </div>
        </Container>
      </Section>
      {children}
      <FormSection
        id="enquiry"
        eyebrow={isInternship ? 'Apply' : 'Enquire'}
        title={isInternship ? 'Apply for an' : 'Interested in'}
        accent={isInternship ? 'internship.' : `${pl.label}?`}
        intro="Share a few details and we will get back to you."
        spec={isInternship ? forms.internship : forms.student}
        prefill={isInternship ? undefined : { interest: pl.label }}
      />
    </>
  );
}

export const TechnicalTrainingPage = () => <PillarPage pillar={getPillar('technical')} />;
export const AptitudePage = () => <PillarPage pillar={getPillar('aptitude')} />;

/** Internships = the internships pillar page + how it works and the policy topics (brief §6). */
export function InternshipsPage() {
  const to = useTo();
  return (
    <PillarPage pillar={getPillar('internships')}>
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="How it works" title="From application to" accent="completion" />
          <div className="mt-10">
            <Steps steps={internships.steps} />
          </div>
          <div className="mt-14">
            <FeatureGrid items={internships.benefits} cols={4} />
          </div>
          <div className="mt-14">
            <ComingSoon
              icon="shield"
              title="Internship Policy coming soon"
              text={
                <>
                  Our <Link to={to('/internship-policy')} className="font-semibold underline">Internship Policy</Link> will set out:
                </>
              }
              items={internships.terms}
            />
          </div>
        </Container>
      </Section>
    </PillarPage>
  );
}

/** Brief §3.7: the course page, with every required field ("To be announced" if unconfirmed). */
export function ProgramPage({ program: p }: { program: Program }) {
  const { PageHero, Button, t } = useKit();
  const to = useTo();
  const track = trackOf(p);
  const related = publishedPrograms.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Programs', to: '/programs' }, { label: p.name }]}
        eyebrow={`${track.label} · Technical Training`}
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
          {!p.confirmed && (
            <div className="flex justify-end">
              <SampleTag>Sample course — not yet confirmed</SampleTag>
            </div>
          )}
          <div className="mt-4 grid gap-4 min-[440px]:grid-cols-2 lg:grid-cols-4">
            <Fact icon={Clock} label="Duration" value={p.duration} />
            <Fact icon={MonitorPlay} label="Mode & schedule" value={[p.mode, p.schedule].filter(Boolean).join(' · ')} />
            <Fact icon={IndianRupee} label="Fee" value={
                p.fee || (
                  <a href="#enquiry" className="underline">
                    Contact us for fees
                  </a>
                )
              } />
            <Fact icon={UserRound} label="Trainer" value={p.trainer} />
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container className="grid gap-6 md:grid-cols-2">
          <Reveal className={t.card}>
            <div className="flex items-center gap-2">
              <Users size={18} className="text-cn-sky" />
              <h3 className={t.h3}>Who should enrol</h3>
            </div>
            <p className={`mt-3 ${t.body}`}>{p.audience || <Tba />}</p>
          </Reveal>
          <Reveal className={t.card} delay={90}>
            <div className="flex items-center gap-2">
              <ListChecks size={18} className="text-cn-sky" />
              <h3 className={t.h3}>Prerequisites</h3>
            </div>
            <p className={`mt-3 ${t.body}`}>{p.prerequisites || <Tba />}</p>
          </Reveal>
        </Container>
      </Section>

      <Section id="syllabus">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHead eyebrow="What you'll learn" title="Syllabus" accent="& modules" />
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
                            <Check size={16} className="mt-0.5 shrink-0 text-cn-amber" />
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
              <h3 className={t.h3}>Tools & technologies</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tools.map((x) => (
                  <span key={x} className={t.toolChip}>
                    {x}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal className={t.card} delay={100}>
              <h3 className={t.h3}>Practical work & projects</h3>
              <div className="mt-4">
                <BulletList items={p.projects} />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container className="grid gap-6 md:grid-cols-3">
          <Reveal className={t.card}>
            <div className="flex items-center gap-2">
              <BadgeCheck size={18} className="text-cn-sky" />
              <h3 className={t.h3}>Assessment & completion</h3>
            </div>
            <p className={`mt-3 ${t.body}`}>{p.assessment || <Tba />}</p>
          </Reveal>
          <Reveal className={t.card} delay={90}>
            <div className="flex items-center gap-2">
              <Award size={18} className="text-cn-sky" />
              <h3 className={t.h3}>Certificate</h3>
            </div>
            <p className={`mt-3 ${t.body}`}>{p.certificate || <Tba />}</p>
          </Reveal>
          <Reveal className={t.card} delay={180}>
            <div className="flex items-center gap-2">
              <Check size={18} className="text-cn-sky" />
              <h3 className={t.h3}>Support included</h3>
            </div>
            <div className="mt-3">
              <BulletList items={p.supportIncluded} />
            </div>
          </Reveal>
        </Container>
      </Section>

      {p.faqs?.length ? (
        <Section>
          <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHead eyebrow="FAQs" title="About this" accent="program" />
            <FaqList items={p.faqs} />
          </Container>
        </Section>
      ) : null}

      <FormSection eyebrow="Enquire" title="Interested in" accent={`${p.name}?`} intro="Share a few details and we will get back to you." spec={forms.student} prefill={{ interest: p.name }} />

      {related.length > 0 && (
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
      )}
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
            <Button href={to('/for-companies')} variant="secondary">
              For companies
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
      <CtaBand />
    </>
  );
}
