import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, BadgeCheck, Calendar, Clock, Search } from 'lucide-react';
import { about, credibility, faqs, getPost, posts } from '@/shared/data/content';
import type { Policy } from '@/shared/data/nav';
import { forms } from '@/shared/data/forms';
import { parent, site, statsAreReal } from '@/shared/data/site';
import { useKit, useTo } from '@/shared/kit';
import { Reveal } from '@/shared/motion';
import { Container, Photo, SampleTag, Section, SectionHead } from '@/shared/sections/basics';
import { FaqList, Gallery, StatsRow } from '@/shared/sections/more';
import { ComingSoon, CredibilityThemes, EnquiryOptions, PillarCards, Tba, TrainerGrid } from '@/shared/sections/proof';
import { ContactCard, FormSection } from './partials';

export function AboutPage() {
  const { PageHero, Button, t, Journey } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'About Us' }]}
        eyebrow="About CampusNexus"
        title={about.title}
        accent={about.accent}
        intro={about.lead}
        actions={
          <>
            <Button href={to('/programs')}>Explore Programs</Button>
            <Button href={to('/contact')} variant="secondary">
              Contact us
            </Button>
          </>
        }
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div>
            <SectionHead eyebrow="Who we are" title={credibility.title} accent={credibility.accent} />
            <Reveal>
              <p className={`mt-6 text-lg ${t.body}`}>{about.text}</p>
              <p className={`mt-4 text-lg ${t.body}`}>{credibility.text}</p>
            </Reveal>
          </div>
          <Reveal variant="right" className={t.cardFeature}>
            <div className={t.eyebrow}>A Venture of {parent.name}</div>
            <p className={`mt-3 ${t.h3} !text-2xl`}>
              {parent.name} — {parent.tagline}
            </p>
            <p className={`mt-3 ${t.body}`}>{parent.line}</p>
            {parent.url && (
              <a href={parent.url} target="_blank" rel="noopener noreferrer" className={`mt-5 inline-flex font-semibold ${t.link}`}>
                Visit {parent.name} →
              </a>
            )}
          </Reveal>
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <SectionHead eyebrow="What we focus on" title="Three pillars." accent="One career-focused mission." />
          <div className="mt-10">
            <CredibilityThemes />
          </div>
          <div className="mt-6">
            <PillarCards />
          </div>
        </Container>
      </Section>
      <Journey />
      <Section>
        <Container>
          <SectionHead eyebrow="CampusNexus in action" title="Our" accent="impact" />
          <div className="mt-10">
            {statsAreReal ? (
              <StatsRow />
            ) : (
              <ComingSoon
                icon="chart"
                text="Verified figures will be published here, each backed by records and dated, along with institutional, training and student evidence:"
                items={['Students trained', 'Colleges partnered', 'Projects completed', 'Internships facilitated', 'Program photographs', 'Letters of appreciation and case studies']}
              />
            )}
          </div>
        </Container>
      </Section>
    </>
  );
}

/** Brief §3.8: Our Trainers. */
export function TrainersPage() {
  const { PageHero, Button } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Our Trainers' }]}
        eyebrow="Our trainers"
        title="Learn from Professionals Who Understand"
        accent="Industry Expectations."
        intro="Our trainers bring verified qualifications, industry experience and subject expertise to every session."
        actions={<Button href={to('/contact')}>Ask about our trainers</Button>}
      />
      <Section>
        <Container>
          <TrainerGrid />
        </Container>
      </Section>
    </>
  );
}

export function LifePage() {
  const { PageHero, Button, CtaBand } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Life at CampusNexus' }]}
        eyebrow="Life at CampusNexus"
        title="Learn hard."
        accent="Celebrate harder."
        intro="Tech fests, hackathons, demo days and graduation milestones — the moments that turn a batch into a community."
        actions={<Button href={to('/programs')}>Join the next batch</Button>}
      />
      <Section>
        <Container>
          <SectionHead eyebrow="Moments & milestones" title="Off the clock," accent="too" center intro="Photos are placeholders until the client's photos are added." />
          <div className="mt-10">
            <Gallery />
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}

