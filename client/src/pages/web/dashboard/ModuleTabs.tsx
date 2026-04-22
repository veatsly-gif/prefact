import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import {
  applyGlassTabBox,
  measureRelToNav,
  playBoxTabSequence,
  prefersReducedMotion,
} from '@/lib/glassMotion';

export type DashboardModuleId =
  | 'spends'
  | 'tasks'
  | 'finance'
  | 'storage';

const MODULES: { id: DashboardModuleId; label: string }[] = [
  { id: 'spends', label: 'Spends control' },
  { id: 'tasks', label: 'Task tracker' },
  { id: 'finance', label: 'Finance plan' },
  { id: 'storage', label: 'Data storage' },
];

const GLASS_PILL_THUMB = cn(
  'pointer-events-none absolute z-0 rounded-full',
  'bg-gradient-to-b from-white via-white to-white/[0.88]',
  'shadow-[0_1px_2px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.1),inset_0_1px_0_0_rgba(255,255,255,0.95),inset_0_-0.5px_0_0_rgba(0,0,0,0.05)]',
  'ring-1 ring-white/60',
  'dark:from-slate-50 dark:via-slate-100 dark:to-slate-200/95',
  'dark:shadow-[0_2px_8px_rgba(0,0,0,0.32),0_1px_2px_rgba(0,0,0,0.2),inset_0_1px_0_0_rgba(255,255,255,0.55),inset_0_-0.5px_0_0_rgba(0,0,0,0.12)]',
  'dark:ring-white/30',
);

type ModuleTabsProps = {
  active: DashboardModuleId;
  onChange: (id: DashboardModuleId) => void;
};

export function ModuleTabs({ active, onChange }: ModuleTabsProps) {
  const navRef = useRef<HTMLElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const btnMapRef = useRef<Partial<Record<DashboardModuleId, HTMLButtonElement | null>>>(
    {},
  );
  const prevTabRef = useRef<DashboardModuleId | null>(null);
  const lastActivePropRef = useRef<DashboardModuleId | undefined>(undefined);
  const sequenceAbortRef = useRef<AbortController | null>(null);
  const [layoutKey, setLayoutKey] = useState(0);

  useLayoutEffect(() => {
    const el = navRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      setLayoutKey((j) => j + 1);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const thumb = thumbRef.current;
    if (!nav || !thumb) {
      return;
    }

    const toBtn = btnMapRef.current[active];
    if (!toBtn) {
      return;
    }
    const to = measureRelToNav(nav, toBtn);
    if (to.width < 1 || to.height < 1) {
      return;
    }

    const hasSeenActive = lastActivePropRef.current !== undefined;
    const activeChanged =
      hasSeenActive && lastActivePropRef.current !== active;

    if (!hasSeenActive) {
      applyGlassTabBox(thumb, to, 1);
      prevTabRef.current = active;
      lastActivePropRef.current = active;
      return;
    }

    if (!activeChanged) {
      sequenceAbortRef.current?.abort();
      thumb.getAnimations().forEach((a) => a.cancel());
      applyGlassTabBox(thumb, to, 1);
      prevTabRef.current = active;
      return;
    }

    const fromId = prevTabRef.current;
    if (fromId === null) {
      applyGlassTabBox(thumb, to, 1);
      prevTabRef.current = active;
      lastActivePropRef.current = active;
      return;
    }

    if (fromId === active) {
      applyGlassTabBox(thumb, to, 1);
      lastActivePropRef.current = active;
      return;
    }

    const fromBtn = btnMapRef.current[fromId];
    if (!fromBtn) {
      applyGlassTabBox(thumb, to, 1);
      prevTabRef.current = active;
      lastActivePropRef.current = active;
      return;
    }
    const from = measureRelToNav(nav, fromBtn);

    lastActivePropRef.current = active;

    if (prefersReducedMotion()) {
      applyGlassTabBox(thumb, to, 1);
      prevTabRef.current = active;
      return;
    }

    sequenceAbortRef.current?.abort();
    thumb.getAnimations().forEach((a) => a.cancel());

    const ac = new AbortController();
    sequenceAbortRef.current = ac;
    const { signal } = ac;

    const run = async () => {
      try {
        await playBoxTabSequence(thumb, from, to, signal);
        if (signal.aborted) return;
        prevTabRef.current = active;
      } catch {
        if (signal.aborted) return;
        applyGlassTabBox(thumb, to, 1);
        prevTabRef.current = active;
      }
    };

    void run();

    return () => {
      ac.abort();
    };
  }, [active, layoutKey]);

  return (
    <nav
      className={cn(
        'relative flex flex-nowrap items-center gap-1 overflow-x-auto rounded-[28px] bg-prefact-surface/85 p-1.5 shadow-prefact-soft ring-1 ring-black/[0.04] backdrop-blur-xl [scrollbar-width:thin]',
        'dark:border dark:border-white/[0.08] dark:bg-slate-900/80 dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)] dark:ring-white/10',
      )}
      ref={navRef}
      aria-label="Module navigation"
    >
      <div ref={thumbRef} className={GLASS_PILL_THUMB} aria-hidden />
      <div className="relative z-10 flex min-w-0 flex-1 flex-nowrap items-center gap-1">
        {MODULES.map((m) => {
          const isActive = active === m.id;
          return (
            <button
              key={m.id}
              type="button"
              ref={(el) => {
                btnMapRef.current[m.id] = el;
              }}
              onClick={() => onChange(m.id)}
              className={cn(
                'group relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors',
                'hover:bg-white/50 dark:hover:bg-white/[0.07]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-prefact-brand/40',
                isActive
                  ? 'z-[1] text-prefact-ink'
                  : 'text-prefact-ink-mute hover:text-prefact-ink dark:text-slate-300 dark:hover:text-slate-50',
              )}
            >
              <span
                className={cn(
                  'h-1.5 w-1.5 shrink-0 rounded-full transition-colors',
                  isActive
                    ? 'bg-prefact-brand'
                    : 'bg-prefact-ink-mute/40 group-hover:bg-prefact-ink-mute/65 dark:bg-slate-400/70 dark:group-hover:bg-slate-300/85',
                )}
                aria-hidden
              />
              {m.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function getModuleLabel(id: DashboardModuleId): string {
  return MODULES.find((m) => m.id === id)?.label ?? id;
}
