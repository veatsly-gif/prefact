import type { PropsWithChildren } from 'react';

export function TelegramLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-background">
      <main className="px-4 py-4">{children}</main>
    </div>
  );
}
