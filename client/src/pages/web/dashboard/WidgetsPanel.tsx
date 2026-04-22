import {
  CalendarClock,
  FileText,
  PiggyBank,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';

import { cn } from '@/lib/utils';

type Shortcut = {
  id: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

type UpcomingTask = {
  id: string;
  title: string;
  due: string;
  tone: string;
};

const SHORTCUTS: Shortcut[] = [
  { id: 's1', label: 'New goal', icon: PiggyBank },
  { id: 's2', label: 'New doc', icon: FileText },
  { id: 's3', label: 'Payment', icon: Wallet },
];

const TASKS: UpcomingTask[] = [
  { id: 'ut1', title: 'Pay internet bill', due: 'Tomorrow', tone: 'bg-amber-400' },
  { id: 'ut2', title: 'Grocery run', due: 'Fri · shared', tone: 'bg-emerald-500' },
  { id: 'ut3', title: 'Car service', due: 'Apr 28', tone: 'bg-sky-400' },
];

export function WidgetsPanel() {
  return (
    <aside
      className={cn(
        'flex flex-col gap-4 rounded-[28px] bg-prefact-surface/85 p-5 shadow-prefact-soft ring-1 ring-black/[0.04] backdrop-blur-xl dark:bg-slate-800/85 dark:ring-white/5 lg:col-span-3',
      )}
    >
      <header className="flex items-baseline justify-between">
        <h2 className="text-[17px] font-semibold tracking-tight text-prefact-ink dark:text-slate-50">
          Overview
        </h2>
        <span className="text-[11px] uppercase tracking-wider text-prefact-ink-mute">
          Family
        </span>
      </header>

      <div
        className={cn(
          'relative overflow-hidden rounded-3xl bg-gradient-to-br from-prefact-brand to-emerald-700 p-5 text-white shadow-prefact-chip',
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/15 blur-2xl"
        />
        <div className="relative flex items-center gap-2">
          <Sparkles className="h-4 w-4" strokeWidth={2.4} />
          <p className="text-[11px] font-semibold uppercase tracking-wider opacity-90">
            Family balance
          </p>
        </div>
        <p className="relative mt-4 text-[30px] font-semibold leading-none tracking-tight tabular-nums">
          $4,218.00
        </p>
        <div className="relative mt-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm">
          <TrendingUp className="h-3 w-3" strokeWidth={2.6} />
          +$180 vs last month
        </div>
      </div>

      <div
        className={cn(
          'rounded-3xl bg-white/70 p-5 ring-1 ring-black/[0.04] dark:bg-slate-900/60 dark:ring-white/5',
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarClock
              className="h-4 w-4 text-prefact-ink-mute"
              strokeWidth={2.2}
            />
            <h3 className="text-sm font-semibold text-prefact-ink dark:text-slate-100">
              Upcoming
            </h3>
          </div>
          <span className="text-[11px] text-prefact-ink-mute">{TASKS.length}</span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {TASKS.map((t) => (
            <li key={t.id} className="flex items-center gap-3">
              <span className={cn('h-2 w-2 shrink-0 rounded-full', t.tone)} />
              <span className="flex-1 text-sm text-prefact-ink dark:text-slate-100">
                {t.title}
              </span>
              <span className="text-xs text-prefact-ink-mute">{t.due}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="px-1 text-sm font-semibold text-prefact-ink dark:text-slate-100">
          Shortcuts
        </h3>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {SHORTCUTS.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                type="button"
                className={cn(
                  'flex flex-col items-center justify-center gap-2 rounded-2xl bg-white/70 px-3 py-4 text-xs font-medium text-prefact-ink ring-1 ring-black/[0.04] transition hover:-translate-y-0.5 hover:bg-white hover:shadow-prefact-chip dark:bg-slate-900/60 dark:text-slate-100 dark:ring-white/5 dark:hover:bg-slate-900',
                )}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-prefact-brand-soft text-prefact-brand-dark">
                  <Icon className="h-4 w-4" strokeWidth={2.2} />
                </span>
                {s.label}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
