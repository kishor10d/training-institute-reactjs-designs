import { lazy, Suspense, useEffect, type ComponentType, type ReactNode } from 'react';
import { createBrowserRouter, Navigate, Outlet, ScrollRestoration, useLocation, useParams, type RouteObject } from 'react-router';
import { Seo } from '@/shared/components/Seo';
import { DesignSwitcher } from '@/shared/components/DesignSwitcher';
import { about, colleges, corporateTraining, getPost, hire, internships, placements } from '@/shared/data/content';
import { upcomingPages } from '@/shared/data/nav';
import { getProgram } from '@/shared/data/programs';
import { site } from '@/shared/data/site';
import * as P from '@/shared/pages';
import * as DesignA from '@/designs/a';

/** What every design exports (src/designs/<id>/index.ts). */
type DesignModule = { Shell: ComponentType<{ children: ReactNode }>; HomePage: ComponentType };

const scrollBehavior = (): ScrollBehavior => (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

/**
 * #targets: a link to /page#id scrolls there after render; same-page "#id" links scroll smoothly.
 * (No page-wide `scroll-behavior: smooth` — it would animate the Back button's scroll restoration.)
 */
function useHashScroll() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' }));
  }, [hash, pathname]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const id = a?.getAttribute('href')?.slice(1);
      const el = id ? document.getElementById(decodeURIComponent(id)) : null;
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      history.replaceState(history.state, '', `#${id}`);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

const page = (title: string | undefined, description: string | undefined, el: ReactNode) => (
  <>
    <Seo title={title} description={description} />
    {el}
  </>
);

/** All routes of one design under `base` ('' = site root). B and C load on demand. */
function designRoutes(base: string, source: DesignModule | (() => Promise<DesignModule>)): RouteObject {
  const D: DesignModule =
    typeof source !== 'function'
      ? source
      : {
          Shell: lazy(() => source().then((m) => ({ default: m.Shell }))),
          HomePage: lazy(() => source().then((m) => ({ default: m.HomePage }))),
        };

  function Layout() {
    useHashScroll();
    return (
      <Suspense fallback={<div className="min-h-screen" />}>
        <D.Shell>
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Outlet />
          </Suspense>
        </D.Shell>
        <DesignSwitcher />
        {/* key by path: a fresh page load starts at the top; Back restores the position */}
        <ScrollRestoration getKey={(loc) => loc.pathname} />
      </Suspense>
    );
  }
  const NotFound = () => page('Page not found', undefined, <P.NotFoundPage />);
  function ProgramRoute() {
    const program = getProgram(useParams().slug ?? '');
    return program ? page(program.name, program.summary, <P.ProgramPage program={program} />) : <NotFound />;
  }
  function PostRoute() {
    const slug = useParams().slug ?? '';
    const post = getPost(slug);
    return post ? page(post.title, post.excerpt, <P.PostPage slug={slug} />) : <NotFound />;
  }

  return {
    path: base || '/',
    element: <Layout />,
    children: [
      { index: true, element: <><Seo title={`${site.name} — ${site.tagline}`} absoluteTitle /><D.HomePage /></> },
      { path: 'about', element: page('About us', about.lead, <P.AboutPage />) },
      { path: 'programs', element: page('Programs', 'Industry-designed programs with live projects, certificates and placement support.', <P.ProgramsPage />) },
      { path: 'programs/:slug', element: <ProgramRoute /> },
      { path: 'internships', element: page('Internships', internships.intro, <P.InternshipsPage />) },
      { path: 'placements', element: page('Placements', placements.intro, <P.PlacementsPage />) },
      { path: 'colleges', element: page('For colleges', colleges.intro, <P.CollegesPage />) },
      { path: 'hire', element: page('Hire talent', hire.intro, <P.HirePage />) },
      { path: 'corporate-training', element: page('Corporate training', corporateTraining.intro, <P.CorporateTrainingPage />) },
      { path: 'life', element: page('Life at CampusNexus', undefined, <P.LifePage />) },
      { path: 'faq', element: page('FAQ', undefined, <P.FaqPage />) },
      { path: 'verify', element: page('Verify certificate', undefined, <P.VerifyPage />) },
      { path: 'blog', element: page('Blog', undefined, <P.BlogPage />) },
      { path: 'blog/:slug', element: <PostRoute /> },
      { path: 'contact', element: page('Contact us', undefined, <P.ContactPage />) },
      { path: 'privacy', element: page(upcomingPages.privacy.title, upcomingPages.privacy.summary, <P.ComingSoonPage {...upcomingPages.privacy} />) },
      { path: 'terms', element: page(upcomingPages.terms.title, upcomingPages.terms.summary, <P.ComingSoonPage {...upcomingPages.terms} />) },
      { path: '*', element: <NotFound /> },
    ],
  };
}

export const router = createBrowserRouter([
  designRoutes('', DesignA),
  designRoutes('/design-b', () => import('@/designs/b')),
  designRoutes('/design-c', () => import('@/designs/c')),
  { path: '/home', element: <Navigate to="/" replace /> },
]);
