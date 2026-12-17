import { useRef, type ReactNode } from 'react';
import { KitProvider } from '@/shared/kit';
import { useStaggerReveal } from '@/shared/motion';
import { FooterA, HeaderA } from './chrome';
import { kitA } from './kit';

const kit = { ...kitA, base: '' };

/** Design A — Bright Bridge (live site at "/"). */
export function Shell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  useStaggerReveal(mainRef);
  return (
    <KitProvider kit={kit}>
      <div className="fx-theme-a min-h-screen overflow-x-clip bg-cn-paper font-inter text-slate-600 selection:bg-cn-amber/40">
        <HeaderA />
        <main ref={mainRef}>{children}</main>
        <FooterA />
      </div>
    </KitProvider>
  );
}