export function FaqPage() {
  const { PageHero, Button, t } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'FAQ' }]}
        eyebrow="FAQ"
        title="Questions,"
        accent="answered."
        intro="Clear answers about our programs, assessments, certificates, internships and placement support."
        actions={<Button href={to('/contact')}>Ask us a question</Button>}
      />
      <Section>
        <Container className="max-w-4xl space-y-12">
          {faqs.map((g) => (
            <Reveal key={g.group}>
              <h2 className={`${t.h3} !text-2xl`}>{g.group}</h2>
              <div className="mt-5">
                <FaqList items={g.items} />
              </div>
            </Reveal>
          ))}
        </Container>
      </Section>
    </>
  );
}

export function VerifyPage() {
  const { PageHero, t, form: k } = useKit();
  const [id, setId] = useState('');
  const [checked, setChecked] = useState(false);
  const valid = /^[A-Za-z0-9-]{6,24}$/.test(id.trim());
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Verify certificate' }]}
        eyebrow="Verify certificate"
        title="Check a"
        accent="CampusNexus certificate."
        intro="Employers and institutions can confirm a certificate using the ID printed on it."
      />
      <Section>
        <Container className="max-w-2xl">
          <Reveal className={t.card}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setChecked(true);
              }}
              noValidate
            >
              <label htmlFor="cert-id" className={k.label}>
                Certificate ID <span className={k.required}>*</span>
              </label>
              <div className="mt-1 flex flex-col gap-3 sm:flex-row">
                <input id="cert-id" value={id} onChange={(e) => { setId(e.target.value); setChecked(false); }} placeholder="e.g. CN-2026-000123" className={k.input} aria-invalid={checked && !valid} aria-describedby="cert-msg" />
                <button type="submit" className={`${k.submit} !mt-0 shrink-0`}>
                  <Search size={17} /> Verify
                </button>
              </div>
              <div id="cert-msg" aria-live="polite" className="mt-4 min-h-6 text-sm">
                {checked && !valid && <p className="font-medium text-red-500">Enter the certificate ID exactly as printed (6–24 letters, numbers or dashes).</p>}
                {checked && valid && (
                  <div className={`flex gap-3 rounded-xl border p-4 ${t.divider}`}>
                    <BadgeCheck className="shrink-0 text-[#22B8F0]" />
                    <p className={t.body}>
                      Online verification is being set up. Until then, email the ID to{' '}
                      <a className="font-semibold underline" href={`mailto:${site.email}?subject=${encodeURIComponent(`Certificate verification — ${id.trim()}`)}`}>
                        {site.email}
                      </a>{' '}
                      and we'll confirm it.
                    </p>
                  </div>
                )}
              </div>
            </form>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export function BlogPage() {
  const { PageHero, t } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero crumbs={[{ label: 'Blog' }]} eyebrow="Blog" title="Career guides" accent="& campus news." intro="Practical advice for your journey from campus to corporate." />
      <Section>
        <Container>
          <div className="flex justify-end">
            <SampleTag>Sample articles</SampleTag>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <Link to={to(`/blog/${p.slug}`)} className={`fx-lift group flex h-full flex-col overflow-hidden !p-0 ${t.card}`}>
                  <Photo caption={p.tag} className="aspect-[16/9] !rounded-none" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className={`flex gap-4 text-xs ${t.muted}`}>
                      <span className="flex items-center gap-1">
                        <Calendar size={13} /> {fmt(p.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={13} /> {p.readMins} min read
                      </span>
                    </div>
                    <h2 className={`mt-3 ${t.h3}`}>{p.title}</h2>
                    <p className={`mt-2 text-sm ${t.body}`}>{p.excerpt}</p>
                    <span className={`mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold transition-all group-hover:gap-2 ${t.link}`}>
                      Read article <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

export function PostPage({ slug }: { slug: string }) {
  const { PageHero, t, CtaBand } = useKit();
  const to = useTo();
  const p = getPost(slug)!;
  return (
    <>
      <PageHero crumbs={[{ label: 'Blog', to: '/blog' }, { label: p.tag }]} eyebrow={`${p.tag} · ${p.readMins} min read`} title={p.title} intro={p.excerpt} />
      <Section>
        <Container className="max-w-3xl">
          <div className={`flex items-center justify-between text-sm ${t.muted}`}>
            <span>{fmt(p.date)}</span>
            <SampleTag>Sample article</SampleTag>
          </div>
          <article className={`mt-8 space-y-5 text-lg leading-relaxed ${t.body}`} data-stagger>
            {p.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </article>
          <Link to={to('/blog')} className={`mt-12 inline-flex font-semibold ${t.link}`}>
            ← All articles
          </Link>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}

export function ContactPage() {
  const { PageHero, Button, t } = useKit();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact Us' }]}
        eyebrow="Contact us"
        title="Take the Next Step with"
        accent="CampusNexus."
        intro="Students, colleges and companies: tell us what you need and the right person will get back to you."
        actions={
          <>
            <Button href="#student">I'm a student</Button>
            <Button href="#enquiry" variant="secondary">
              General enquiry
            </Button>
          </>
        }
      />
      <Section className="!pb-0">
        <Container>
          <EnquiryOptions />
        </Container>
      </Section>
      <FormSection
        id="student"
        tone="plain"
        eyebrow="For students"
        title="Find the Right"
        accent="Program for You."
        intro="Share a few details and we will help you choose."
        spec={forms.student}
        aside={
          <div className="space-y-5">
            <ContactCard />
            <div className={t.card}>
              <div className={t.h3}>Business hours</div>
              <p className={`mt-2 text-sm ${t.body}`}>{site.hours || <Tba />}</p>
            </div>
          </div>
        }
      />
      <FormSection id="enquiry" eyebrow="General enquiry" title="How can we" accent="help?" spec={forms.contact} />
    </>
  );
}

/** Brief §6 policy page: "coming soon" with the topics it will cover, until the approved text is added. */
export function PolicyPage({ policy: p }: { policy: Policy }) {
  const { PageHero, Button, t } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero crumbs={[{ label: p.title }]} eyebrow="Policies" title={p.title} intro={p.summary} />
      <Section>
        <Container className="max-w-4xl">
          {p.body?.length ? (
            <div className={`space-y-5 text-lg ${t.body}`}>
              {p.body.map((x) => (
                <p key={x}>{x}</p>
              ))}
            </div>
          ) : (
            <ComingSoon
              icon="shield"
              title="Policy coming soon"
              text="This policy is being finalised and will be published here. It will cover:"
              items={p.covers}
              action={
                <Button href={to('/contact')} variant="secondary">
                  Ask us a question
                </Button>
              }
            />
          )}
        </Container>
      </Section>
    </>
  );
}

export function ComingSoonPage({ title, summary }: { title: string; summary: string }) {
  const { PageHero, Button } = useKit();
  const to = useTo();
  return (
    <PageHero
      crumbs={[{ label: title }]}
      eyebrow="Coming soon"
      title={title}
      intro={summary}
      actions={
        <>
          <Button href={to('/')}>Back to home</Button>
          <Button href={to('/contact')} variant="secondary">
            Contact us
          </Button>
        </>
      }
    />
  );
}

export function NotFoundPage() {
  const { PageHero, Button } = useKit();
  const to = useTo();
  return (
    <PageHero
      crumbs={[{ label: '404' }]}
      eyebrow="Error 404"
      title="This page has"
      accent="drifted off course."
      intro="The link may be broken or the page may have moved."
      actions={
        <>
          <Button href={to('/')}>Back to home</Button>
          <Button href={to('/programs')} variant="secondary">
            Explore programs
          </Button>
        </>
      }
    />
  );
}
