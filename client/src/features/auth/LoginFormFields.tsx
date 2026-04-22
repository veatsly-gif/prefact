import { type FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export interface LoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface LoginFormFieldsProps {
  onSubmit: (values: LoginFormValues) => void;
  disabled?: boolean;
  error?: string | null;
  submitSlot: (pending: boolean) => React.ReactNode;
  fieldClassName?: string;
  inputClassName?: string;
}

/**
 * Headless-ish form body shared across platforms. Rendering of the
 * submit button and the outer container is owned by the platform layer,
 * so the Web and Telegram login pages stay distinct components.
 */
export function LoginFormFields({
  onSubmit,
  disabled,
  error,
  submitSlot,
  fieldClassName,
  inputClassName,
}: LoginFormFieldsProps) {
  const [email, setEmail] = useState('test@prefact.local');
  const [password, setPassword] = useState('test');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({ email, password, rememberMe });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={fieldClassName ?? 'space-y-2'}>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={disabled}
          className={inputClassName}
        />
      </div>
      <div className={fieldClassName ?? 'space-y-2'}>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={disabled}
          className={inputClassName}
        />
      </div>
      <div className={fieldClassName ?? 'space-y-2'}>
        <label
          className={cn(
            'group flex cursor-pointer select-none items-center gap-2.5 text-sm',
            disabled && 'cursor-not-allowed opacity-50',
          )}
        >
          <input
            id="remember-me"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            disabled={disabled}
            className="peer sr-only"
          />
          <span
            className={cn(
              'relative flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-md',
              'border border-white/30 bg-gradient-to-b from-white/[0.32] to-white/[0.06]',
              'shadow-[0_1px_3px_rgba(15,30,20,0.1),inset_0_1px_0_0_rgba(255,255,255,0.55),inset_0_-0.5px_0_0_rgba(0,0,0,0.05)]',
              'ring-1 ring-white/50 backdrop-blur-md',
              'dark:border-white/10 dark:from-slate-500/25 dark:to-slate-900/40',
              'dark:shadow-[0_1px_4px_rgba(0,0,0,0.4),inset_0_1px_0_0_rgba(255,255,255,0.1),inset_0_-0.5px_0_0_rgba(0,0,0,0.3)]',
              'dark:ring-white/10',
              'transition-all duration-200 ease-out',
              'group-active:scale-[0.95] group-active:duration-100',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-prefact-brand/45 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
              'peer-checked:border-prefact-brand/45 peer-checked:from-prefact-brand-soft/50 peer-checked:to-white/90',
              'peer-checked:dark:from-prefact-brand/20 peer-checked:dark:to-slate-800/60 peer-checked:dark:ring-prefact-brand/30',
            )}
            aria-hidden
          >
            <Check
              className={cn(
                'size-3 text-prefact-brand transition duration-200 ease-out',
                rememberMe ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
              )}
              strokeWidth={3.2}
            />
          </span>
          <span
            className={cn(
              'text-prefact-ink/75 dark:text-slate-300',
              'group-hover:text-prefact-ink group-hover:dark:text-slate-100',
            )}
          >
            Remind me
          </span>
        </label>
      </div>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      {submitSlot(Boolean(disabled))}
    </form>
  );
}
