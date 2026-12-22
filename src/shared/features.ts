/**
 * Switches. Pages that are not in the developer brief's menu are kept in the code but
 * hidden: while a flag is false the page has no route (its URL shows "page not found")
 * and no links point to it. Set a flag to true to bring the page back.
 */
export const features = {
  /** Brief §7: Placements is described as placement *preparation / assistance* only. */
  placementsPage: false,
  lifePage: false,
  blog: false,
  /** Online certificate check (needs a backend before it can really verify anything). */
  verifyCertificate: false,
  corporateTrainingPage: false,
  /** "Which track fits you?" quiz on the Programs page. */
  quiz: false,
  /**
   * The 8 SAMPLE courses in data/programs.ts. Brief §3.7: no course may be published
   * until it is confirmed, so they stay hidden ("course list coming soon") until the
   * real catalogue replaces them. Turn on only to preview the course page layout.
   */
  samplePrograms: false,
} as const;
