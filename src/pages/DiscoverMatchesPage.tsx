import { useAuth } from '@clerk/react';
import {
  Calendar,
  Clock,
  Filter,
  Gamepad2,
  Globe2,
  MapPin,
  Plus,
  RefreshCw,
  Sparkles,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AISearchModal } from '@/components/AISearchModal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { matchService, profileService } from '@/services/api';
import type {
  AreaSummary,
  GameCategorySlug,
  GameSummary,
  JoiningMethod,
  LanguageSummary,
  MatchDiscoveryFilters,
  MatchStatus,
  MatchSummary,
} from '@/types';

export function DiscoverMatchesPage() {
  const { getToken } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [matches, setMatches] = useState<MatchSummary[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  // Reference options
  const [games, setGames] = useState<GameSummary[]>([]);
  const [areas, setAreas] = useState<AreaSummary[]>([]);
  const [languages, setLanguages] = useState<LanguageSummary[]>([]);

  // Filter state
  const category = (searchParams.get('category') as GameCategorySlug) || '';
  const gameId = searchParams.get('gameId') || '';
  const areaId = searchParams.get('areaId') || '';
  const languageId = searchParams.get('languageId') || '';
  const joiningMethod = (searchParams.get('joiningMethod') as JoiningMethod) || '';
  const status = (searchParams.get('status') as MatchStatus | 'all') || 'recruiting';
  const dateFilter = searchParams.get('date') || '';
  const page = parseInt(searchParams.get('page') || '1', 10);

  // Check if selected game or category is online
  const selectedGame = games.find((g) => g.id === gameId);
  const isOnlineSelected =
    category === 'online' ||
    (selectedGame && !selectedGame.requiresPhysicalLocation);

  // Fetch reference options
  useEffect(() => {
    async function loadOptions() {
      try {
        const res = await profileService.getOptions();
        setGames(res.data.games || []);
        setAreas(res.data.areas || []);
        setLanguages(res.data.languages || []);
      } catch (err) {
        console.error('Failed to load reference options', err);
      }
    }
    loadOptions();
  }, []);

  // Fetch matches whenever filters or page change
  useEffect(() => {
    async function loadMatches() {
      setIsLoading(true);
      setError(null);
      try {
        const token = await getToken();
        const filters: MatchDiscoveryFilters = {
          category: category || undefined,
          gameId: gameId || undefined,
          // Suppress area filter if online
          areaId: !isOnlineSelected && areaId ? areaId : undefined,
          languageId: languageId || undefined,
          joiningMethod: joiningMethod || undefined,
          status: status || 'recruiting',
          date: dateFilter || undefined,
          page,
          limit: 9,
        };

        const res = await matchService.discoverMatches(filters, token);
        setMatches(res.data.matches || []);
        setTotalMatches(res.data.pagination.total);
        setTotalPages(res.data.pagination.totalPages);
      } catch (err: any) {
        setError(err.message || 'Failed to discover matches');
      } finally {
        setIsLoading(false);
      }
    }

    loadMatches();
  }, [category, gameId, areaId, languageId, joiningMethod, status, dateFilter, page, isOnlineSelected, getToken]);

  const updateFilter = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    // If switched to online category or online game, clear areaId
    if (key === 'category' && value === 'online') {
      next.delete('areaId');
    }
    if (key === 'gameId') {
      const g = games.find((game) => game.id === value);
      if (g && !g.requiresPhysicalLocation) {
        next.delete('areaId');
      }
    }

    next.set('page', '1');
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Discover Matches
            </h1>
            <Badge variant="brand">{totalMatches} Available</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Find local sports games in Changanassery or join online gaming squads.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAiModalOpen(true)}
            className="gap-1.5 border-brand-200 bg-brand-50 text-brand-700 hover:bg-brand-100"
          >
            <Sparkles className="h-4 w-4 text-brand-600" />
            AI Search
          </Button>
          <Link to="/discover/players">
            <Button variant="outline" size="sm">
              <Users className="h-4 w-4" />
              Discover Players
            </Button>
          </Link>
          <Link to="/matches/create">
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Create Match
            </Button>
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <Card>
        <CardContent className="p-4 sm:p-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <Filter className="h-4 w-4 text-brand-600" />
                <span>Filter Matches</span>
              </div>
              {(category || gameId || areaId || languageId || joiningMethod || dateFilter || status !== 'recruiting') && (
                <button
                  onClick={clearAllFilters}
                  className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600"
                >
                  <RefreshCw className="h-3 w-3" />
                  Reset all
                </button>
              )}
            </div>

            {/* Quick Category Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => updateFilter('category', '')}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  !category
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All Games
              </button>
              <button
                onClick={() => updateFilter('category', 'outdoor')}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  category === 'outdoor'
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Outdoor Sports
              </button>
              <button
                onClick={() => updateFilter('category', 'indoor')}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  category === 'indoor'
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Indoor Games
              </button>
              <button
                onClick={() => updateFilter('category', 'online')}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  category === 'online'
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Online Multiplayer
              </button>
            </div>

            {/* Dropdown Filters Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {/* Game filter */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Game
                </label>
                <select
                  value={gameId}
                  onChange={(e) => updateFilter('gameId', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="">All Games</option>
                  {games
                    .filter((g) => !category || g.category === category)
                    .map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.name}
                      </option>
                    ))}
                </select>
              </div>

              {/* Local Area Filter (Strictly hidden for Online) */}
              {!isOnlineSelected && (
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Changanassery Locality
                  </label>
                  <select
                    value={areaId}
                    onChange={(e) => updateFilter('areaId', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  >
                    <option value="">All Localities</option>
                    {areas.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Language Filter */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Language
                </label>
                <select
                  value={languageId}
                  onChange={(e) => updateFilter('languageId', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="">All Languages</option>
                  {languages.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Filter */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Date
                </label>
                <select
                  value={dateFilter}
                  onChange={(e) => updateFilter('date', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="">All Upcoming</option>
                  <option value="today">Today</option>
                  <option value="tomorrow">Tomorrow</option>
                  <option value="upcoming">Future Matches</option>
                </select>
              </div>

              {/* Joining Method */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Joining Method
                </label>
                <select
                  value={joiningMethod}
                  onChange={(e) => updateFilter('joiningMethod', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="">Any Method</option>
                  <option value="open">⚡ Open Join</option>
                  <option value="approval">🔒 Host Approval</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => updateFilter('status', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="recruiting">Recruiting (Spots open)</option>
                  <option value="full">Full (Waiting list)</option>
                  <option value="all">All Statuses</option>
                </select>
              </div>
            </div>

            {/* Online mode notice */}
            {isOnlineSelected && (
              <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                <Globe2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Online multiplayer games have no geographical restrictions. Location filter is automatically suppressed.
                </span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Error state */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="p-5">
              <div className="flex items-center justify-between mb-4">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-5 w-16" />
              </div>
              <Skeleton className="h-4 w-3/4 mb-3" />
              <Skeleton className="h-4 w-1/2 mb-4" />
              <Skeleton className="h-8 w-full mt-4" />
            </Card>
          ))}
        </div>
      )}

      {/* Matches Grid */}
      {!isLoading && matches.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((m) => {
            const isRecruiting = m.status === 'recruiting';
            const isFull = m.status === 'full';
            const progressPercent = Math.min(
              100,
              Math.round((m.occupiedSlots / m.totalCapacity) * 100)
            );

            return (
              <Card
                key={m.id}
                className="flex flex-col justify-between transition-all hover:border-slate-300 hover:shadow-sm"
              >
                <CardContent className="p-5">
                  {/* Top Bar: Game name, Category & Status */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 text-base">
                          {m.game.name}
                        </span>
                        <span className="text-xs text-slate-500">
                          • {m.game.category}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Organized by {m.organizer.displayName}
                      </p>
                    </div>

                    <Badge
                      variant={
                        isRecruiting ? 'brand' : isFull ? 'amber' : 'neutral'
                      }
                    >
                      {m.status.toUpperCase()}
                    </Badge>
                  </div>

                  {/* Date, Time & Duration */}
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {m.matchDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {m.startTime.slice(0, 5)} ({m.durationMinutes} min)
                    </span>
                  </div>

                  {/* Location or Online Mode */}
                  <div className="mt-2.5 text-xs">
                    {m.meetingPlace ? (
                      <div className="flex items-center gap-1 text-slate-700">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span className="truncate font-medium">
                          {m.meetingPlace.name}
                        </span>
                        <span className="text-slate-400">({m.meetingPlace.area})</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-emerald-700">
                        <Globe2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span className="font-medium">Online Gaming Session</span>
                      </div>
                    )}
                  </div>

                  {/* Capacity Bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-slate-700">
                        {m.occupiedSlots} of {m.totalCapacity} players
                      </span>
                      <span
                        className={
                          m.remainingSlots > 0 ? 'text-brand-600' : 'text-amber-600'
                        }
                      >
                        {m.remainingSlots > 0
                          ? `${m.remainingSlots} spots left`
                          : 'Full'}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full transition-all ${
                          isFull ? 'bg-amber-500' : 'bg-brand-600'
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Badges: Joining Method & Preferences */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    <Badge variant={m.joiningMethod === 'open' ? 'brand' : 'neutral'}>
                      {m.joiningMethod === 'open' ? '⚡ Open Join' : '🔒 Approval'}
                    </Badge>

                    {m.skillLevel && (
                      <Badge variant="neutral">
                        Skill: {m.skillLevel}
                      </Badge>
                    )}

                    {m.preferredLanguage && (
                      <Badge variant="neutral">
                        {m.preferredLanguage}
                      </Badge>
                    )}
                  </div>
                </CardContent>

                {/* Footer Action */}
                <div className="border-t border-slate-100 bg-slate-50/70 p-4">
                  <Link to={`/matches/${m.id}`} className="block">
                    <Button variant="outline" className="w-full justify-center text-xs">
                      View Match Details
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && matches.length === 0 && (
        <EmptyState
          icon={<Gamepad2 className="h-10 w-10 text-slate-400" />}
          title="No matches found"
          description="There are currently no matches matching your active search and filter criteria."
          action={
            <Button variant="outline" onClick={clearAllFilters}>
              Reset Filters
            </Button>
          }
        />
      )}

      {/* Pagination */}
      {!isLoading && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => updateFilter('page', String(page - 1))}
          >
            Previous
          </Button>
          <span className="text-xs font-medium text-slate-600">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => updateFilter('page', String(page + 1))}
          >
            Next
          </Button>
        </div>
      )}

      {/* AI Search Modal */}
      <AISearchModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />
    </div>
  );
}
