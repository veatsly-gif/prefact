import { useState } from 'react';

import { WebLayout } from '@/layouts/web/WebLayout';
import { useCurrentUser, useLogout } from '@/features/auth/hooks';
import { cn } from '@/lib/utils';

import { DashboardHeader } from './dashboard/DashboardHeader';
import {
  getModuleLabel,
  type DashboardModuleId,
  ModuleTabs,
} from './dashboard/ModuleTabs';
import { SpendsControlPanel } from './dashboard/SpendsControlPanel';
import { WidgetsPanel } from './dashboard/WidgetsPanel';

const MODULE_STUB: Record<DashboardModuleId, string> = {
  spends:
    'Track household spending, categories, and shared expenses. Connect accounts later.',
  tasks: 'Plan chores and group tasks with due dates, assignees, and reminders.',
  finance:
    'Set savings goals, budgets, and long-term family finance scenarios.',
  storage:
    'Store receipts, shared documents, and important files in one secure place.',
};

export function WebDashboardPage() {
  const me = useCurrentUser();
  const logout = useLogout();
  const [module, setModule] = useState<DashboardModuleId>('spends');

  return (
    <WebLayout
      className="bg-dashboard-gradient dark:bg-dashboard-gradient-dark"
      mainClassName="max-w-6xl px-4 py-6 sm:px-6"
    >
      <div className="space-y-4">
        <DashboardHeader
          userName={me.data?.displayName ?? undefined}
          onLogout={() => logout.mutate()}
          logoutPending={logout.isPending}
        />

        <ModuleTabs active={module} onChange={setModule} />

        <div className={cn('grid min-h-[min(70vh,620px)] gap-4 lg:grid-cols-10')}>
          {module === 'spends' ? (
            <SpendsControlPanel />
          ) : (
            <section
              className={cn(
                'flex flex-col rounded-[28px] bg-prefact-surface/85 p-6 shadow-prefact-soft ring-1 ring-black/[0.04] backdrop-blur-xl sm:p-8 dark:bg-slate-800/85 dark:ring-white/5 lg:col-span-7',
              )}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-prefact-brand">
                Coming soon
              </p>
              <h2 className="mt-2 text-[22px] font-semibold tracking-tight text-prefact-ink dark:text-slate-50">
                {getModuleLabel(module)}
              </h2>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-prefact-ink-mute dark:text-slate-300">
                {MODULE_STUB[module]}
              </p>
              <div
                className={cn(
                  'mt-8 flex flex-1 items-center justify-center rounded-3xl border border-dashed border-black/10 bg-gradient-to-br from-white/70 via-prefact-cream/60 to-prefact-brand-soft/40 p-8 dark:border-white/10 dark:from-slate-900/70 dark:via-slate-900/60 dark:to-slate-900/50',
                )}
              >
                <p className="text-center text-sm text-prefact-ink-mute">
                  Design shell only — we'll wire this up soon.
                </p>
              </div>
            </section>
          )}

          <WidgetsPanel />
        </div>
      </div>
    </WebLayout>
  );
}
