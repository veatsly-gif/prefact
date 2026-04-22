import { Check, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { GlassPillButton } from '@/components/web/GlassPillButton';
import { PrefactLogo } from '@/components/web/PrefactLogo';
import { WebLayout } from '@/layouts/web/WebLayout';
import { LoginFormFields } from '@/features/auth/LoginFormFields';
import { useLogin } from '@/features/auth/hooks';
import { cn } from '@/lib/utils';

const VALUE_PROPS = [
  {
    icon: Wallet,
    title: 'One place for money',
    body: 'Shared budgets, goals and receipts — without spreadsheets.',
  },
  {
    icon: Sparkles,
    title: 'Tasks the family will actually do',
    body: 'Assign, remind, check off. Together or solo.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by default',
    body: 'Your data stays yours. No ads. Ever.',
  },
];

export function WebLoginPage() {
  const navigate = useNavigate();
  const login = useLogin();

  return (
    <WebLayout
      className="bg-dashboard-gradient dark:bg-dashboard-gradient-dark"
      mainClassName="flex min-h-dvh max-w-6xl items-center justify-center px-4 py-6 sm:px-6"
    >
      <div
        className={cn(
          'grid w-full overflow-hidden rounded-[32px] bg-prefact-surface/80 shadow-prefact-lift ring-1 ring-black/[0.05] backdrop-blur-xl dark:bg-slate-800/80 dark:ring-white/5 lg:grid-cols-2',
        )}
      >
        <aside
          className={cn(
            'relative hidden min-h-[560px] flex-col justify-between overflow-hidden p-10 lg:flex',
            'bg-gradient-to-br from-[#E8F4DC] via-[#F4EEC2] to-[#F7D8DE]',
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 -top-16 h-80 w-80 rounded-full bg-white/50 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-prefact-blush/60 blur-3xl"
          />

          <div className="relative flex items-center gap-3">
            <PrefactLogo />
            <div>
              <p className="text-lg font-bold tracking-tight text-prefact-ink">
                Prefact
              </p>
              <p className="text-xs text-prefact-ink-mute">Family super-app</p>
            </div>
          </div>

          <div className="relative">
            <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-prefact-ink">
              Your family's
              <br />
              calm command center.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-prefact-ink/70">
              Finances, tasks and shared documents — all in one warm place built
              for real households.
            </p>

            <ul className="mt-8 space-y-4">
              {VALUE_PROPS.map((v) => {
                const Icon = v.icon;
                return (
                  <li key={v.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/80 text-prefact-brand-dark shadow-sm ring-1 ring-black/[0.04]">
                      <Icon className="h-4 w-4" strokeWidth={2.4} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-prefact-ink">
                        {v.title}
                      </p>
                      <p className="text-[13px] text-prefact-ink/65">
                        {v.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative flex items-center gap-2 text-[12px] text-prefact-ink/60">
            <Check className="h-3.5 w-3.5 text-prefact-brand" strokeWidth={3} />
            Used by small families, not big corporations.
          </div>
        </aside>

        <section className="flex flex-col justify-center p-8 sm:p-12">
          <div className="mx-auto w-full max-w-sm">
            <div className="flex items-center gap-3 lg:hidden">
              <PrefactLogo />
              <p className="text-lg font-bold tracking-tight text-prefact-ink dark:text-slate-50">
                Prefact
              </p>
            </div>

            <div className="mt-4 lg:mt-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-prefact-brand">
                Welcome back
              </p>
              <h1 className="mt-2 text-[26px] font-semibold leading-tight tracking-tight text-prefact-ink dark:text-slate-50">
                Sign in to Prefact
              </h1>
              <p className="mt-1 text-sm text-prefact-ink-mute dark:text-slate-400">
                Manage your family budget, tasks and documents — in one place.
              </p>
            </div>

            <div className="mt-8">
              <LoginFormFields
                disabled={login.isPending}
                error={
                  login.isError
                    ? (login.error as Error).message ?? 'Login failed.'
                    : null
                }
                onSubmit={(values) =>
                  login.mutate(values, {
                    onSuccess: () => navigate('/', { replace: true }),
                  })
                }
                fieldClassName="space-y-1.5"
                inputClassName={cn(
                  'h-12 rounded-2xl border-transparent bg-white/80 px-4 text-[15px] text-prefact-ink shadow-inner ring-1 ring-black/[0.06] transition',
                  'placeholder:text-prefact-ink-mute',
                  'focus-visible:border-transparent focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-prefact-brand/60 focus-visible:ring-offset-0',
                  'dark:bg-slate-900/60 dark:text-slate-100 dark:ring-white/10',
                )}
                submitSlot={(pending) => (
                  <GlassPillButton
                    type="submit"
                    disabled={pending}
                    className={cn(
                      'mt-2 h-12 w-full rounded-2xl text-[15px] font-medium',
                    )}
                  >
                    {pending ? 'Signing in…' : 'Sign in'}
                  </GlassPillButton>
                )}
              />

              <p className="mt-6 text-center text-xs text-prefact-ink-mute dark:text-slate-400">
                By continuing you agree to our terms and a calmer inbox.
              </p>
            </div>
          </div>
        </section>
      </div>
    </WebLayout>
  );
}
