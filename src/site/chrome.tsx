import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/shared/components/BrandLogo';
import { about } from '@/shared/data/content';
import { footerGroups, mainNav } from '@/shared/data/nav';
import { parent, phoneHref, site } from '@/shared/data/site';

/** Mobile menu state: closes on navigation and on Escape, and locks page scroll while open. */
export function useMobileMenu() {
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  useEffect(() => setOpen(false), [pathname, search]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
  return [open, setOpen] as const;
}

/** Brief §2: the 8-item main navigation; enquiry stays visible on every screen size. */
export function Header() {
  const [open, setOpen] = useMobileMenu();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const navCls = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap rounded-full px-3 py-2 transition 2xl:px-4 ${isActive ? 'bg-white/10 text-white' : 'hover:bg-white/10 hover:text-white'}`;
  return (
    <>
      <header className={`sticky top-0 z-50 transition-colors duration-300 ${scrolled ? 'border-b border-white/10 bg-cn-deep/85 backdrop-blur-lg' : 'bg-cn-deep'}`}>
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-5 md:h-24 md:px-8">
          <Link to="/" aria-label="CampusNexus home" className="shrink-0">
            <BrandLogo onDark className="h-8 sm:h-9 md:h-11" />
          </Link>
          <nav className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/5 p-1.5 text-sm font-medium text-white/75 backdrop-blur xl:flex" aria-label="Main">
            {mainNav.map((i) => (
              <NavLink key={i.path} to={i.path} end={i.path === '/'} className={navCls}>
                {i.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              to="/contact"
              className="fx-btn-shine hidden rounded-full bg-gradient-to-r from-cn-orange to-cn-amber px-4 py-2.5 min-[340px]:inline-flex text-sm font-semibold text-white shadow-[0_0_30px_rgba(255,122,26,.45)] sm:px-5 sm:py-3"
            >
              Enquire<span className="hidden sm:inline">&nbsp;now</span>
            </Link>
            <button onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white xl:hidden" aria-label="Open menu" aria-expanded={open}>
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-cn-deep p-5 text-white" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="fx-stars pointer-events-none absolute inset-0 opacity-60" aria-hidden />
          <div className="relative flex items-center justify-between">
            <BrandLogo onDark className="h-9" />
            <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20" aria-label="Close menu">
              <X size={20} />
            </button>
          </div>
          <nav className="relative mt-8" aria-label="Menu">
            {mainNav.map((i) => (
              <NavLink
                key={i.path}
                to={i.path}
                end={i.path === '/'}
                className={({ isActive }) => `block border-b border-white/10 py-3.5 font-sora text-lg font-semibold ${isActive ? 'text-cn-amber' : 'text-white'}`}
              >
                {i.label}
              </NavLink>
            ))}
          </nav>
          <div className="relative mt-8 grid gap-3">
            <Link to="/contact" className="block rounded-full bg-gradient-to-r from-cn-orange to-cn-amber py-4 text-center font-semibold">
              Enquire now
            </Link>
            <Link to="/for-colleges#enquiry" className="block rounded-full border border-white/25 py-4 text-center font-semibold">
              Discuss Institutional Partnership
            </Link>
          </div>
          <div className="relative mt-6 space-y-1 text-center text-sm text-white/60">
            <a href={`mailto:${site.email}`} className="block">
              {site.email}
            </a>
            {site.phone && (
              <a href={phoneHref} className="block">
                {site.phone}
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/** Brief §5 + §3 sequence item 14: About, "A Venture of Xcel Tech", contact and policy links. */
export function Footer() {
  return (
    <footer className="relative bg-cn-deep text-sm text-white/60">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 px-5 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-12">
        <div className="md:col-span-2 lg:col-span-4">
          <BrandLogo onDark full className="h-24" />
          <p className="mt-5 max-w-sm">{about.lead} We connect academic learning with practical industry requirements.</p>
          <div className="mt-6 max-w-sm rounded-2xl border border-white/10 bg-white/[.03] p-4">
            <div className="text-xs font-bold uppercase tracking-[.2em] text-cn-amber">A Venture of {parent.name}</div>
            <div className="mt-1 font-sora font-semibold text-white">
              {parent.url ? (
                <a href={parent.url} target="_blank" rel="noopener noreferrer" className="hover:text-cn-sky">
                  {parent.name} — {parent.tagline}
                </a>
              ) : (
                <>
                  {parent.name} — {parent.tagline}
                </>
              )}
            </div>
          </div>
        </div>
        {footerGroups.map((g) => (
          <div key={g.label} className="lg:col-span-2">
            <div className="font-sora font-semibold text-white">{g.label}</div>
            <ul className="mt-4 space-y-2">
              {g.items.map((i) => (
                <li key={i.path}>
                  <Link to={i.path} className="transition hover:text-cn-sky">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="lg:col-span-2">
          <div className="font-sora font-semibold text-white">Contact</div>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={`mailto:${site.email}`} className="break-words hover:text-cn-sky">
                {site.email}
              </a>
            </li>
            {site.phone && (
              <li>
                <a href={phoneHref} className="hover:text-cn-sky">
                  {site.phone}
                </a>
              </li>
            )}
            <li>{site.address || site.addressPlaceholder}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-5 text-xs md:flex-row md:px-8">
          <span>
            © {site.copyrightYear} {site.name}. A venture of {parent.name}.
          </span>
          <span>{site.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
