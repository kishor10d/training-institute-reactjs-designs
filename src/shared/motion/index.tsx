import { Fragment, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';
import './motion.css';
import './themes.css';

/* --------------------------------------------------------------------------
   Small, dependency-free motion helpers shared by all designs.
   Styles: ./motion.css · colours: ./themes.css (theme class set by each Shell).
   -------------------------------------------------------------------------- */

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** CSS custom property for animation delays. */
export const delay = (ms: number | string): CSSProperties => ({ ['--d' as string]: typeof ms === 'number' ? `${ms}ms` : ms });

/** true once the element has scrolled into view (stays true). */
export function useInView<T extends Element>(options: IntersectionObserverInit = { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, inView] as const;
}

/** Fades + slides + un-blurs its content when it scrolls into view. */
export function Reveal({
  as: Tag = 'div',
  children,
  delay: d = 0,
  variant,
  className = '',
  style,
}: {
  as?: ElementType;
  children: ReactNode;
  delay?: number;
  variant?: 'scale' | 'left' | 'right';
  className?: string;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={`fx-reveal ${className}`} data-shown={inView} data-variant={variant} style={{ ...style, ...delay(d) }}>
      {children}
    </Tag>
  );
}

/** Metallic text with a moving light sweep (`light` = for dark backgrounds). */
export function Metal({ children, light = false, className = '' }: { children: ReactNode; light?: boolean; className?: string }) {
  return <span className={`${light ? 'fx-metal-light' : 'fx-metal'} ${className}`}>{children}</span>;
}

/** Renders a sentence with its last `words` words in metallic shine. */
export function MetalTail({ text, words = 3, light = false }: { text: string; words?: number; light?: boolean }) {
  const parts = text.split(' ');
  const head = parts.slice(0, Math.max(parts.length - words, 0)).join(' ');
  const tail = parts.slice(-words).join(' ');
  return (
    <>
      {head}
      {head ? ' ' : ''}
      <span className={light ? 'fx-metal-light' : 'fx-metal'}>{tail}</span>
    </>
  );
}

/**
 * Splits text into words that blur-in one after another.
 * `start` = delay before the first word, `step` = delay between words (ms).
 */
export function WordReveal({ text, start = 0, step = 70, wordClassName = '' }: { text: string; start?: number; step?: number; wordClassName?: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className={`fx-word ${wordClassName}`} style={delay(start + i * step)}>
            {w}
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </>
  );
}

/** One word/phrase that enters with the headline words (keeps a gradient/metal span intact). */
export function WordBlock({ children, at, className = '' }: { children: ReactNode; at: number; className?: string }) {
  return (
    <span className={`fx-word ${className}`} style={delay(at)}>
      {children}
    </span>
  );
}

/** Deterministic pseudo-random particles (same positions on every render). */
export function Particles({ count = 14 }: { count?: number }) {
  const dots = Array.from({ length: count }, (_, i) => {
    const r = (n: number) => ((Math.sin(i * 9301 + n * 49297) * 233280) % 1 + 1) % 1;
    return { left: `${(r(1) * 100).toFixed(2)}%`, top: `${(r(2) * 90 + 5).toFixed(2)}%`, size: 2 + Math.round(r(3) * 3), delay: `${(r(4) * 6).toFixed(2)}s` };
  });
  return (
    <>
      {dots.map((d, i) => (
        <span key={i} className="fx-particle" style={{ left: d.left, top: d.top, width: d.size, height: d.size, ...delay(d.delay) }} />
      ))}
    </>
  );
}

/** Pulsing "live" dot. */
export function PingDot({ className = '', colorClass = 'bg-[var(--fx-accent)]' }: { className?: string; colorClass?: string }) {
  return (
    <span className={`relative inline-flex h-2 w-2 ${className}`}>
      <span className={`absolute inline-flex h-full w-full motion-safe:animate-ping motion-reduce:hidden rounded-full opacity-60 ${colorClass}`} />
      <span className={`relative inline-flex h-2 w-2 rounded-full ${colorClass}`} />
    </span>
  );
}

/** Animated "scroll down" mouse. */
export function ScrollMouse({ className = 'border-white/30' }: { className?: string }) {
  return (
    <div className={`mx-auto flex h-9 w-6 justify-center rounded-full border-2 pt-1.5 ${className}`} aria-hidden>
      <span className="fx-mouse-dot h-2 w-1 rounded-full" />
    </div>
  );
}

/** Infinite horizontal marquee; duplicates children for a seamless loop. Pauses on hover. */
export function Marquee({ children, reverse = false, duration = 40, gap = 'gap-5' }: { children: ReactNode; reverse?: boolean; duration?: number; gap?: string }) {
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className={`fx-marquee flex w-max ${gap}`} data-reverse={reverse} style={{ animationDuration: `${duration}s` }}>
        <div className={`flex ${gap}`}>{children}</div>
        <div className={`flex ${gap}`} aria-hidden>{children}</div>
      </div>
    </div>
  );
}

