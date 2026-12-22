import { colleges, corporateTraining, hire } from '@/shared/data/content';
import { forms } from '@/shared/data/forms';
import { features } from '@/shared/features';
import { publishedPrograms as programs, tracks } from '@/shared/data/programs';
import { useKit, useTo } from '@/shared/kit';
import { Reveal } from '@/shared/motion';
import { Container, FeatureGrid, Section, SectionHead, Steps } from '@/shared/sections/basics';
import { Constellation, StatsRow } from '@/shared/sections/more';
import { ComingSoon } from '@/shared/sections/proof';
import { FormSection } from './partials';

export function CollegesPage() {
  const { PageHero, Button, Journey, t } = useKit();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'For Colleges' }]}
        eyebrow="For educational institutions"
        title={colleges.title}
        accent={colleges.accent}
        intro={colleges.intro}
        actions={
          <>
            <Button href="#enquiry">Discuss Institutional Partnership</Button>
            <Button href="#process" variant="secondary">
              Our training process
            </Button>
          </>
        }
      />
      <Section>
        <Container>
          <SectionHead eyebrow="Institutional solutions" title="Your Campus. Our Expertise." accent="Better Career Outcomes." center />
          <div className="mt-12">
            <FeatureGrid items={colleges.offerings} />
          </div>
          <Reveal>
            <p className={`mx-auto mt-10 max-w-2xl text-center text-sm ${t.muted}`}>Programs are customised to each institution and planned around its academic schedule.</p>
          </Reveal>
        </Container>
      </Section>
      <Journey id="process" />
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="Institutional work" title="Partners and" accent="case studies" />
          <div className="mt-10">
            <ComingSoon
              icon="school"
              text="Approved institution logos, case studies and letters of appreciation will be shown here once each engagement is confirmed and permission is given."
            />
          </div>
        </Container>
      </Section>
      <FormSection
        tone="plain"
        eyebrow="Discuss institutional partnership"
        title="Plan a Training Program for"
        accent="Your Institution."
        intro="Tell us about your institution and your requirements, and we will get in touch to understand them."
        spec={forms.college}
      />
    </>
  );
}

export function HirePage() {
  const { PageHero, Button, t } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'For Companies' }]}
        eyebrow="For companies"
        title={hire.title}
        accent={hire.accent}
        intro={hire.intro}
        actions={
          <>
            <Button href="#enquiry">Send a hiring request</Button>
            {features.corporateTrainingPage && (
              <Button href={to('/corporate-training')} variant="secondary">
                Corporate training
              </Button>
            )}
          </>
        }
      />
      <Section>
        <Container>
          <SectionHead eyebrow="Why hire from us" title="Talent that" accent="contributes sooner" center />
          <div className="mt-12">
            <FeatureGrid items={hire.benefits} cols={4} />
          </div>
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="How hiring works" title="Four simple" accent="steps" />
          <div className="mt-10">
            <Steps steps={hire.steps} />
          </div>
        </Container>
      </Section>
      {programs.length > 0 && (
      <Section>
        <Container>
          <SectionHead eyebrow="Talent pool" title="Skills our students" accent="graduate with" center />
          <Reveal className="mt-10 flex flex-wrap justify-center gap-2">
            {[...new Set(programs.flatMap((p) => p.tools))].map((x) => (
              <span key={x} className={t.toolChip}>
                {x}
              </span>
            ))}
          </Reveal>
          <div className="mt-14">
            <StatsRow />
          </div>
        </Container>
      </Section>
      )}
      <FormSection eyebrow="Hire from us" title="Tell us who you're" accent="looking for" intro="Share the roles and numbers — we'll send matching, assessed profiles." spec={forms.hire} prefill={{ need: 'Fresher hiring' }} />
    </>
  );
}

export function CorporateTrainingPage() {
  const { PageHero, Button, t } = useKit();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Corporate training' }]}
        eyebrow="Corporate training"
        title={corporateTraining.title}
        accent={corporateTraining.accent}
        intro={corporateTraining.intro}
        actions={<Button href="#enquiry">Plan a training</Button>}
      />
      <Section>
        <Container>
          <SectionHead eyebrow="What we deliver" title="Training built around" accent="your teams" center />
          <div className="mt-12">
            <FeatureGrid items={corporateTraining.offerings} cols={4} />
          </div>
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="Technology tracks" title="Pick the" accent="skills" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tracks.map((tr, i) => (
              <Reveal key={tr.id} delay={i * 90} className={`h-full ${t.card}`}>
                <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${tr.gradient}`} />
                <h3 className={`mt-4 ${t.h3}`}>{tr.label}</h3>
                <p className={`mt-2 text-sm ${t.body}`}>{[...new Set(programs.filter((p) => p.track === tr.id).flatMap((p) => p.tools))].slice(0, 6).join(' · ')}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHead eyebrow="Trusted by teams" title="Our partner" accent="network" center />
          <div className="mt-10">
            <Constellation />
          </div>
        </Container>
      </Section>
      <FormSection eyebrow="Plan a training" title="Tell us about" accent="your team" intro="Share the skills, team size and format — we'll propose a training plan." spec={forms.hire} prefill={{ need: 'Corporate training' }} />
    </>
  );
}
