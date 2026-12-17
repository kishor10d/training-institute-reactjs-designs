import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/shared/components/BrandLogo';
import { footerGroups, navGroups } from '@/shared/data/nav';
import { phoneHref, site } from '@/shared/data/site';
import { useTo } from '@/shared/kit';
import { useMobileMenu } from '../a/chrome';

/** Glass "mission control" nav pill; turns solid once you scroll. */
export function HeaderB() {
  const to = useTo();
  const [open, setOpen] = useMobileMenu();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <header className={`sticky top-0 z-50 transition-colors duration-300 ${scrolled ? 'border-b border-white/10 bg-cn-deep/85 backdrop-blur-lg' : 'bg-cn-deep'}`}>
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 md:h-24 md:px-8">
          <Link to={to('/')} aria-label="CampusNexus home" className="shrink-0">
            <BrandLogo onDark className="h-9 md:h-11" />
          </Link>
          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 text-sm font-medium text-white/80 backdrop-blur lg:flex" aria-label="Main">
            {navGroups.map((g) => (
              <div key={g.label} className="group relative">
                <button className="flex items-center gap-1 rounded-full px-4 py-2 transition group-hover:bg-white/10 group-hover:text-white">
                  {g.label} <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-1/2 top-full w-[340px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="rounded-3xl border border-white/10 bg-[#0A1640]/95 p-3 shadow-[0_30px_80px_rgba(0,0,0,.5)] backdrop-blur-xl">
                    {g.items.map((i) => (
                      <Link key={i.label} to={to(i.path)} className="group/i block rounded-2xl px-4 py-3 transition hover:bg-white/5">
                        <div className="flex items-center justify-between font-semibold text-white">
                          {i.label} <ArrowUpRight size={14} className="text-white/30 group-hover/i:text-cn-amber" />
                        </div>
                        {i.description && <div className="mt-0.5 line-clamp-1 text-xs text-slate-400">{i.description}</div>}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <Link to={to('/contact')} className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
              Contact
            </Link>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <Link
              to={to('/contact#counselling')}
              className="fx-btn-shine hidden rounded-full bg-gradient-to-r from-cn-orange to-cn-amber px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(255,122,26,.45)] sm:inline-flex"
            >
              Book counselling
            </Link>
            <button onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white lg:hidden" aria-label="Open menu" aria-expanded={open}>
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
          <div className="relative">
            <Link to={to('/')} className="mt-8 block font-sora text-xl font-semibold">
              Home
            </Link>
            {navGroups.map((g) => (
              <div key={g.label} className="mt-7">
                <div className="text-xs font-bold uppercase tracking-[.24em] text-cn-amber">{g.label}</div>
                {g.items.map((i) => (
                  <Link key={i.label} to={to(i.path)} className="block py-2 font-medium text-white/85">
                    {i.label}
                  </Link>
                ))}
              </div>
            ))}
            <Link to={to('/contact')} className="mt-7 block font-sora text-xl font-semibold">
              Contact
            </Link>
            <Link to={to('/contact#counselling')} className="mt-8 block rounded-full bg-gradient-to-r from-cn-orange to-cn-amber py-4 text-center font-semibold">
              Book free counselling
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export function FooterB() {
  const to = useTo();
  return (
    <footer className="relative bg-cn-deep text-sm text-white/60">
      <div className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 px-5 py-14 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <BrandLogo onDark full className="h-24" />
          <p className="mt-5 max-w-xs">{site.description}</p>
        </div>
        {footerGroups.map((g) => (
          <div key={g.label} className="md:col-span-2">
            <div className="font-sora font-semibold text-white">{g.label}</div>
            <ul className="mt-4 space-y-2">
              {g.items.map((i) => (
                <li key={i.label}>
                  <Link to={to(i.path)} className="transition hover:text-cn-sky">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="md:col-span-2">
          <div className="font-sora font-semibold text-white">Mission control</div>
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
            © {site.copyrightYear} {site.name}. {site.promise}
          </span>
          <span className="flex gap-4">
            <Link to={to('/terms')} className="hover:text-white">
              Terms
            </Link>
            <Link to={to('/privacy')} className="hover:text-white">
              Privacy
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
