import { useLocation } from 'react-router';
import { site } from '../data/site';

/** Per-page <title> and meta tags (React 19 hoists them into <head>). */
export function Seo({ title, description, absoluteTitle = false }: { title?: string; description?: string; absoluteTitle?: boolean }) {
  const fullTitle = !title ? `${site.name} — ${site.tagline}` : absoluteTitle ? title : `${title} | ${site.name}`;
  const desc = description ?? site.description;
  const { pathname } = useLocation();
  const canonical = site.url ? `${site.url}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}` : '';
  return (
    <>
      {canonical && <link rel="canonical" href={canonical} />}
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
    </>
  );
}
