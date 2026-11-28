import { useAuth } from '@clerk/react';
import { Loader2 } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { apiClient } from '@/services/api';

export const isClerkKeyConfigured = Boolean(
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
);

interface ProtectedRouteProps {
  children: ReactNode;
  requireOnboardingComplete?: boolean;
}

export function ProtectedRoute({
  children,
  requireOnboardingComplete = true,
}: ProtectedRouteProps) {
  if (!isClerkKeyConfigured) {
    return (
      <div className="mx-auto max-w-2xl py-8">
        <StatusBanner
          variant="warning"
          title="Clerk Authentication Not Configured"
          description="Set VITE_CLERK_PUBLISHABLE_KEY in .env (and CLERK_PUBLISHABLE_KEY / CLERK_SECRET_KEY in server/.env) to enable protected routes and sign-in."
        />
        <div className="mt-6">{children}</div>
      </div>
    );
  }

  return (
    <ClerkProtectedGate requireOnboardingComplete={requireOnboardingComplete}>
      {children}
    </ClerkProtectedGate>
  );
}

function ClerkProtectedGate({
  children,
  requireOnboardingComplete,
}: ProtectedRouteProps) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const location = useLocation();
  const [checkingOnboarding, setCheckingOnboarding] = useState(
    requireOnboardingComplete
  );
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkStatus() {
      if (!isLoaded || !isSignedIn || !requireOnboardingComplete) {
        if (active) setCheckingOnboarding(false);
        return;
      }

      try {
        const token = await getToken();
        const res = await apiClient.get<{ onboardingCompleted: boolean }>(
          '/onboarding/status',
          token
        );
        if (active) {
          setNeedsOnboarding(!res.data.onboardingCompleted);
        }
      } catch {
        // If backend is offline or unconfigured, allow route shell to render
        // rather than trapping the user in an infinite spinner.
      } finally {
        if (active) setCheckingOnboarding(false);
      }
    }

    checkStatus();
    return () => {
      active = false;
    };
  }, [isLoaded, isSignedIn, requireOnboardingComplete, getToken]);

  if (!isLoaded || checkingOnboarding) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
          <span>Verifying session...</span>
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" state={{ from: location }} replace />;
  }

  if (
    requireOnboardingComplete &&
    needsOnboarding &&
    location.pathname !== '/onboarding'
  ) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
}
