import type { PropsWithChildren } from 'react';

import { cn } from '@/lib/utils';

type WebLayoutProps = PropsWithChildren<{
  className?: string;
  mainClassName?: string;
}>;

export function WebLayout({
  children,
  className,
  mainClassName,
}: WebLayoutProps) {
  return (
    <div
      className={cn(
        'min-h-dvh bg-slate-100 text-foreground dark:bg-slate-950',
        className,
      )}
    >
      <main className={cn('container mx-auto px-4 py-8', mainClassName)}>
        {children}
      </main>
    </div>
  );
}
