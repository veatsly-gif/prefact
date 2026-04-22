import { GlassPillButton } from '@/components/web/GlassPillButton';
import { PrefactAppBar } from '@/components/web/PrefactAppBar';

type DashboardHeaderProps = {
  userName?: string;
  onLogout: () => void;
  logoutPending: boolean;
};

export function DashboardHeader({
  userName,
  onLogout,
  logoutPending,
}: DashboardHeaderProps) {
  return (
    <PrefactAppBar
      subtitle={userName ? `Hi, ${userName} — welcome back` : undefined}
      end={
        <GlassPillButton
          onClick={onLogout}
          disabled={logoutPending}
        >
          {logoutPending ? 'Signing out…' : 'Logout'}
        </GlassPillButton>
      }
    />
  );
}
