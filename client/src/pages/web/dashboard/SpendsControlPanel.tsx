import { ArrowDownLeft, ArrowUpRight, Plus } from 'lucide-react';

import { cn } from '@/lib/utils';

type Transaction = {
  id: string;
  title: string;
  category: string;
  amount: number;
  direction: 'in' | 'out';
  group: 'today' | 'earlier';
};

type CategoryBreakdown = {
  label: string;
  amount: number;
  percent: number;
  tone: string;
};

const MONTH_TOTAL = 1842.5;
const MONTH_BUDGET = 2500;

const CATEGORIES: CategoryBreakdown[] = [
  { label: 'Groceries', amount: 612.4, percent: 33, tone: 'bg-emerald-500' },
  { label: 'Utilities', amount: 421.0, percent: 23, tone: 'bg-lime-500' },
  { label: 'Other', amount: 326.4, percent: 18, tone: 'bg-rose-300' },
  { label: 'Transport', amount: 284.1, percent: 15, tone: 'bg-amber-400' },
  { label: 'Leisure', amount: 198.6, percent: 11, tone: 'bg-sky-400' },
];

const TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    title: 'Weekly groceries',
    category: 'Groceries',
    amount: 84.2,
    direction: 'out',
    group: 'today',
  },
  {
    id: 't2',
    title: 'Cinema night',
    category: 'Leisure',
    amount: 28.0,
    direction: 'out',
    group: 'today',
  },
  {
    id: 't3',
    title: 'Salary — April',
    category: 'Income',
    amount: 3200,
    direction: 'in',
    group: 'earlier',
  },
  {
    id: 't4',
    title: 'Electricity bill',
    category: 'Utilities',
    amount: 72.4,
    direction: 'out',
    group: 'earlier',
  },
];

function formatMoney(value: number, digits = 0): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function SpendsControlPanel() {
  const spentPercent = Math.round((MONTH_TOTAL / MONTH_BUDGET) * 100);
  const remaining = MONTH_BUDGET - MONTH_TOTAL;
  const today = TRANSACTIONS.filter((t) => t.group === 'today');
  const earlier = TRANSACTIONS.filter((t) => t.group === 'earlier');

  return (
    <section
      className={cn(
        'flex flex-col rounded-[28px] bg-prefact-surface/85 p-6 shadow-prefact-soft ring-1 ring-black/[0.04] backdrop-blur-xl sm:p-8 dark:bg-slate-800/85 dark:ring-white/5 lg:col-span-7',
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-prefact-brand">
            April 2026
          </p>
          <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-prefact-ink dark:text-slate-50">
            Here's your month at a glance
          </h2>
          <p className="mt-1 text-[13px] text-prefact-ink-mute dark:text-slate-400">
            On pace — {formatMoney(remaining)} still in the budget.
          </p>
        </div>
        <button
          type="button"
          className={cn(
            'inline-flex items-center gap-2 rounded-full bg-prefact-brand px-4 py-2.5 text-sm font-medium text-white shadow-prefact-chip transition hover:bg-prefact-brand-dark active:scale-[0.98]',
          )}
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          Add expense
        </button>
      </header>

      <div
        className={cn(
          'mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-white via-prefact-cream to-prefact-brand-soft/70 p-6 ring-1 ring-black/[0.04] dark:from-slate-900/90 dark:via-slate-900/70 dark:to-slate-900/60 dark:ring-white/5',
        )}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-prefact-ink-mute dark:text-slate-400">
              Spent this month
            </p>
            <p className="mt-2 text-[40px] font-semibold leading-none tracking-tight tabular-nums text-prefact-ink dark:text-slate-50 sm:text-[44px]">
              {formatMoney(MONTH_TOTAL)}
              <span className="ml-2 align-middle text-base font-medium text-prefact-ink-mute">
                / {formatMoney(MONTH_BUDGET)}
              </span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium uppercase tracking-wider text-prefact-ink-mute dark:text-slate-400">
              Remaining
            </p>
            <p className="mt-2 text-xl font-semibold tabular-nums text-prefact-brand">
              {formatMoney(remaining)}
            </p>
          </div>
        </div>

        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-prefact-ink/[0.06] dark:bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-prefact-brand to-emerald-500 shadow-[0_0_14px_rgba(76,140,74,0.45)] transition-[width] duration-500"
            style={{ width: `${spentPercent}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-prefact-ink-mute dark:text-slate-400">
          {spentPercent}% of budget used
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-baseline justify-between">
            <h3 className="text-sm font-semibold text-prefact-ink dark:text-slate-100">
              By category
            </h3>
            <span className="text-[11px] uppercase tracking-wider text-prefact-ink-mute">
              April
            </span>
          </div>
          <ul className="mt-3 space-y-3">
            {CATEGORIES.map((c) => (
              <li key={c.label} className="flex items-center gap-3">
                <span
                  className={cn('h-2.5 w-2.5 shrink-0 rounded-full', c.tone)}
                />
                <span className="flex-1 text-sm text-prefact-ink dark:text-slate-100">
                  {c.label}
                </span>
                <span className="w-10 text-right text-[11px] font-medium tabular-nums text-prefact-ink-mute">
                  {c.percent}%
                </span>
                <span className="w-16 text-right text-xs tabular-nums text-prefact-ink dark:text-slate-300">
                  {formatMoney(c.amount)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="flex items-baseline justify-between">
            <h3 className="text-sm font-semibold text-prefact-ink dark:text-slate-100">
              Recent transactions
            </h3>
            <button
              type="button"
              className="text-[11px] font-medium uppercase tracking-wider text-prefact-brand hover:text-prefact-brand-dark"
            >
              View all
            </button>
          </div>

          <TxGroup label="Today" items={today} />
          <TxGroup label="Earlier this week" items={earlier} className="mt-3" />
        </div>
      </div>
    </section>
  );
}

function TxGroup({
  label,
  items,
  className,
}: {
  label: string;
  items: Transaction[];
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <div className={className}>
      <p className="mt-3 text-[11px] font-medium uppercase tracking-wider text-prefact-ink-mute">
        {label}
      </p>
      <ul className="mt-2 space-y-1.5">
        {items.map((t) => {
          const positive = t.direction === 'in';
          return (
            <li
              key={t.id}
              className={cn(
                'flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-black/[0.04] transition hover:bg-white dark:bg-slate-900/60 dark:ring-white/5 dark:hover:bg-slate-900/80',
              )}
            >
              <span
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
                  positive
                    ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
                    : 'bg-rose-400/15 text-rose-500 dark:text-rose-300',
                )}
              >
                {positive ? (
                  <ArrowDownLeft className="h-4 w-4" strokeWidth={2.4} />
                ) : (
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-prefact-ink dark:text-slate-100">
                  {t.title}
                </p>
                <p className="truncate text-xs text-prefact-ink-mute">
                  {t.category}
                </p>
              </div>
              <p
                className={cn(
                  'text-sm font-semibold tabular-nums',
                  positive
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-prefact-ink dark:text-slate-100',
                )}
              >
                {positive ? '+' : '−'}
                {formatMoney(t.amount)}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
