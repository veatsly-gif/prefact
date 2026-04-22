import { Navigate, Route, Routes } from 'react-router-dom';
import { detectPlatform } from '@/lib/platform';
import { useCurrentUser } from '@/features/auth/hooks';
import { WebLoginPage } from '@/pages/web/LoginPage';
import { WebDashboardPage } from '@/pages/web/DashboardPage';
import { TelegramLoginPage } from '@/pages/telegram/LoginPage';
import { TelegramDashboardPage } from '@/pages/telegram/DashboardPage';

const platform = detectPlatform();

const LoginPage = platform === 'telegram' ? TelegramLoginPage : WebLoginPage;
const DashboardPage =
  platform === 'telegram' ? TelegramDashboardPage : WebDashboardPage;

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { data, isLoading } = useCurrentUser();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
        Loading…
      </div>
    );
  }

  if (!data) return <Navigate to="/login" replace />;

  return children;
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
