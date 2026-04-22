import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { playEqualSegmentThumbSequence, prefersReducedMotion } from '@/lib/glassMotion';

type SegmentedGlassToggleProps = {
  value: 0 | 1;
  onValueChange: (v: 0 | 1) => void;
  a: ReactNode;
  b: ReactNode;
  className?: string;
  'aria-label'?: string;
  buttonALabel: string;
  buttonBLabel: string;
  wide?: boolean;
};

const GAP = 4;

export function SegmentedGlassToggle({
  value,
  onValueChange,
  a,
  b,
  className,
  'aria-label': ariaLabel,
  buttonALabel,
  buttonBLabel,
  wide,
}: SegmentedGlassToggleProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const aRef = useRef<HTMLButtonElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const prevValueRef = useRef<0 | 1 | null>(null);
  const sequenceAbortRef = useRef<AbortController | null>(null);
  const [segmentW, setSegmentW] = useState(0);
  const [trackReady, setTrackReady] = useState(false);

  const measure = useCallback(() => {
    const w = aRef.current?.offsetWidth ?? 0;
    if (w > 0) setSegmentW(w);
  }, []);

  useLayoutEffect(() => {
    measure();
    const t = trackRef.current;
    if (!t || typeof ResizeObserver === 'undefined') {
      setTrackReady(true);
      return;
    }
    const ro = new ResizeObserver(() => measure());
    ro.observe(t);
    setTrackReady(true);
    return () => ro.disconnect();
  }, [measure]);

  const targetX = value * (segmentW + GAP);

  useLayoutEffect(() => {
    const thumb = thumbRef.current;
    if (!thumb || segmentW === 0 || !trackReady) {
      return;
    }

    if (prevValueRef.current === null) {
      thumb.style.transform = `translate3d(${targetX}px,0,0) scale(1)`;
      prevValueRef.current = value;
      return;
    }

    if (prevValueRef.current === value) {
      thumb.style.transform = `translate3d(${targetX}px,0,0) scale(1)`;
      return;
    }

    if (prefersReducedMotion()) {
      thumb.style.transform = `translate3d(${targetX}px,0,0) scale(1)`;
      prevValueRef.current = value;
      return;
    }

    const from = prevValueRef.current;
    const p0 = from * (segmentW + GAP);
    const p1 = value * (segmentW + GAP);

    sequenceAbortRef.current?.abort();
    thumb.getAnimations().forEach((a) => a.cancel());

    const ac = new AbortController();
    sequenceAbortRef.current = ac;
    const { signal } = ac;

    const t = (x: number, s: number) =>
      `translate3d(${x}px,0,0) scale(${s})`;

    const play = async () => {
      try {
        await playEqualSegmentThumbSequence(thumb, p0, p1, signal);
        if (signal.aborted) return;
        prevValueRef.current = value;
      } catch {
        if (signal.aborted) {
          return;
        }
        thumb.style.transform = t(p1, 1);
        prevValueRef.current = value;
      }
    };

    void play();

    return () => {
      ac.abort();
    };
  }, [value, segmentW, trackReady]);

  const onPick = (v: 0 | 1) => {
    if (v === value) return;
    onValueChange(v);
  };

  return (
    <div
      className={cn(
        'relative flex h-10 min-h-10 items-stretch p-1',
        'rounded-full',
        'border border-white/30 bg-gradient-to-b from-white/[0.32] to-white/[0.06]',
        'shadow-[0_2px_12px_rgba(15,30,20,0.12),0_1px_2px_rgba(0,0,0,0.06),inset_0_1px_0_0_rgba(255,255,255,0.55),inset_0_-1px_0_0_rgba(0,0,0,0.04)]',
        'dark:border-white/5 dark:from-slate-500/[0.22] dark:to-slate-900/[0.35]',
        'dark:shadow-[0_2px_16px_rgba(0,0,0,0.35),0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_0_0_rgba(0,0,0,0.25)]',
        'ring-1 ring-white/50 backdrop-blur-md dark:ring-white/10',
        wide ? 'min-w-[7.25rem]' : 'w-[4.5rem] sm:w-[4.75rem]',
        className,
      )}
      ref={trackRef}
      role="group"
      aria-label={ariaLabel}
    >
      <div
        ref={thumbRef}
        className={cn(
          'pointer-events-none absolute left-1 top-1 h-[calc(100%-0.5rem)] rounded-full',
          'bg-gradient-to-b from-white via-white to-white/[0.88]',
          'shadow-[0_1px_2px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.1),inset_0_1px_0_0_rgba(255,255,255,0.95),inset_0_-0.5px_0_0_rgba(0,0,0,0.05)]',
          'ring-1 ring-white/60',
          'dark:from-slate-100 dark:via-slate-200 dark:to-slate-300/95',
          'dark:shadow-[0_1px_3px_rgba(0,0,0,0.35),inset_0_1px_0_0_rgba(255,255,255,0.35)]',
          'dark:ring-slate-100/20',
        )}
        style={{
          width: segmentW > 0 ? `${segmentW}px` : 'calc(50% - 0.25rem)',
          willChange: 'transform',
        }}
        aria-hidden
      />
      <div className="relative z-10 flex w-full min-w-0 flex-1 items-stretch gap-1">
        <button
          type="button"
          ref={aRef}
          onClick={() => onPick(0)}
          className={cn(
            'flex min-w-0 flex-1 items-center justify-center gap-0 rounded-full px-1 transition-colors duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-prefact-brand/40',
            value === 0
              ? 'text-prefact-brand'
              : 'text-prefact-ink/50 hover:text-prefact-ink/80 dark:text-slate-400 dark:hover:text-slate-200',
          )}
          aria-pressed={value === 0}
          aria-label={buttonALabel}
        >
          {a}
        </button>
        <button
          type="button"
          onClick={() => onPick(1)}
          className={cn(
            'flex min-w-0 flex-1 items-center justify-center gap-0 rounded-full px-1 transition-colors duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-prefact-brand/40',
            value === 1
              ? 'text-prefact-brand'
              : 'text-prefact-ink/50 hover:text-prefact-ink/80 dark:text-slate-400 dark:hover:text-slate-200',
          )}
          aria-pressed={value === 1}
          aria-label={buttonBLabel}
        >
          {b}
        </button>
      </div>
    </div>
  );
}
