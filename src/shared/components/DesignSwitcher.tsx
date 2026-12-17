import { Link, useLocation } from 'react-router';
import { designs, splitDesignPath } from '../data/designs';
import { features } from '../features';

/** Floating bar for the client review: switch designs while staying on the same page. */
export function DesignSwitcher() {
  const { pathname, search, hash } = useLocation();
  if (!features.designSwitcher) return null;
  const { design: current, rest } = splitDesignPath(pathname);
  return (
    <nav aria-label="Design versions" className="fixed bottom-4 left-4 z-[100] print:hidden">
      <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white/95 p-1 font-inter text-xs shadow-2xl shadow-black/25 backdrop-blur">
        <span className="hidden px-3 py-2 font-semibold text-neutral-500 sm:inline">Design</span>
        {designs.map((d) => (
          <Link
            key={d.id}
            to={`${d.base}${rest === '/' && d.base ? '' : rest}${search}${hash}`}
            aria-current={current.id === d.id ? 'page' : undefined}
            className={`rounded-full px-3 py-2 font-semibold transition ${current.id === d.id ? 'bg-[#0B2A6F] text-white' : 'text-neutral-600 hover:bg-neutral-100'}`}
          >
            <span className="sm:hidden">{d.id.toUpperCase()}</span>
            <span className="hidden sm:inline">{d.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
