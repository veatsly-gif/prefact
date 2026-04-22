import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { TelegramLayout } from '@/layouts/telegram/TelegramLayout';
import { LoginFormFields } from '@/features/auth/LoginFormFields';
import { useLogin } from '@/features/auth/hooks';

export function TelegramLoginPage() {
  const navigate = useNavigate();
  const login = useLogin();

  return (
    <TelegramLayout>
      <div className="flex flex-col gap-6 py-8">
        <header className="space-y-1">
          <h1 className="text-xl font-semibold">Sign in</h1>
          <p className="text-sm text-muted-foreground">
            Access your Prefact family workspace.
          </p>
        </header>

        <LoginFormFields
          fieldClassName="space-y-1.5"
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
          submitSlot={(pending) => (
            <Button type="submit" size="lg" className="w-full" disabled={pending}>
              {pending ? 'Signing in…' : 'Continue'}
            </Button>
          )}
        />
      </div>
    </TelegramLayout>
  );
}
