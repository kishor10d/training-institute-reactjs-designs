import { useRef, type ReactNode } from 'react';
import { KitProvider } from '@/shared/kit';
import { useStaggerReveal } from '@/shared/motion';
import { Footer, Header } from './chrome';
import { kitB } from './kit';

/** Site frame: dark "Launchpad" look (Design B, chosen by the client). */
export function Shell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  useStaggerReveal(mainRef);
  return (
    <KitProvider kit={kitB}>
      <div className="fx-theme-b min-h-screen overflow-x-clip bg-cn-deep font-inter text-slate-300 selection:bg-cn-sky/40 selection:text-white">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-cn-deep">
          Skip to content
        </a>
        <Header />
        <main id="main" ref={mainRef}>
          {children}
        </main>
        <Footer />
      </div>
    </KitProvider>
  );
}
