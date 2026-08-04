// Global Lenis instance accessor — set by LenisProvider, read by nav + back-to-top
// Using a loose type so this file has no runtime dependency on the lenis package
type LenisLike = {
  scrollTo: (target: string | number | HTMLElement, opts?: Record<string, unknown>) => void;
  raf: (time: number) => void;
  destroy: () => void;
};

let instance: LenisLike | null = null;

export function getLenis(): LenisLike | null {
  return instance;
}

export function setLenis(l: LenisLike | null): void {
  instance = l;
}
