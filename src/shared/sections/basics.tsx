import type { ReactNode } from 'react';
import { Camera } from 'lucide-react';
import { icons, type IconKey } from '@/shared/icons';
import { useKit } from '@/shared/kit';
import { Reveal } from '@/shared/motion';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-5 md:px-8 ${className}`}>{children}</div>;
}

/** A page section in the design's colours. tone: plain (page bg) · alt · dark band. */
export function Section({ tone = 'plain', id, className = '', children }: { tone?: 'plain' | 'alt' | 'dark'; id?: string; className?: string; children: ReactNode }) {
  const { t } = useKit();
  const bg = tone === 'alt' ? t.sectionAlt : tone === 'dark' ? t.sectionDark : t.section;
  return (
    <section id={id} className={`relative scroll-mt-24 overflow-hidden py-16 md:py-24 ${bg} ${className}`}>
      {children}
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  accent,
  intro,
  center = false,
  onDark = false,
  className = '',
}: {
  eyebrow?: string;
  title: ReactNode;
  accent?: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  onDark?: boolean;
  className?: string;
}) {
  const { t } = useKit();
  return (
    <Reveal className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <div className={t.eyebrow}>{eyebrow}</div>}
      <h2 className={`mt-3 ${t.h2} ${onDark ? t.onDarkH : ''}`}>
        {title}
        {accent && (
          <>
            {' '}
            <span className={t.accent}>{accent}</span>
          </>
        )}
      </h2>
      {intro && <p className={`mt-4 ${t.lead} ${onDark ? t.onDarkBody : ''}`}>{intro}</p>}
    </Reveal>
  );
}

export function IconBadge({ icon, className = '' }: { icon: IconKey; className?: string }) {
  const { t } = useKit();
  const Icon = icons[icon];
  return (
    <span className={`fx-icon grid h-12 w-12 shrink-0 place-items-center ${t.iconBadge} ${className}`}>
      <Icon size={22} />
    </span>
  );
}

/** Grid of icon + title + text cards. */
export function FeatureGrid({ items, cols = 3 }: { items: Array<{ title: string; text: string; icon: IconKey }>; cols?: 2 | 3 | 4 }) {
  const { t } = useKit();
  const grid = cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : cols === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
  return (
    <div className={`grid gap-5 ${grid}`}>
      {items.map((it, i) => (
        <Reveal key={it.title} delay={(i % cols) * 90}>
          <div className={`fx-lift fx-glow-border group h-full ${t.card}`}>
            <IconBadge icon={it.icon} />
            <h3 className={`mt-5 ${t.h3}`}>{it.title}</h3>
            <p className={`mt-2 ${t.body}`}>{it.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Numbered steps in a row (process). */
export function Steps({ steps }: { steps: Array<{ title: string; text: string }> }) {
  const { t } = useKit();
  return (
    <ol className={`grid gap-5 sm:grid-cols-2 ${steps.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 100} className={`h-full ${t.card}`}>
          <span className={t.stepNum}>0{i + 1}</span>
          <h3 className={`mt-3 ${t.h3}`}>{s.title}</h3>
          <p className={`mt-2 ${t.body}`}>{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/** "sample" / "placeholder" badge for content the client has not supplied yet. */
export function SampleTag({ children = 'Sample' }: { children?: ReactNode }) {
  const { t } = useKit();
  return <span className={t.tag}>{children}</span>;
}

/** A photo, or a placeholder tile until real photos are added. */
export function Photo({ src, caption, className = '' }: { src?: string; caption: string; className?: string }) {
  const { t } = useKit();
  return (
    <figure className={`group relative overflow-hidden rounded-[22px] ${className}`}>
      {src ? (
        <img src={src} alt={caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <div className={`relative flex h-full w-full flex-col items-center justify-center gap-2 ${t.photo}`}>
          <div className="fx-dot-pan absolute inset-0 opacity-50" aria-hidden />
          <Camera size={26} className="relative opacity-70" />
          <span className="relative text-[11px] font-semibold uppercase tracking-wider opacity-70">Photo coming soon</span>
        </div>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">{caption}</figcaption>
    </figure>
  );
}
