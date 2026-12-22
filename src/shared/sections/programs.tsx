import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowRight, Clock, MonitorPlay, RotateCcw, Sparkles } from 'lucide-react';
import { quiz } from '@/shared/data/content';
import { features } from '@/shared/features';
import { pillars, publishedPrograms as programs, trackOf, tracks, type Program, type TrackId } from '@/shared/data/programs';
import { icons } from '@/shared/icons';
import { useKit, useTo } from '@/shared/kit';
import { delay, Reveal } from '@/shared/motion';
import { SampleTag } from './basics';
import { Tba } from './proof';

export function ProgramCard({ p }: { p: Program }) {
  const { t } = useKit();
  const to = useTo();
  const track = trackOf(p);
  const Icon = icons[track.icon];
  return (
    <Link to={to(`/programs/${p.slug}`)} className={`fx-lift group flex h-full flex-col overflow-hidden !p-0 ${t.card}`}>
      <div className={`relative flex h-28 items-start justify-between bg-gradient-to-br p-5 text-white ${track.gradient}`}>
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">{track.label}</span>
        {p.popular && <span className="absolute bottom-3 left-5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#FF7A1A]">★ Popular</span>}
        <span className="fx-icon grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
          <Icon size={24} />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className={t.h3}>{p.name}</h3>
        <p className={`mt-2 text-sm ${t.body}`}>{p.short}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tools.slice(0, 4).map((tool) => (
            <span key={tool} className={t.toolChip}>
              {tool}
            </span>
          ))}
        </div>
        <div className={`mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-sm ${t.divider} ${t.muted}`}>
          <span className="flex items-center gap-1.5">
            <Clock size={14} /> {p.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <MonitorPlay size={14} /> {p.mode}
          </span>
        </div>
        <span className={`mt-4 inline-flex items-center gap-1 text-sm font-semibold transition-all group-hover:gap-2 ${t.link}`}>
          View program <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  );
}

