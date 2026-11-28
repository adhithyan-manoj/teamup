import { Show, UserButton } from '@clerk/react';
import {
  Bell,
  CalendarDays,
  Clock,
  Compass,
  Home,
  MessageSquare,
  Plus,
  Settings,
  ShieldCheck,
  User,
  UserPlus,
  Users,
  UsersRound,
} from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { isClerkKeyConfigured } from '@/components/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

const primaryNav = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/discover/matches', label: 'Matches', icon: CalendarDays },
  { to: '/discover/players', label: 'Players', icon: Users },
  { to: '/my-matches', label: 'My Matches', icon: Compass },
  { to: '/communities', label: 'Communities', icon: UsersRound },
  { to: '/messages', label: 'Messages', icon: MessageSquare },
  { to: '/profile', label: 'Profile', icon: User },
];

const secondaryNav = [
  { to: '/profile/availability', label: 'Availability', icon: Clock },
  { to: '/friends', label: 'Friends', icon: UserPlus },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/admin', label: 'Admin', icon: ShieldCheck },
];

export function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <Users className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              TeamUp
            </span>
          </Link>
          <Badge variant="brand">Phase 5</Badge>
        </div>

        <div className="flex flex-1 flex-col justify-between overflow-y-auto p-4">
          <div className="space-y-6">
            <Link to="/matches/create" className="block">
              <Button className="w-full justify-center">
                <Plus className="h-4 w-4" />
                Create Match
              </Button>
            </Link>

            <nav aria-label="Primary navigation" className="space-y-1">
              {primaryNav.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-brand-50 text-brand-700'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                      )
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="border-t border-slate-200 pt-4">
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                More
              </p>
              <nav aria-label="Secondary navigation" className="space-y-1">
                {secondaryNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-brand-50 text-brand-700'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        )
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">Phase 2 Active</p>
            <p className="mt-1">
              Clerk Auth, Express APIs, and Onboarding connected.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2.5 lg:hidden">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <Users className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-slate-900">TeamUp</span>
            </Link>
          </div>

          <div className="hidden lg:block">
            <p className="text-sm text-slate-500">
              Changanassery, Kerala &bull; Online Multiplayer
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/friends"
              aria-label="Friends"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <UserPlus className="h-4 w-4" />
            </Link>
            <Link
              to="/notifications"
              aria-label="Notifications"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <Bell className="h-4 w-4" />
            </Link>
            {isClerkKeyConfigured ? (
              <>
                <Show when="signed-in">
                  <UserButton />
                </Show>
                <Show when="signed-out">
                  <Link to="/sign-in">
                    <Button variant="outline" size="sm">
                      Sign in
                    </Button>
                  </Link>
                </Show>
              </>
            ) : (
              <Link to="/sign-in" className="hidden sm:block">
                <Button variant="outline" size="sm">
                  Sign in
                </Button>
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 px-4 py-6 pb-24 sm:px-6 lg:pb-8">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white lg:hidden"
      >
        <div className="grid grid-cols-6">
          {primaryNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors',
                    isActive
                      ? 'text-brand-600'
                      : 'text-slate-500 hover:text-slate-900'
                  )
                }
              >
                <Icon className="h-5 w-5" />
                <span className="truncate max-w-full px-1">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
