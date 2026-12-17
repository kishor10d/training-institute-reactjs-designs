import { useRef, type ReactNode } from 'react';
import { KitProvider } from '@/shared/kit';
import { useStaggerReveal } from '@/shared/motion';
import { FooterB, HeaderB } from './chrome';
import { kitB } from './kit';

const kit = { ...kitB, base: '/design-b' };

/** Design B — Launchpad (dark navy space). */
export function Shell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  useStaggerReveal(mainRef);
  return (
    <KitProvider kit={kit}>
      <div className="fx-theme-b min-h-screen overflow-x-clip bg-cn-deep font-inter text-slate-300 selection:bg-cn-sky/40 selection:text-white">
        <HeaderB />
        <main ref={mainRef}>{children}</main>
        <FooterB />
      </div>
    </KitProvider>
  );
}
