import { site } from '../data/site';

/** Per-page <title> and meta tags (React 19 hoists them into <head>). */
export function Seo({ title, description, absoluteTitle = false }: { title?: string; description?: string; absoluteTitle?: boolean }) {
  const fullTitle = !title ? `${site.name} — ${site.tagline}` : absoluteTitle ? title : `${title} | ${site.name}`;
  const desc = description ?? site.description;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
    </>
  );
}
