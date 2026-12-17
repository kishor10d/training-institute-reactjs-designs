/**
 * The client's CampusNexus logo (source: /branding/CampusNexus Logo.png, cut out of its
 * white background). Images in /public/brand (200px tall):
 *   cn-logo(-light).webp          full logo with the tagline bar
 *   cn-logo-compact(-light).webp  logo without the tagline bar (headers)
 * "-light" = navy text turned white for dark backgrounds; the mark is unchanged.
 */
export function BrandLogo({ onDark = false, full = false, className = 'h-11' }: { onDark?: boolean; full?: boolean; className?: string }) {
  const file = `cn-logo${full ? '' : '-compact'}${onDark ? '-light' : ''}.webp`;
  const w = full ? 705 : 910;
  return (
    <img
      src={`/brand/${file}`}
      alt={full ? 'CampusNexus — From Campus to Corporate' : 'CampusNexus'}
      width={w}
      height={200}
      decoding="async"
      draggable={false}
      className={`w-auto select-none ${className}`}
    />
  );
}
