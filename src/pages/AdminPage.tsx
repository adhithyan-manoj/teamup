import { useAuth } from '@clerk/react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Calendar,
  CheckCircle2,
  Flag,
  Gamepad2,
  Loader2,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { adminService } from '@/services/api';
import type {
  AdminAnalytics,
  AdminGameItem,
  AdminMeetingPlaceItem,
  AdminReportItem,
  AdminUserItem,
} from '@/types';
import { cn } from '@/utils/cn';

type AdminTab = 'analytics' | 'users' | 'games' | 'places' | 'reports' | 'moderation';

export function AdminPage() {
  const { getToken } = useAuth();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');
  const [error, setError] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // Analytics state
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [loadingTab, setLoadingTab] = useState(false);

  // Users state
  const [users, setUsers] = useState<AdminUserItem[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [userStatusFilter, setUserStatusFilter] = useState('all');

  // Games state
  const [games, setGames] = useState<AdminGameItem[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string; slug: string }[]>([]);
  const [showAddGame, setShowAddGame] = useState(false);
  const [newGame, setNewGame] = useState({
    name: '',
    slug: '',
    categoryId: '',
    defaultMaxPlayers: 10,
    requiresPhysicalLocation: true,
    description: '',
  });

  // Meeting Places state
  const [places, setPlaces] = useState<AdminMeetingPlaceItem[]>([]);
  const [areas, setAreas] = useState<{ id: string; name: string; slug: string }[]>([]);
  const [showAddPlace, setShowAddPlace] = useState(false);
  const [newPlace, setNewPlace] = useState({
    name: '',
    areaId: '',
    placeType: 'turf' as const,
    address: '',
    description: '',
  });

  // Reports state
  const [reports, setReports] = useState<AdminReportItem[]>([]);
  const [reportFilter, setReportFilter] = useState('all');

  // Matches & Communities moderation
  const [matches, setMatches] = useState<any[]>([]);
  const [communities, setCommunities] = useState<any[]>([]);

  // Verify admin role on mount
  useEffect(() => {
    async function verifyRole() {
      try {
        setCheckingAuth(true);
        const token = await getToken();
        const res = await adminService.getMe(token);
        setIsAdmin(res.data.isAdmin);
      } catch {
        setIsAdmin(false);
      } finally {
        setCheckingAuth(false);
      }
    }
    verifyRole();
  }, [getToken]);

  const loadTabData = useCallback(
    async (tab: AdminTab) => {
      if (!isAdmin) return;
      try {
        setLoadingTab(true);
        setError(null);
        const token = await getToken();

        if (tab === 'analytics') {
          const res = await adminService.getAnalytics(token);
          setAnalytics(res.data);
        } else if (tab === 'users') {
          const res = await adminService.listUsers(
            { search: userSearch, status: userStatusFilter },
            token
          );
          setUsers(res.data.users);
        } else if (tab === 'games') {
          const res = await adminService.listGames(token);
          setGames(res.data.games);
          setCategories(res.data.categories);
          if (res.data.categories.length > 0 && !newGame.categoryId) {
            setNewGame((prev) => ({ ...prev, categoryId: res.data.categories[0].id }));
          }
        } else if (tab === 'places') {
          const res = await adminService.listMeetingPlaces(token);
          setPlaces(res.data.meetingPlaces);
          setAreas(res.data.areas);
          if (res.data.areas.length > 0 && !newPlace.areaId) {
            setNewPlace((prev) => ({ ...prev, areaId: res.data.areas[0].id }));
          }
        } else if (tab === 'reports') {
          const res = await adminService.listReports(reportFilter, token);
          setReports(res.data);
        } else if (tab === 'moderation') {
          const [mRes, cRes] = await Promise.all([
            adminService.listMatches(token),
            adminService.listCommunities(token),
          ]);
          setMatches(mRes.data);
          setCommunities(cRes.data);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load admin data.');
      } finally {
        setLoadingTab(false);
      }
    },
    [isAdmin, getToken, userSearch, userStatusFilter, reportFilter, newGame.categoryId, newPlace.areaId]
  );

  useEffect(() => {
    if (isAdmin) {
      loadTabData(activeTab);
    }
  }, [isAdmin, activeTab, loadTabData]);

  const notify = (msg: string) => {
    setActionMsg(msg);
    setTimeout(() => setActionMsg(null), 4000);
  };

  // Handlers
  const handleToggleUserStatus = async (
    userId: string,
    newStatus: 'active' | 'suspended'
  ) => {
    try {
      const token = await getToken();
      await adminService.updateUserStatus(userId, newStatus, token);
      notify(`User account ${newStatus === 'active' ? 'reactivated' : 'suspended'}.`);
      loadTabData('users');
    } catch (err: any) {
      setError(err.message || 'Failed to update user status');
    }
  };

  const handleCreateGame = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = await getToken();
      await adminService.createGame(newGame, token);
      notify(`Game "${newGame.name}" added to catalog.`);
      setShowAddGame(false);
      setNewGame({
        name: '',
        slug: '',
        categoryId: categories[0]?.id || '',
        defaultMaxPlayers: 10,
        requiresPhysicalLocation: true,
        description: '',
      });
      loadTabData('games');
    } catch (err: any) {
      setError(err.message || 'Failed to create game');
    }
  };

  const handleToggleGame = async (gameId: string, currentActive: boolean) => {
    try {
      const token = await getToken();
      await adminService.updateGame(gameId, { isActive: !currentActive }, token);
      notify(`Game ${!currentActive ? 'activated' : 'disabled'}.`);
      loadTabData('games');
    } catch (err: any) {
      setError(err.message || 'Failed to toggle game status');
    }
  };

  const handleCreatePlace = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = await getToken();
      await adminService.createMeetingPlace(newPlace, token);
      notify(`Meeting place "${newPlace.name}" added.`);
      setShowAddPlace(false);
      setNewPlace({
        name: '',
        areaId: areas[0]?.id || '',
        placeType: 'turf',
        address: '',
        description: '',
      });
      loadTabData('places');
    } catch (err: any) {
      setError(err.message || 'Failed to create meeting place');
    }
  };

  const handleTogglePlace = async (placeId: string, currentActive: boolean) => {
    try {
      const token = await getToken();
      await adminService.updateMeetingPlace(placeId, { isActive: !currentActive }, token);
      notify(`Meeting place ${!currentActive ? 'activated' : 'hidden'}.`);
      loadTabData('places');
    } catch (err: any) {
      setError(err.message || 'Failed to toggle meeting place');
    }
  };

  const handleResolveReport = async (
    reportId: string,
    status: 'reviewed' | 'dismissed'
  ) => {
    try {
      const token = await getToken();
      await adminService.resolveReport(reportId, status, `Marked ${status} by Admin`, token);
      notify(`Report marked as ${status}.`);
      loadTabData('reports');
    } catch (err: any) {
      setError(err.message || 'Failed to update report');
    }
  };

  const handleCancelMatch = async (matchId: string) => {
    try {
      const token = await getToken();
      await adminService.cancelMatch(matchId, token);
      notify('Match cancelled by administrator.');
      loadTabData('moderation');
    } catch (err: any) {
      setError(err.message || 'Failed to cancel match');
    }
  };

  const handleToggleCommunity = async (communityId: string, currentActive: boolean) => {
    try {
      const token = await getToken();
      await adminService.toggleCommunity(communityId, !currentActive, token);
      notify(`Community ${!currentActive ? 'activated' : 'deactivated'}.`);
      loadTabData('moderation');
    } catch (err: any) {
      setError(err.message || 'Failed to toggle community');
    }
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
          <span>Verifying administrator privileges...</span>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-xl py-12">
        <Card className="border-red-200 bg-red-50/40">
          <CardContent className="p-8 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
              <ShieldAlert className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Administrator Access Required
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Your current account has the <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs">player</code> role.
                Administrator permissions are verified strictly on the server and cannot be self-assigned from the browser.
              </p>
            </div>
            <div className="pt-2">
              <Link to="/home">
                <Button variant="outline">Return to Home</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: typeof BarChart3 }[] = [
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'games', label: 'Games', icon: Gamepad2 },
    { id: 'places', label: 'Meeting Places', icon: MapPin },
    { id: 'reports', label: 'Reports', icon: Flag },
    { id: 'moderation', label: 'Moderation', icon: ShieldCheck },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Admin Console
            </h1>
            <Badge variant="brand">Verified Admin</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Manage TeamUp users, Changanassery gathering places, game catalog, safety reports, and live analytics.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => loadTabData(activeTab)}
          disabled={loadingTab}
        >
          <RefreshCw className={cn('h-4 w-4', loadingTab && 'animate-spin')} />
          Refresh
        </Button>
      </div>

      {/* Feedback banners */}
      {actionMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm text-brand-800">
          <CheckCircle2 className="h-4 w-4 text-brand-600 shrink-0" />
          <span>{actionMsg}</span>
        </div>
      )}
      {error && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button onClick={() => setError(null)} className="text-xs underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1 border-b border-slate-200 pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
              {tab.id === 'reports' && analytics && analytics.reports.pending > 0 && (
                <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {analytics.reports.pending}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Loading Indicator */}
      {loadingTab && (
        <div className="flex items-center justify-center py-12 text-sm text-slate-500">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-brand-600" />
          Loading {activeTab} data...
        </div>
      )}

      {/* TAB 1: ANALYTICS */}
      {!loadingTab && activeTab === 'analytics' && analytics && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Total Players
                  </span>
                  <Users className="h-4 w-4 text-brand-600" />
                </div>
                <div className="mt-2 text-3xl font-bold text-slate-900">
                  {analytics.users.total}
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {analytics.users.active} active · {analytics.users.minors} minors · {analytics.users.suspended} suspended
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Matches & Fill Rate
                  </span>
                  <Calendar className="h-4 w-4 text-brand-600" />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-900">
                    {analytics.matches.total}
                  </span>
                  <Badge variant="brand">{analytics.matches.averageFillRate}% Fill Rate</Badge>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {analytics.matches.open} open · {analytics.matches.full} full · {analytics.matches.cancelled} cancelled
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Communities
                  </span>
                  <Activity className="h-4 w-4 text-brand-600" />
                </div>
                <div className="mt-2 text-3xl font-bold text-slate-900">
                  {analytics.communities.active}
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {analytics.communities.total} total hubs created
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Safety Reports
                  </span>
                  <Flag className="h-4 w-4 text-amber-600" />
                </div>
                <div className="mt-2 text-3xl font-bold text-slate-900">
                  {analytics.reports.pending}
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Pending review ({analytics.reports.total} total filed)
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Locality Distribution */}
            <Card>
              <CardContent className="p-5 space-y-4">
                <h3 className="text-sm font-bold text-slate-900">
                  Changanassery Locality Distribution
                </h3>
                <div className="space-y-3">
                  {analytics.areaDistribution.map((area) => {
                    const pct =
                      analytics.users.total > 0
                        ? Math.round((area.playerCount / analytics.users.total) * 100)
                        : 0;
                    return (
                      <div key={area.id} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-slate-700">{area.name}</span>
                          <span className="text-slate-500">
                            {area.playerCount} players ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-brand-600 transition-all"
                            style={{ width: `${Math.max(4, pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Top Games */}
            <Card>
              <CardContent className="p-5 space-y-4">
                <h3 className="text-sm font-bold text-slate-900">
                  Top Games by Player & Match Activity
                </h3>
                <div className="divide-y divide-slate-100">
                  {analytics.topGames.map((game) => (
                    <div
                      key={game.id}
                      className="flex items-center justify-between py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-slate-900">{game.name}</span>
                        <span className="ml-2 text-slate-400">{game.category}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-slate-600">{game.playersCount} players</span>
                        <Badge variant="neutral">{game.matchesCount} matches</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 2: USERS */}
      {!loadingTab && activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search players by name..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <select
              value={userStatusFilter}
              onChange={(e) => setUserStatusFilter(e.target.value)}
              className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="deactivated">Deactivated</option>
            </select>
          </div>

          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Player</th>
                    <th className="px-4 py-3">Locality</th>
                    <th className="px-4 py-3">Role / Age</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={u.displayName} src={u.avatarUrl} size="sm" />
                          <div>
                            <div className="font-medium text-slate-900">{u.displayName}</div>
                            {u.isDemoProfile && (
                              <span className="text-[10px] text-slate-400">Demo Profile</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">{u.areaName}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1.5">
                          <Badge variant={u.role === 'admin' ? 'brand' : 'neutral'}>
                            {u.role}
                          </Badge>
                          <Badge variant={u.ageGroup === 'below_18' ? 'amber' : 'neutral'}>
                            {u.ageGroup === 'below_18' ? 'Minor' : '18+'}
                          </Badge>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={
                            u.accountStatus === 'active'
                              ? 'brand'
                              : u.accountStatus === 'suspended'
                                ? 'red'
                                : 'neutral'
                          }
                        >
                          {u.accountStatus}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {u.role !== 'admin' && (
                          <div className="flex justify-end gap-2">
                            {u.accountStatus === 'active' ? (
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-7 text-xs text-red-600 border-red-200 hover:bg-red-50"
                                onClick={() => handleToggleUserStatus(u.id, 'suspended')}
                              >
                                Suspend
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-7 text-xs text-brand-700 border-brand-200 hover:bg-brand-50"
                                onClick={() => handleToggleUserStatus(u.id, 'active')}
                              >
                                Reactivate
                              </Button>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 3: GAMES */}
      {!loadingTab && activeTab === 'games' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-slate-700">
              Database-Driven Game Catalog ({games.length})
            </h3>
            <Button size="sm" onClick={() => setShowAddGame(!showAddGame)}>
              <Plus className="h-4 w-4" />
              Add Game
            </Button>
          </div>

          {showAddGame && (
            <Card className="border-brand-200 bg-brand-50/30">
              <CardContent className="p-4">
                <form onSubmit={handleCreateGame} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Input
                    placeholder="Game Name (e.g. Kabaddi)"
                    value={newGame.name}
                    onChange={(e) =>
                      setNewGame({
                        ...newGame,
                        name: e.target.value,
                        slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                      })
                    }
                    required
                  />
                  <Input
                    placeholder="Slug (e.g. kabaddi)"
                    value={newGame.slug}
                    onChange={(e) => setNewGame({ ...newGame, slug: e.target.value })}
                    required
                  />
                  <select
                    value={newGame.categoryId}
                    onChange={(e) => setNewGame({ ...newGame, categoryId: e.target.value })}
                    className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <Input
                    type="number"
                    min={2}
                    max={30}
                    placeholder="Max Players"
                    value={newGame.defaultMaxPlayers}
                    onChange={(e) =>
                      setNewGame({ ...newGame, defaultMaxPlayers: Number(e.target.value) })
                    }
                    required
                  />
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={newGame.requiresPhysicalLocation}
                      onChange={(e) =>
                        setNewGame({ ...newGame, requiresPhysicalLocation: e.target.checked })
                      }
                    />
                    Requires Physical Location (Changanassery)
                  </label>
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="ghost" size="sm" onClick={() => setShowAddGame(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" size="sm">
                      Save Game
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((g) => (
              <Card key={g.id}>
                <CardContent className="p-4 flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-slate-900">{g.name}</h4>
                      <Badge variant={g.isActive ? 'brand' : 'neutral'}>
                        {g.isActive ? 'Active' : 'Disabled'}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {g.categoryName} · Max {g.defaultMaxPlayers} players ·{' '}
                      {g.requiresPhysicalLocation ? 'Physical' : 'Online'}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs"
                    onClick={() => handleToggleGame(g.id, g.isActive)}
                  >
                    {g.isActive ? 'Disable' : 'Enable'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: MEETING PLACES */}
      {!loadingTab && activeTab === 'places' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-slate-700">
              Non-Bookable Changanassery Gathering Places ({places.length})
            </h3>
            <Button size="sm" onClick={() => setShowAddPlace(!showAddPlace)}>
              <Plus className="h-4 w-4" />
              Add Meeting Place
            </Button>
          </div>

          {showAddPlace && (
            <Card className="border-brand-200 bg-brand-50/30">
              <CardContent className="p-4">
                <form onSubmit={handleCreatePlace} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Input
                    placeholder="Place Name (e.g. Perunna Municipal Ground)"
                    value={newPlace.name}
                    onChange={(e) => setNewPlace({ ...newPlace, name: e.target.value })}
                    required
                  />
                  <select
                    value={newPlace.areaId}
                    onChange={(e) => setNewPlace({ ...newPlace, areaId: e.target.value })}
                    className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"
                  >
                    {areas.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={newPlace.placeType}
                    onChange={(e) =>
                      setNewPlace({ ...newPlace, placeType: e.target.value as any })
                    }
                    className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"
                  >
                    <option value="turf">Turf</option>
                    <option value="ground">Ground</option>
                    <option value="court">Court</option>
                    <option value="park">Park</option>
                    <option value="community_centre">Community Centre</option>
                  </select>
                  <Input
                    placeholder="Address / Landmark"
                    value={newPlace.address}
                    onChange={(e) => setNewPlace({ ...newPlace, address: e.target.value })}
                  />
                  <div className="sm:col-span-2 flex justify-end gap-2">
                    <Button type="button" variant="ghost" size="sm" onClick={() => setShowAddPlace(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" size="sm">
                      Save Location
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {places.map((p) => (
              <Card key={p.id}>
                <CardContent className="p-4 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-slate-900">{p.name}</h4>
                      <Badge variant={p.isActive ? 'brand' : 'neutral'}>
                        {p.isActive ? 'Active' : 'Hidden'}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500">
                      {p.areaName} · <span className="capitalize">{p.placeType.replace('_', ' ')}</span>
                    </p>
                    {p.address && <p className="text-xs text-slate-400">{p.address}</p>}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs shrink-0"
                    onClick={() => handleTogglePlace(p.id, p.isActive)}
                  >
                    {p.isActive ? 'Hide' : 'Show'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: REPORTS */}
      {!loadingTab && activeTab === 'reports' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {(['all', 'pending', 'reviewed', 'dismissed'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setReportFilter(status)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-xs font-medium capitalize',
                  reportFilter === status
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                )}
              >
                {status}
              </button>
            ))}
          </div>

          {reports.length === 0 ? (
            <EmptyState
              icon={<Flag className="h-8 w-8 text-slate-400" />}
              title="No safety reports found"
              description="Submitted user, match, or community reports will appear here for moderation."
            />
          ) : (
            <div className="space-y-3">
              {reports.map((r) => (
                <Card key={r.id}>
                  <CardContent className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            r.status === 'pending'
                              ? 'amber'
                              : r.status === 'reviewed'
                                ? 'brand'
                                : 'neutral'
                          }
                        >
                          {r.status}
                        </Badge>
                        <span className="font-semibold text-sm text-slate-900">{r.reason}</span>
                      </div>
                      {r.details && <p className="text-xs text-slate-600">{r.details}</p>}
                      <p className="text-[11px] text-slate-400">
                        Reported by {r.reporter?.displayName || 'Unknown'}
                        {r.reportedProfile && ` · Target User: ${r.reportedProfile.displayName}`}
                        {r.match && ` · Match: ${r.match.gameName} (${r.match.matchDate})`}
                        {r.community && ` · Community: ${r.community.name}`}
                      </p>
                    </div>

                    {r.status === 'pending' && (
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 text-xs"
                          onClick={() => handleResolveReport(r.id, 'dismissed')}
                        >
                          Dismiss
                        </Button>
                        <Button
                          size="sm"
                          className="h-7 text-xs"
                          onClick={() => handleResolveReport(r.id, 'reviewed')}
                        >
                          Mark Reviewed
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 6: MODERATION (MATCHES & COMMUNITIES) */}
      {!loadingTab && activeTab === 'moderation' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardContent className="p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Recent Matches</h3>
              <div className="divide-y divide-slate-100">
                {matches.slice(0, 10).map((m) => (
                  <div key={m.id} className="flex items-center justify-between py-2.5 text-xs">
                    <div>
                      <div className="font-semibold text-slate-900">
                        {m.gameName} · {m.matchDate}
                      </div>
                      <div className="text-slate-500">
                        Host: {m.organizerName} · {m.occupied}/{m.totalCapacity} players ·{' '}
                        <span className="capitalize">{m.status}</span>
                      </div>
                    </div>
                    {m.status !== 'cancelled' && m.status !== 'completed' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs text-red-600 border-red-200 hover:bg-red-50"
                        onClick={() => handleCancelMatch(m.id)}
                      >
                        <XCircle className="h-3.5 w-3.5 mr-1" />
                        Cancel
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Gaming Communities</h3>
              <div className="divide-y divide-slate-100">
                {communities.map((c) => (
                  <div key={c.id} className="flex items-center justify-between py-2.5 text-xs">
                    <div>
                      <div className="font-semibold text-slate-900">{c.name}</div>
                      <div className="text-slate-500">
                        {c.gameName} · {c.memberCount} members ·{' '}
                        {c.isActive ? 'Active' : 'Deactivated'}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs"
                      onClick={() => handleToggleCommunity(c.id, c.isActive)}
                    >
                      {c.isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