/** Track chips + program grid. Reads/writes ?track= so menu links can pre-filter. */
export function ProgramFinder({ limit, syncUrl = false }: { limit?: number; syncUrl?: boolean }) {
  const { t } = useKit();
  const [params, setParams] = useSearchParams();
  const urlTrack = params.get('track') as TrackId | null;
  const [local, setLocal] = useState<'all' | TrackId>('all');
  const active: 'all' | TrackId = syncUrl ? (urlTrack && tracks.some((x) => x.id === urlTrack) ? urlTrack : 'all') : local;
  const setActive = (v: 'all' | TrackId) => {
    if (!syncUrl) return setLocal(v);
    const next = new URLSearchParams(params);
    if (v === 'all') next.delete('track');
    else next.set('track', v);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const list = useMemo(() => {
    const l = active === 'all' ? programs : programs.filter((p) => p.track === active);
    return limit ? l.slice(0, limit) : l;
  }, [active, limit]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Program tracks">
        {[{ id: 'all' as const, label: 'All' }, ...tracks.filter((tr) => programs.some((p) => p.track === tr.id))].map((tr) => (
          <button key={tr.id} role="tab" aria-selected={active === tr.id} onClick={() => setActive(tr.id)} className={active === tr.id ? t.chipOn : t.chip}>
            {tr.label}
            <span className="ml-1.5 opacity-60">{tr.id === 'all' ? programs.length : programs.filter((p) => p.track === tr.id).length}</span>
          </button>
        ))}
        {features.samplePrograms && (
          <span className="ml-auto">
            <SampleTag>Sample programs</SampleTag>
          </span>
        )}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="tabpanel">
        {list.map((p, i) => (
          <div key={`${active}-${p.slug}`} className="fx-fade-up" style={delay((i % 6) * 70)}>
            <ProgramCard p={p} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** "Which track fits me?" — 3 questions → recommended track + programs. */
export function Quiz({ onDark: onDarkProp }: { onDark?: boolean }) {
  const { t, Button, dark } = useKit();
  const onDark = onDarkProp ?? !!dark;
  const to = useTo();
  const [answers, setAnswers] = useState<TrackId[]>([]);
  const step = answers.length;
  const done = step >= quiz.length;

  const result = useMemo(() => {
    if (!done) return null;
    const score = new Map<TrackId, number>();
    answers.forEach((a, i) => score.set(a, (score.get(a) ?? 0) + (i === 0 ? 1.5 : 1)));
    const best = [...score.entries()].sort((a, b) => b[1] - a[1])[0][0];
    return tracks.find((x) => x.id === best)!;
  }, [answers, done]);

  const opt = onDark
    ? 'border-white/20 text-white hover:border-white/60 hover:bg-white/10'
    : `${t.divider} ${t.strong} hover:border-[#22B8F0] hover:bg-[#22B8F0]/5`;

  return (
    <div aria-live="polite">
      <div className="flex items-center justify-between text-xs">
        <span className={onDark ? 'text-white/60' : t.muted}>{done ? 'Your result' : `Question ${step + 1} of ${quiz.length}`}</span>
        <span className="flex gap-1.5" aria-hidden>
          {quiz.map((_, i) => (
            <span key={i} className={`h-1.5 w-6 rounded-full ${i < step ? 'bg-[#FFB020]' : onDark ? 'bg-white/20' : 'bg-slate-200'}`} />
          ))}
        </span>
      </div>

      {!done ? (
        <div key={step} className="fx-fade-up">
          <p className={`mt-4 text-lg font-semibold ${onDark ? 'text-white' : t.strong}`}>{quiz[step].q}</p>
          <div className="mt-4 grid gap-2">
            {quiz[step].options.map((o) => (
              <button key={o.label} onClick={() => setAnswers([...answers, o.track])} className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${opt}`}>
                <span className="text-lg" aria-hidden>
                  {o.emoji}
                </span>
                {o.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        result && (
          <div className="fx-fade-up mt-4">
            <div className={`flex items-center gap-2 text-sm font-semibold ${onDark ? 'text-[#FFB020]' : 'text-[#FF7A1A]'}`}>
              <Sparkles size={16} /> We recommend
            </div>
            <p className={`mt-1 text-2xl font-bold ${onDark ? 'text-white' : t.strong} ${t.display}`}>{result.label}</p>
            <ul className={`mt-3 space-y-1 text-sm ${onDark ? 'text-white/80' : t.body}`}>
              {programs
                .filter((p) => p.track === result.id)
                .map((p) => (
                  <li key={p.slug}>
                    →{' '}
                    <Link to={to(`/programs/${p.slug}`)} className="font-semibold underline-offset-2 hover:underline">
                      {p.name}
                    </Link>
                  </li>
                ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href={to('/contact#enquiry')} variant={onDark ? 'onDark' : 'primary'}>
                Talk to a counsellor
              </Button>
              <button onClick={() => setAnswers([])} className={`inline-flex items-center gap-1.5 text-sm font-semibold ${onDark ? 'text-white/80' : t.link}`}>
                <RotateCcw size={14} /> Retake
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}

/** Reveal wrapper kept here so pages can import program pieces from one place. */
export { Reveal };

/**
 * Brief §3.7: courses grouped under the three pillars. Shows confirmed courses only;
 * until a pillar has one, it says the course list is coming soon.
 */
export function CourseCatalogue() {
  const { t } = useKit();
  const to = useTo();
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {pillars.map((pl, i) => {
        const Icon = icons[pl.icon];
        const list = programs.filter((p) => (p.pillar ?? 'technical') === pl.id);
        return (
          <Reveal key={pl.id} delay={i * 100} className={`flex flex-col ${t.card}`}>
            <div className="flex items-center gap-3">
              <span className={`grid h-11 w-11 shrink-0 place-items-center ${t.iconBadge}`}>
                <Icon size={20} />
              </span>
              <h3 className={t.h3}>{pl.label}</h3>
            </div>
            {list.length ? (
              <ul className={`mt-5 divide-y ${t.divider}`}>
                {list.map((p) => (
                  <li key={p.slug}>
                    <Link to={to(`/programs/${p.slug}`)} className={`flex items-center justify-between gap-3 py-3 font-medium ${t.strong} hover:underline`}>
                      {p.name} <ArrowRight size={15} className="shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <>
                <p className={`mt-4 text-sm ${t.body}`}>{pl.short}.</p>
                <p className="mt-3 text-sm">
                  <Tba>Course list coming soon. Enquire for current options.</Tba>
                </p>
              </>
            )}
            <Link to={to(pl.path)} className={`mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold ${t.link}`}>
              About {pl.label} <ArrowRight size={14} />
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
