import { Show, UserButton } from '@clerk/react';
import { Users } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';
import { isClerkKeyConfigured } from '@/components/ProtectedRoute';
import { Button } from '@/components/ui/Button';

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <Users className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              TeamUp
            </span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            {isClerkKeyConfigured ? (
              <>
                <Show when="signed-out">
                  <Link to="/sign-in">
                    <Button variant="outline" size="sm">
                      Sign in
                    </Button>
                  </Link>
                  <Link to="/sign-up">
                    <Button size="sm">Get started</Button>
                  </Link>
                </Show>
                <Show when="signed-in">
                  <Link to="/home">
                    <Button variant="ghost" size="sm">
                      Go to App
                    </Button>
                  </Link>
                  <UserButton />
                </Show>
              </>
            ) : (
              <>
                <Link to="/home">
                  <Button variant="ghost" size="sm">
                    App Preview
                  </Button>
                </Link>
                <Link to="/sign-in">
                  <Button variant="outline" size="sm">
                    Sign in
                  </Button>
                </Link>
                <Link to="/sign-up">
                  <Button size="sm">Get started</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-600 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2 font-medium text-slate-800">
            <span className="h-2 w-2 rounded-full bg-brand-600" />
            TeamUp — Find your people. Play together.
          </div>
          <p className="text-center text-xs text-slate-500">
            Changanassery local sports &amp; global online gaming matchmaking
          </p>
        </div>
      </footer>
    </div>
  );
}
