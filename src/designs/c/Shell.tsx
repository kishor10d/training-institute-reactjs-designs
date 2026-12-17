import { useRef, type ReactNode } from 'react';
import { KitProvider } from '@/shared/kit';
import { useStaggerReveal } from '@/shared/motion';
import { FooterA, HeaderA } from '../a/chrome';
import { kitC } from './kit';

const kit = { ...kitC, base: '/design-c' };

/** Design C — Hybrid (A's light site + B's orbit hero, flight plan and dark page headers). */
export function Shell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  useStaggerReveal(mainRef);
  return (
    <KitProvider kit={kit}>
      <div className="fx-theme-c min-h-screen overflow-x-clip bg-cn-paper font-inter text-slate-600 selection:bg-cn-amber/40">
        <HeaderA />
        <main ref={mainRef}>{children}</main>
        <FooterA />
      </div>
    </KitProvider>
  );
}
