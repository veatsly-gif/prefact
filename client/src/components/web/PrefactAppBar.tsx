import { Moon, Sun } from 'lucide-react';
import { useState, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { PrefactLogo } from './PrefactLogo';
import { SegmentedGlassToggle } from './SegmentedGlassToggle';

type Lang = 'en' | 'ru';

type PrefactAppBarProps = {
  subtitle?: string;
  end?: ReactNode;
};

export function PrefactAppBar({ subtitle, end }: PrefactAppBarProps) {
  const [lang, setLang] = useState<Lang>('en');
  const [dark, setDark] = useState(
    () =>
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('dark'),
  );

  return (
    <header
      className={cn(
        'flex flex-col gap-4 rounded-[28px] bg-prefact-surface/85 p-3 shadow-prefact-soft ring-1 ring-black/[0.04] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-3 dark:bg-slate-800/85 dark:ring-white/5',
      )}
    >
      <div className="flex items-center gap-3 pl-1">
        <PrefactLogo />
        <div className="leading-tight">
          <h1 className="text-lg font-bold tracking-tight text-prefact-ink dark:text-slate-50">
            Prefact
          </h1>
          {subtitle ? (
            <p className="text-xs text-prefact-ink-mute dark:text-slate-400">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
        <SegmentedGlassToggle
          value={dark ? 1 : 0}
          onValueChange={(v) => {
            const next = v === 1;
            document.documentElement.classList.toggle('dark', next);
            setDark(next);
          }}
          a={<Sun className="h-4 w-4" strokeWidth={2.2} />}
          b={<Moon className="h-4 w-4" strokeWidth={2.2} />}
          buttonALabel="Light mode"
          buttonBLabel="Dark mode"
          aria-label="Color theme"
        />

        <SegmentedGlassToggle
          wide
          value={lang === 'en' ? 0 : 1}
          onValueChange={(v) => setLang(v === 0 ? 'en' : 'ru')}
          a={
            <span className="text-[13px] font-semibold tabular-nums">EN</span>
          }
          b={
            <span className="text-[13px] font-semibold tabular-nums">RU</span>
          }
          buttonALabel="English"
          buttonBLabel="Русский"
          aria-label="Interface language"
        />

        {end}
      </div>
    </header>
  );
}
