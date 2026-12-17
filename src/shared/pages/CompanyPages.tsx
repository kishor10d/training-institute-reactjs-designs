import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, BadgeCheck, Calendar, Clock, Eye, Search, Target } from 'lucide-react';
import { about, faqs, getPost, posts } from '@/shared/data/content';
import { forms } from '@/shared/data/forms';
import { site } from '@/shared/data/site';
import { useKit, useTo } from '@/shared/kit';
import { Reveal } from '@/shared/motion';
import { Container, FeatureGrid, Photo, SampleTag, Section, SectionHead } from '@/shared/sections/basics';
import { AudienceCards, FaqList, Gallery, StatsRow } from '@/shared/sections/more';
import { ContactCard, FormSection } from './partials';

export function AboutPage() {
  const { PageHero, Button, t, CtaBand } = useKit();
  const to = useTo();
  return (
    <>
      <PageHero
        crumbs={[{ label: 'About us' }]}
        eyebrow="About CampusNexus"
        title="Bridging campus"
        accent="and corporate."
        intro={about.lead}
        actions={<Button href={to('/contact')}>Talk to us</Button>}
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead eyebrow="Our story" title={about.title} />
            <div className={`mt-6 space-y-4 text-lg ${t.body}`} data-stagger>
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6">
              <SampleTag>Draft copy — to be confirmed</SampleTag>
            </div>
          </div>
          <Reveal variant="right">
            <Photo caption="The CampusNexus team" className="aspect-[4/3]" />
          </Reveal>
        </Container>
      </Section>
      <Section tone="alt">
        <Container className="grid gap-5 md:grid-cols-2">
          <Reveal variant="left" className={`h-full ${t.cardFeature}`}>
            <Target className="text-[#FF7A1A]" size={28} />
            <div className={`mt-5 ${t.eyebrow}`}>Mission</div>
            <p className={`mt-3 ${t.h3} !text-2xl !leading-snug`}>{about.mission}</p>
          </Reveal>
          <Reveal variant="right" className={`h-full ${t.card}`}>
            <Eye className="text-[#22B8F0]" size={28} />
            <div className={`mt-5 ${t.eyebrow}`}>Vision</div>
            <p className={`mt-3 ${t.h3} !text-2xl !leading-snug`}>{about.vision}</p>
          </Reveal>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHead eyebrow="What we value" title="The principles behind" accent="every batch" center />
          <div className="mt-12">
            <FeatureGrid items={about.values} cols={4} />
          </div>
        </Container>
      </Section>
      <Section tone="alt">
        <Container>
          <StatsRow />
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHead eyebrow="One bridge · three journeys" title="Built for everyone" accent="on the path" center />
          <div className="mt-12">
            <AudienceCards />
          </div>
        </Container>
      </Section>
      <CtaBand />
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
        intro="Still unsure? A counsellor can help — it's free."
        actions={<Button href={to('/contact#enquiry')}>Talk to a counsellor</Button>}
      />
      <Section>
        <Container className="max-w-4xl space-y-12">
          <div className="flex justify-end">
            <SampleTag>Draft answers — to be confirmed</SampleTag>
          </div>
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
        crumbs={[{ label: 'Contact' }]}
        eyebrow="Contact us"
        title="Let's map your path"
        accent="from campus to corporate."
        intro="Students, colleges and companies — tell us what you need and the right team will get back to you."
        actions={<Button href="#enquiry">Send a message</Button>}
      />
      <FormSection
        tone="plain"
        eyebrow="Send us a message"
        title="How can we"
        accent="help?"
        spec={forms.contact}
        aside={
          <div className="space-y-5">
            <ContactCard />
            <div className={t.cardFeature}>
              <div className={t.h3}>Prefer a call?</div>
              <p className={`mt-2 text-sm ${t.body}`}>Book a free counselling session and we'll call you at a time that suits you.</p>
            </div>
          </div>
        }
      />
      <FormSection id="counselling" eyebrow="Free counselling" title="Not sure which program" accent="fits you?" intro="Share a few details and a counsellor will call you." spec={forms.counselling} />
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
