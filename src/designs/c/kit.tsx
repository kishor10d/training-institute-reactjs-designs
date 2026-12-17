import type { DesignKit } from '@/shared/kit';
import { kitA } from '../a/kit';
import { FlightPlan, SpaceHero } from '../b/kit';

/**
 * Design C — Hybrid: Design A's light tokens, buttons, forms and orange CTA band,
 * with Design B's starfield page headers and vertical "flight plan" journey.
 */
export const kitC: Omit<DesignKit, 'base'> = {
  ...kitA,
  id: 'c',
  PageHero: SpaceHero,
  Journey: ({ title, eyebrow }) => <FlightPlan light title={title} eyebrow={eyebrow} />,
};
