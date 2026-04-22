import { Button } from '@/components/ui/button';
import { TelegramLayout } from '@/layouts/telegram/TelegramLayout';
import { useCurrentUser, useLogout } from '@/features/auth/hooks';

export function TelegramDashboardPage() {
  const me = useCurrentUser();
  const logout = useLogout();

  return (
    <TelegramLayout>
      <div className="flex flex-col gap-4 py-6">
        <header>
          <h1 className="text-xl font-semibold">
            Hi{me.data?.displayName ? `, ${me.data.displayName}` : ''}
          </h1>
          <p className="text-sm text-muted-foreground">
            Your Prefact workspace.
          </p>
        </header>

        <ul className="divide-y rounded-md border">
          {['Budget', 'Tasks', 'Documents'].map((section) => (
            <li key={section} className="flex items-center justify-between p-4">
              <span className="font-medium">{section}</span>
              <span className="text-xs text-muted-foreground">Coming soon</span>
            </li>
          ))}
        </ul>

        <Button
          variant="outline"
          onClick={() => logout.mutate()}
          disabled={logout.isPending}
        >
          {logout.isPending ? 'Signing out…' : 'Sign out'}
        </Button>
      </div>
    </TelegramLayout>
  );
}
