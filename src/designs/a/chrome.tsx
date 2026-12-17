import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from '@/shared/components/BrandLogo';
import { footerGroups, navGroups } from '@/shared/data/nav';
import { phoneHref, site } from '@/shared/data/site';
import { useTo } from '@/shared/kit';

/** Close-on-navigate + lock scroll + Esc for a mobile menu. */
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

export function HeaderA() {
  const to = useTo();
  const [open, setOpen] = useMobileMenu();
  return (
    <>
      {/* announcement bar */}
      <div className="bg-cn-navy text-[13px] text-white/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 md:px-8">
          <span className="flex min-w-0 items-center gap-2 truncate">
            <span className="h-2 w-2 shrink-0 rounded-full bg-cn-amber motion-safe:animate-pulse" />
            <span className="hidden sm:inline">Admissions open for the next batch —</span>
            <Link to={to('/contact#counselling')} className="font-semibold text-cn-amber underline-offset-2 hover:underline">
              book a free counselling call
            </Link>
          </span>
          <span className="hidden shrink-0 gap-6 md:flex">
            {site.phone && (
              <a href={phoneHref} className="flex items-center gap-1.5 hover:text-white">
                <Phone size={13} /> {site.phone}
              </a>
            )}
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail size={13} /> {site.email}
            </a>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
          <Link to={to('/')} aria-label="CampusNexus home" className="shrink-0 transition-transform duration-500 hover:scale-[1.03]">
            <BrandLogo className="h-9 md:h-11" />
          </Link>
          <nav className="hidden items-center gap-1 text-[15px] font-medium text-cn-ink lg:flex" aria-label="Main">
            {navGroups.map((g) => (
              <div key={g.label} className="group relative">
                <button className="flex items-center gap-1 rounded-full px-4 py-2 transition group-hover:bg-cn-sky/10 group-hover:text-cn-blue">
                  {g.label} <ChevronDown size={15} className="transition-transform duration-300 group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-1/2 top-full w-[340px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-300/50">
                    {g.items.map((i) => (
                      <Link key={i.label} to={to(i.path)} className="group/i block rounded-2xl px-4 py-3 transition hover:bg-cn-paper">
                        <div className="flex items-center justify-between font-semibold text-cn-ink group-hover/i:text-cn-blue">
                          {i.label} <ArrowUpRight size={14} className="text-slate-300 group-hover/i:text-cn-orange" />
                        </div>
                        {i.description && <div className="mt-0.5 line-clamp-1 text-xs text-slate-500">{i.description}</div>}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <Link to={to('/contact')} className="rounded-full px-4 py-2 transition hover:bg-cn-sky/10 hover:text-cn-blue">
              Contact
            </Link>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <Link to={to('/verify')} className="hidden text-sm font-semibold text-cn-blue xl:inline">
              Verify certificate
            </Link>
            <Link
              to={to('/contact#counselling')}
              className="fx-btn-shine hidden rounded-full bg-gradient-to-r from-cn-orange to-cn-amber px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 sm:inline-flex"
            >
              Book free counselling
            </Link>
            <button onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-cn-navy lg:hidden" aria-label="Open menu" aria-expanded={open}>
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-white p-5" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between">
            <BrandLogo className="h-9" />
            <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-cn-navy" aria-label="Close menu">
              <X size={20} />
            </button>
          </div>
          <Link to={to('/')} className="mt-8 block font-poppins text-xl font-semibold text-cn-ink">
            Home
          </Link>
          {navGroups.map((g) => (
            <div key={g.label} className="mt-7">
              <div className="text-xs font-bold uppercase tracking-[.22em] text-cn-blue">{g.label}</div>
              {g.items.map((i) => (
                <Link key={i.label} to={to(i.path)} className="block py-2 font-medium text-cn-ink">
                  {i.label}
                </Link>
              ))}
            </div>
          ))}
          <Link to={to('/contact')} className="mt-7 block font-poppins text-xl font-semibold text-cn-ink">
            Contact
          </Link>
          <Link to={to('/contact#counselling')} className="mt-8 block rounded-full bg-gradient-to-r from-cn-orange to-cn-amber py-4 text-center font-semibold text-white">
            Book free counselling
          </Link>
        </div>
      )}
    </>
  );
}

export function FooterA() {
  const to = useTo();
  return (
    <footer className="relative overflow-hidden bg-cn-navy text-sm text-white/70">
      <div className="fx-stars absolute inset-0 opacity-30" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <BrandLogo onDark full className="h-24" />
          <p className="mt-5 max-w-xs">{site.description}</p>
          {site.socials.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
        {footerGroups.map((g) => (
          <div key={g.label} className="md:col-span-2">
            <div className="font-poppins font-semibold text-white">{g.label}</div>
            <ul className="mt-4 space-y-2">
              {g.items.map((i) => (
                <li key={i.label}>
                  <Link to={to(i.path)} className="transition hover:text-white">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="md:col-span-2">
          <div className="font-poppins font-semibold text-white">Get in touch</div>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={`mailto:${site.email}`} className="break-words hover:text-white">
                {site.email}
              </a>
            </li>
            {site.phone && (
              <li>
                <a href={phoneHref} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
            )}
            <li>{site.address || site.addressPlaceholder}</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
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
