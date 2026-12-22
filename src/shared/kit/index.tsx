import { createContext, useContext, type ComponentType, type ReactNode } from 'react';
import type { FormKit } from '../components/forms/kit';

/**
 * A "design kit" = everything that makes a design look like itself.
 * Shared pages (src/shared/pages) are written once and read the kit of the design
 * they are rendered in, so Designs A, B and C share content and behaviour but not looks.
 */
export type Tokens = {
  /** heading font family */
  display: string;
  h1: string;
  h2: string;
  h3: string;
  eyebrow: string;
  lead: string;
  body: string;
  muted: string;
  /** coloured / gradient accent text */
  accent: string;
  /** base text colour for strong text */
  strong: string;
  card: string;
  /** a highlighted card (e.g. the recommended option) */
  cardFeature: string;
  iconBadge: string;
  chip: string;
  chipOn: string;
  /** small tool / technology label */
  toolChip: string;
  /** small "sample" / "placeholder" badge */
  tag: string;
  link: string;
  divider: string;
  /** big step numbers */
  stepNum: string;
  /** default section background (page background) */
  section: string;
  /** alternate section background */
  sectionAlt: string;
  /** dark band (navy in A/C, deeper glow in B) */
  sectionDark: string;
  /** heading/text colours inside sectionDark */
  onDarkH: string;
  onDarkBody: string;
  /** photo placeholder tile */
  photo: string;
  /** focus ring etc. */
  ring: string;
};

export type ButtonProps = { href: string; children: ReactNode; variant?: 'primary' | 'secondary' | 'onDark'; className?: string };
export type PageHeroProps = {
  crumbs: Array<{ label: string; to?: string }>;
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
};

export type DesignKit = {
  id: 'a' | 'b' | 'c';
  /** route root: '' (A), '/design-b', '/design-c' */
  base: string;
  /** whole site is on a dark background (Design B) */
  dark?: boolean;
  t: Tokens;
  form: FormKit;
  Button: ComponentType<ButtonProps>;
  PageHero: ComponentType<PageHeroProps>;
  Journey: ComponentType<{ title?: ReactNode; eyebrow?: string; id?: string }>;
  CtaBand: ComponentType<{ title?: ReactNode; text?: string; children?: ReactNode }>;
};

const KitContext = createContext<DesignKit | null>(null);

export function KitProvider({ kit, children }: { kit: DesignKit; children: ReactNode }) {
  return <KitContext.Provider value={kit}>{children}</KitContext.Provider>;
}

export function useKit() {
  const kit = useContext(KitContext);
  if (!kit) throw new Error('useKit() must be used inside a design Shell');
  return kit;
}

/** Link helper bound to the current design: to('/contact') → '/design-b/contact'. */
export function useTo() {
  const { base } = useKit();
  return (path = '/') => {
    if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
    if (!path || path === '/') return base || '/';
    return `${base}${path.startsWith('/') ? path : `/${path}`}`;
  };
}