/** Glowing beams + flowing dashed lines for dark sections. */
export function FlowLines() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <span className="fx-beam left-0 top-[22%] w-[38%]" />
      <span className="fx-beam left-0 top-[64%] w-[30%]" style={{ ...delay('-6s'), animationDuration: '18s' }} />
      <span className="fx-beam left-0 top-[86%] w-[26%]" style={{ ...delay('-10s'), animationDuration: '16s' }} />
      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 1200 600" preserveAspectRatio="none">
        <g fill="none" strokeWidth="1">
          <path className="fx-flow" d="M0 140 C 220 80, 360 220, 600 150 S 980 60, 1200 130" />
          <path className="fx-flow" style={{ animationDuration: '24s' }} d="M0 420 C 260 360, 420 500, 640 430 S 1000 340, 1200 420" />
          <path className="fx-flow" style={{ animationDuration: '30s', animationDirection: 'reverse' }} d="M0 290 C 300 250, 520 330, 760 280 S 1050 240, 1200 280" />
        </g>
        <g>
          {[[120, 108], [600, 150], [980, 88], [300, 455], [880, 380], [760, 280]].map(([cx, cy], i) => (
            <circle key={i} className="fx-node" cx={cx} cy={cy} r="3" style={delay(`${i * 0.6}s`)} />
          ))}
        </g>
      </svg>
    </div>
  );
}

/**
 * Pinned scroll scene: while the visitor scrolls through it, each item flies in from
 * the distance (blurred → sharp) one at a time, then all of them settle into a word cloud.
 */
export function ChallengeScene({ items, heading, light = false }: { items: readonly string[]; heading: ReactNode; light?: boolean }) {
  const outer = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = outer.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const progress = Math.min(Math.max(-rect.top / Math.max(total, 1), 0), 1);
      // last slot = word cloud
      setActive(Math.min(Math.floor(progress * (items.length + 1)), items.length) - (rect.top > 0 ? 1 : 0));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items.length, reduced]);

  const showCloud = reduced || active >= items.length;
  const sizes = ['text-2xl md:text-4xl', 'text-base md:text-xl', 'text-lg md:text-2xl', 'text-sm md:text-lg', 'text-xl md:text-3xl'];

  return (
    <div ref={outer} className="relative" style={{ height: reduced ? 'auto' : `${(items.length + 2) * 42}vh` }}>
      <div className={`${reduced ? '' : 'sticky top-16 md:top-20'} flex min-h-[calc(100vh-5rem)] flex-col justify-center overflow-hidden py-16`}>
        <div className="mx-auto max-w-3xl px-5 text-center">{heading}</div>

        <div className="fx-fly-stage relative mx-auto mt-10 grid h-48 w-full max-w-5xl place-items-center px-5 md:h-64">
          {!showCloud &&
            items.map((t, i) => (
              <p key={t} className="fx-fly absolute text-center text-3xl font-extrabold tracking-tight md:text-6xl" data-state={i === active ? 'active' : i < active ? 'past' : 'upcoming'}>
                <Metal light={light}>{t}</Metal>
              </p>
            ))}

          <div className="fx-cloud absolute inset-0 flex flex-wrap content-center items-center justify-center gap-x-6 gap-y-3 px-2" data-shown={showCloud} aria-hidden={!showCloud}>
            {items.map((t, i) => (
              <span key={t} className={`fx-cloud-word font-extrabold uppercase tracking-tight ${sizes[i % sizes.length]} ${i % 3 === 0 ? '' : 'fx-cloud-muted'}`} style={delay(i * 60)}>
                {i % 3 === 0 ? <Metal light={light}>{t}</Metal> : t}
              </span>
            ))}
          </div>
        </div>

        {!reduced && (
          <div className="mt-6 flex justify-center gap-1.5" aria-hidden>
            {items.map((t, i) => (
              <span
                key={t}
                className={`fx-progress h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-6' : 'w-1.5'}`}
                data-state={i === active ? 'active' : i < active || showCloud ? 'past' : 'upcoming'}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Auto-reveal: every direct child of an element with `data-stagger` fades/slides in
 * one after another when it scrolls into view. Watches the DOM, so new content works
 * without extra code — just add `data-stagger` to a grid or list.
 */
export function useStaggerReveal(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion() || typeof IntersectionObserver === 'undefined';
    const io = reduced
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (e.isIntersecting) {
                e.target.setAttribute('data-shown', 'true');
                io?.unobserve(e.target);
              }
            }
          },
          { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
        );
    const scan = () => {
      el.querySelectorAll<HTMLElement>('[data-stagger] > *:not([data-stagger-done])').forEach((child) => {
        child.setAttribute('data-stagger-done', '');
        const idx = Array.prototype.indexOf.call(child.parentElement?.children ?? [], child);
        child.style.setProperty('--d', `${(idx % 4) * 100}ms`);
        child.classList.add('fx-reveal');
        if (io) io.observe(child);
        else child.setAttribute('data-shown', 'true');
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(el, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io?.disconnect();
    };
  }, [root]);
}

/**
 * 0 → 1 as the element travels through the viewport (0 when its top reaches `start`
 * of the screen height, 1 when its bottom reaches `end`). Always 1 with reduced motion.
 */
export function useScrollProgress<T extends Element>(start = 0.85, end = 0.55) {
  const ref = useRef<T>(null);
  const [p, setP] = useState(() => (prefersReducedMotion() ? 1 : 0));
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const from = vh * start;
      const to = vh * end - r.height;
      setP(Math.min(Math.max((from - r.top) / Math.max(from - to, 1), 0), 1));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [start, end]);
  return [ref, p] as const;
}

/** SVG <path> that is drawn up to `progress` (0–1). Use with useScrollProgress. */
export function DrawPath({ d, progress, ...rest }: { d: string; progress: number } & React.SVGProps<SVGPathElement>) {
  return <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - progress} {...rest} />;
}
