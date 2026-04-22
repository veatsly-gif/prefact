import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

const baseClass = cn(
  'inline-flex h-10 items-center justify-center rounded-full border px-5 text-sm font-medium',
  'border-white/30 bg-gradient-to-b from-white/[0.32] to-white/[0.06] text-prefact-ink',
  'shadow-[0_2px_12px_rgba(15,30,20,0.12),0_1px_2px_rgba(0,0,0,0.06),inset_0_1px_0_0_rgba(255,255,255,0.55),inset_0_-1px_0_0_rgba(0,0,0,0.04)]',
  'ring-1 ring-white/50 backdrop-blur-md',
  'dark:border dark:border-white/[0.08] dark:from-slate-500/[0.22] dark:to-slate-900/[0.35] dark:text-slate-100',
  'dark:shadow-[0_2px_16px_rgba(0,0,0,0.35),0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_0_rgba(255,255,255,0.12),inset_0_-1px_0_0_rgba(0,0,0,0.25)]',
  'dark:ring-white/10',
  'transition-all duration-200 ease-out',
  'hover:from-white/45 dark:hover:from-slate-500/[0.28] dark:hover:to-slate-900/[0.42]',
  'hover:shadow-[0_3px_14px_rgba(15,30,20,0.12)] dark:hover:shadow-[0_3px_18px_rgba(0,0,0,0.4)]',
  'active:scale-[0.96] active:duration-100',
  'disabled:pointer-events-none disabled:opacity-45',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-prefact-brand/45',
);

export type GlassPillButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const GlassPillButton = forwardRef<HTMLButtonElement, GlassPillButtonProps>(
  function GlassPillButton({ className, type = 'button', ...rest }, ref) {
    return (
      <button ref={ref} type={type} className={cn(baseClass, className)} {...rest} />
    );
  },
);
