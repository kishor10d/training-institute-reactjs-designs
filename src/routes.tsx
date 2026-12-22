import { Suspense, useEffect, type ReactNode } from 'react';
import { createBrowserRouter, Navigate, Outlet, ScrollRestoration, useLocation, useParams, type RouteObject } from 'react-router';
import { Seo } from '@/shared/components/Seo';
import { about, colleges, corporateTraining, getPost, hire, internships, placements } from '@/shared/data/content';
import { policies } from '@/shared/data/nav';
import { getPillar, getPublishedProgram } from '@/shared/data/programs';
import { features } from '@/shared/features';
import * as P from '@/shared/pages';
import { Shell } from '@/site/Shell';
import { HomePage } from '@/site/HomePage';

const scrollBehavior = (): ScrollBehavior => (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

/**
 * #targets: a link to /page#id scrolls there after render; same-page "#id" links scroll smoothly.
 * (No page-wide `scroll-behavior: smooth` — it would animate the Back button's scroll restoration.)
 */
function useHashScroll() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (!hash) return;
    // after a short delay, so it wins over ScrollRestoration (which restores the last
    // position when a page is reloaded)
    const id = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    }, 60);
    return () => window.clearTimeout(id);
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

function Layout() {
  useHashScroll();
  return (
    <Shell>
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Outlet />
      </Suspense>
      {/* key by path: a fresh page load starts at the top; Back restores the position */}
      <ScrollRestoration getKey={(loc) => loc.pathname} />
    </Shell>
  );
}

const page = (title: string | undefined, description: string | undefined, el: ReactNode) => (
  <>
    <Seo title={title} description={description} />
    {el}
  </>
);
const NotFound = () => page('Page not found', undefined, <P.NotFoundPage />);

function ProgramRoute() {
  const program = getPublishedProgram(useParams().slug ?? '');
  return program ? page(program.name, program.summary, <P.ProgramPage program={program} />) : <NotFound />;
}
function PostRoute() {
  const slug = useParams().slug ?? '';
  const post = getPost(slug);
  return post ? page(post.title, post.excerpt, <P.PostPage slug={slug} />) : <NotFound />;
}
/** Old design-review links (/design-b/…, /design-c/…) → the same page on the live site. */
function DropDesignPrefix() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={`${pathname.replace(/^\/design-[abc]/, '') || '/'}${search}${hash}`} replace />;
}

/** Pages kept in the code but hidden by a flag in src/shared/features.ts. */
const optional = (on: boolean, routes: RouteObject[]) => (on ? routes : []);

const tech = getPillar('technical');
const aptitude = getPillar('aptitude');

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <><Seo /><HomePage /></> },
      { path: 'about', element: page('About Us', about.lead, <P.AboutPage />) },
      { path: 'programs', element: page('Programs', 'Technical training, internships and aptitude & employability training.', <P.ProgramsPage />) },
      { path: 'programs/technical-training', element: page(tech.label, tech.text, <P.TechnicalTrainingPage />) },
      { path: 'programs/aptitude-employability', element: page(aptitude.label, aptitude.text, <P.AptitudePage />) },
      { path: 'programs/:slug', element: <ProgramRoute /> },
      { path: 'internships', element: page('Internships', internships.intro, <P.InternshipsPage />) },
      { path: 'for-colleges', element: page('For Colleges', colleges.intro, <P.CollegesPage />) },
      { path: 'for-companies', element: page('For Companies', hire.intro, <P.HirePage />) },
      { path: 'trainers', element: page('Our Trainers', 'Learn from professionals who understand industry expectations.', <P.TrainersPage />) },
      { path: 'faq', element: page('FAQs', 'Answers about programs, assessments, certificates, internships and placement support.', <P.FaqPage />) },
      { path: 'contact', element: page('Contact Us', 'Enquire about a program, an institutional partnership or an industry collaboration.', <P.ContactPage />) },
      ...policies.map((p) => ({ path: p.slug, element: page(p.title, p.summary, <P.PolicyPage policy={p} />) })),

      // hidden pages (see features.ts)
      ...optional(features.placementsPage, [{ path: 'placements', element: page('Placement support', placements.intro, <P.PlacementsPage />) }]),
      ...optional(features.lifePage, [{ path: 'life', element: page('Life at CampusNexus', undefined, <P.LifePage />) }]),
      ...optional(features.blog, [
        { path: 'blog', element: page('Blog', undefined, <P.BlogPage />) },
        { path: 'blog/:slug', element: <PostRoute /> },
      ]),
      ...optional(features.verifyCertificate, [{ path: 'verify', element: page('Verify certificate', undefined, <P.VerifyPage />) }]),
      ...optional(features.corporateTrainingPage, [{ path: 'corporate-training', element: page('Corporate training', corporateTraining.intro, <P.CorporateTrainingPage />) }]),

      // old addresses
      { path: 'colleges', element: <Navigate to="/for-colleges" replace /> },
      { path: 'hire', element: <Navigate to="/for-companies" replace /> },
      { path: 'home', element: <Navigate to="/" replace /> },
      { path: 'design-a/*', element: <DropDesignPrefix /> },
      { path: 'design-b/*', element: <DropDesignPrefix /> },
      { path: 'design-c/*', element: <DropDesignPrefix /> },
      { path: 'design-b', element: <Navigate to="/" replace /> },
      { path: 'design-c', element: <Navigate to="/" replace /> },

      { path: '*', element: <NotFound /> },
    ],
  },
]);
