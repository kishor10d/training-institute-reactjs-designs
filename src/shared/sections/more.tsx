import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { audiences, lifeCategories, lifeGallery, stories, type LifeCategory } from '@/shared/data/content';
import { partners, stats, statsAreReal, statsPeriod } from '@/shared/data/site';
import { CountUp } from '@/shared/components/CountUp';
import { icons } from '@/shared/icons';
import { useKit, useTo } from '@/shared/kit';
import { delay, Reveal, useInView } from '@/shared/motion';
import { Photo, SampleTag } from './basics';

/** Student / College / Company cards (A uses colourful variants, others the kit card). */
export function AudienceCards() {
  const { t, Button } = useKit();
  const to = useTo();
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {audiences.map((a, i) => {
        const Icon = icons[a.icon];
        return (
          <Reveal key={a.id} delay={i * 110}>
            <div className={`fx-lift group relative h-full overflow-hidden ${i === 1 ? t.cardFeature : t.card}`}>
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border-[18px] border-current opacity-[0.07] transition-transform duration-700 group-hover:scale-125" aria-hidden />
              <span className={t.stepNum}>0{i + 1}</span>
              <span className={`fx-icon mt-6 grid h-14 w-14 place-items-center ${t.iconBadge}`}>
                <Icon size={26} />
              </span>
              <h3 className={`mt-5 ${t.h3} !text-2xl`}>{a.card.title}</h3>
              <p className={`mt-3 ${t.body}`}>{a.card.text}</p>
              <div className="mt-7">
                <Button href={to(a.card.to)} variant={i === 1 ? 'primary' : 'secondary'}>
                  {a.card.cta} →
                </Button>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/** Impact figures. Brief §4: hidden entirely until every figure is a real, recorded number. */
export function StatsRow({ onDark: onDarkProp }: { onDark?: boolean }) {
  const { t, dark } = useKit();
  const onDark = onDarkProp ?? !!dark;
  if (!statsAreReal) return null;
  return (
    <div>
      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="text-center">
            <dd className={`${t.display} text-3xl font-bold md:text-4xl ${onDark ? 'text-white' : 'fx-metal-ink'}`}>
              {typeof s.value === 'number' ? <CountUp value={s.value} suffix={s.suffix} /> : s.placeholder}
            </dd>
            <dt className={`mt-1 text-sm ${onDark ? 'text-white/70' : t.muted}`}>{s.label}</dt>
          </Reveal>
        ))}
      </dl>
      {statsPeriod && <p className={`mt-4 text-center text-xs ${onDark ? 'text-white/40' : t.muted}`}>{statsPeriod}</p>}
    </div>
  );
}

/** Hiring partners as a constellation of stars joined by lines (draws in on scroll). */
export function Constellation({ onDark: onDarkProp }: { onDark?: boolean }) {
  const onDark = onDarkProp ?? !!useKit().dark;
  const [ref, inView] = useInView<HTMLDivElement>();
  const nodes = [
    [14, 26], [32, 12], [53, 44], [74, 20], [86, 50], [24, 74], [44, 88], [66, 76],
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 2], [2, 7], [7, 4], [5, 6], [6, 7]];
  const names = partners.length ? partners.map((p) => p.name) : nodes.map(() => 'Partner logo');
  const line = onDark ? 'rgba(255,255,255,.18)' : '#CFE0F5';
  return (
    <div ref={ref} className="relative mx-auto h-[300px] max-w-5xl md:h-[280px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke={line}
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={inView ? 0 : 1}
            className="motion-reduce:!transition-none"
            style={{ transition: `stroke-dashoffset 1.2s cubic-bezier(.22,1,.36,1) ${i * 90}ms` }}
          />
        ))}
      </svg>
      {nodes.map(([x, y], i) => (
        <span
          key={i}
          className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-semibold transition duration-700 motion-reduce:!transition-none md:px-4 md:text-sm ${
            i === 2
              ? 'border-[#FFB020] bg-white text-[#0B1B3A] shadow-[0_0_30px_rgba(255,176,32,.45)]'
              : onDark
                ? 'border-white/15 bg-white/5 text-white/70 backdrop-blur'
                : 'border-[#D9E5F5] bg-[#F2F6FC] text-[#5B6B86]'
          } ${inView ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}
          style={{ left: `${x}%`, top: `${y}%`, transitionDelay: `${200 + i * 80}ms` }}
        >
          {i === 2 ? '★ ' : ''}
          {names[i % names.length]}
        </span>
      ))}
    </div>
  );
}

/** Placement stories (sample until real, consented stories are added). */
export function Stories() {
  const { t } = useKit();
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {stories.map((s, i) => (
        <Reveal key={i} delay={i * 110}>
          <figure className={`fx-lift h-full ${t.card}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br font-bold text-white ${['from-[#22B8F0] to-[#1E6FE0]', 'from-[#FF7A1A] to-[#FFB020]', 'from-[#6D5DF6] to-[#22B8F0]'][i % 3]}`}>{s.initials}</span>
                <div>
                  <div className={`font-semibold ${t.strong}`}>{s.name}</div>
                  <div className={`text-xs ${t.muted}`}>{s.degree}</div>
                </div>
              </div>
              <SampleTag />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className={t.toolChip}>{s.from}</span>→<span className="rounded-lg bg-[#FF7A1A]/12 px-3 py-1.5 font-semibold text-[#FF7A1A]">{s.to}</span>
            </div>
            <blockquote className={`mt-5 ${t.body}`}>“{s.quote}”</blockquote>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

/** Accordion FAQ (single open at a time). */
export function FaqList({ items }: { items: Array<{ q: string; a: string }> }) {
  const { t } = useKit();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={`divide-y overflow-hidden ${t.card} !p-0 ${t.divider}`}>
      {items.map((it, i) => (
        <div key={it.q} className={t.divider}>
          <button className={`flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold ${t.strong}`} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {it.q}
            <ChevronDown size={18} className={`shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180 text-[#FF7A1A]' : t.muted}`} />
          </button>
          <div className={`grid transition-[grid-template-rows] duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <div className="overflow-hidden">
              <p className={`px-6 pb-5 ${t.body}`}>{it.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Filterable photo gallery (Life page). */
export function Gallery() {
  const { t } = useKit();
  const [active, setActive] = useState<'all' | LifeCategory>('all');
  const items = active === 'all' ? lifeGallery : lifeGallery.filter((p) => p.category === active);
  const tabs = [{ id: 'all' as const, label: 'All', count: lifeGallery.length }, ...lifeCategories.map((c) => ({ ...c, count: lifeGallery.filter((p) => p.category === c.id).length }))];
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Photo categories">
        {tabs.map((tb) => (
          <button key={tb.id} role="tab" aria-selected={active === tb.id} onClick={() => setActive(tb.id)} className={active === tb.id ? t.chipOn : t.chip}>
            {tb.label} <span className="ml-1 opacity-60">{tb.count}</span>
          </button>
        ))}
      </div>
      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3" role="tabpanel">
        {items.map((p, i) => (
          <div key={`${active}-${p.caption}`} className="fx-fade-up mb-4 break-inside-avoid" style={delay((i % 6) * 60)}>
            <Photo src={p.src} caption={p.caption} className={i % 3 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'} />
          </div>
        ))}
      </div>
    </div>
  );
}
