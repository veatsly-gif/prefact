export const THUMB_MIN_SCALE = 0.64;

export const GLASS_DUR = {
  MINIMIZE: 155,
  HOLD: 75,
  SLIDE: 275,
  GROW: 295,
} as const;

export type GlassBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function px(n: number): string {
  return `${Math.round(n * 100) / 100}px`;
}

function boxKeyframe(
  b: GlassBox,
  scale: number,
): {
  left: string;
  top: string;
  width: string;
  height: string;
  transform: string;
} {
  return {
    left: px(b.left),
    top: px(b.top),
    width: px(b.width),
    height: px(b.height),
    transform: `scale(${scale})`,
  };
}

export async function playEqualSegmentThumbSequence(
  thumb: HTMLElement,
  p0: number,
  p1: number,
  signal: AbortSignal,
): Promise<void> {
  const t = (x: number, s: number) =>
    `translate3d(${x}px,0,0) scale(${s})`;

  const kf = (a: [number, number], b: [number, number]) => [
    { transform: t(a[0], a[1]) },
    { transform: t(b[0], b[1]) },
  ];

  const setFinal = () => {
    thumb.style.transform = t(p1, 1);
  };

  const a1 = thumb.animate(
    kf([p0, 1], [p0, THUMB_MIN_SCALE]),
    {
      duration: GLASS_DUR.MINIMIZE,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      fill: 'forwards',
    },
  );
  await a1.finished;
  if (signal.aborted) return;
  await wait(GLASS_DUR.HOLD);
  if (signal.aborted) return;
  const a2 = thumb.animate(
    kf([p0, THUMB_MIN_SCALE], [p1, THUMB_MIN_SCALE]),
    {
      duration: GLASS_DUR.SLIDE,
      easing: 'cubic-bezier(0.45, 0, 0.2, 1)',
      fill: 'forwards',
    },
  );
  await a2.finished;
  if (signal.aborted) return;
  const a3 = thumb.animate(
    [
      { transform: t(p1, THUMB_MIN_SCALE) },
      { transform: t(p1, 1.06) },
      { transform: t(p1, 1) },
    ],
    {
      duration: GLASS_DUR.GROW,
      easing: 'cubic-bezier(0.34, 1.1, 0.64, 1)',
      fill: 'forwards',
    },
  );
  await a3.finished;
  if (signal.aborted) return;
  setFinal();
}

export function applyGlassTabBox(
  el: HTMLElement,
  b: GlassBox,
  scale: number = 1,
): void {
  const s = el.style;
  s.left = px(b.left);
  s.top = px(b.top);
  s.width = px(b.width);
  s.height = px(b.height);
  s.transform = scale === 1 ? 'none' : `scale(${scale})`;
  s.transformOrigin = 'center';
}

export async function playBoxTabSequence(
  thumb: HTMLElement,
  from: GlassBox,
  to: GlassBox,
  signal: AbortSignal,
): Promise<void> {
  thumb.style.transformOrigin = 'center';
  const a1 = thumb.animate(
    [boxKeyframe(from, 1), boxKeyframe(from, THUMB_MIN_SCALE)],
    {
      duration: GLASS_DUR.MINIMIZE,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      fill: 'forwards',
    },
  );
  await a1.finished;
  if (signal.aborted) return;
  await wait(GLASS_DUR.HOLD);
  if (signal.aborted) return;
  const a2 = thumb.animate(
    [boxKeyframe(from, THUMB_MIN_SCALE), boxKeyframe(to, THUMB_MIN_SCALE)],
    {
      duration: GLASS_DUR.SLIDE,
      easing: 'cubic-bezier(0.45, 0, 0.2, 1)',
      fill: 'forwards',
    },
  );
  await a2.finished;
  if (signal.aborted) return;
  const a3 = thumb.animate(
    [
      boxKeyframe(to, THUMB_MIN_SCALE),
      boxKeyframe(to, 1.06),
      boxKeyframe(to, 1),
    ],
    {
      duration: GLASS_DUR.GROW,
      easing: 'cubic-bezier(0.34, 1.1, 0.64, 1)',
      fill: 'forwards',
    },
  );
  await a3.finished;
  if (signal.aborted) return;
  applyGlassTabBox(thumb, to, 1);
}

export function measureRelToNav(
  nav: HTMLElement,
  button: HTMLElement,
): GlassBox {
  const n = nav.getBoundingClientRect();
  const b = button.getBoundingClientRect();
  return {
    left: b.left - n.left,
    top: b.top - n.top,
    width: b.width,
    height: b.height,
  };
}
