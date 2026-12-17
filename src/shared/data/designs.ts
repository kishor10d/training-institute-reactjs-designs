/** The three design proposals and where each lives. Design A is served at "/". */
export const designs = [
  { id: 'a', base: '', label: 'A · Bright' },
  { id: 'b', base: '/design-b', label: 'B · Launchpad' },
  { id: 'c', base: '/design-c', label: 'C · Hybrid' },
] as const;

export function splitDesignPath(pathname: string) {
  const alt = designs.find((d) => d.base && (pathname === d.base || pathname.startsWith(`${d.base}/`)));
  const design = alt ?? designs[0];
  return { design, rest: pathname.slice(design.base.length) || '/' };
}
