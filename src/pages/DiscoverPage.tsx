import { useAuth } from '@clerk/react';
import {
  CalendarDays,
  Compass,
  Globe,
  MapPin,
  RefreshCw,
  Search,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AISearchModal } from '@/components/AISearchModal';
import { PhasePlaceholder } from '@/components/PhasePlaceholder';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { profileService } from '@/services/api';
import type {
  AreaSummary,
  DiscoveryFilters,
  DiscoveryPlayerItem,
  GameCategorySlug,
  GameSummary,
  LanguageSummary,
  PlayingStyle,
  SkillLevel,
} from '@/types';
import { cn } from '@/utils/cn';

export function DiscoverPage() {
  const { pathname } = useLocation();
  const isMatches = pathname.startsWith('/discover/matches');
  const { getToken } = useAuth();

  // Reference options
  const [games, setGames] = useState<GameSummary[]>([]);
  const [areas, setAreas] = useState<AreaSummary[]>([]);
  const [languages, setLanguages] = useState<LanguageSummary[]>([]);
  const [optionsLoading, setOptionsLoading] = useState(true);

  // Filters state
  const [category, setCategory] = useState<GameCategorySlug | ''>('');
  const [selectedGameId, setSelectedGameId] = useState<string>('');
  const [selectedAreaId, setSelectedAreaId] = useState<string>('');
  const [selectedLanguageId, setSelectedLanguageId] = useState<string>('');
  const [selectedSkillLevel, setSelectedSkillLevel] = useState<SkillLevel | ''>(
    ''
  );
  const [selectedPlayingStyle, setSelectedPlayingStyle] = useState<
    PlayingStyle | ''
  >('');
  const [availability, setAvailability] = useState<
    'all' | 'instant' | 'weekday' | 'weekend'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  // Results state
  const [players, setPlayers] = useState<DiscoveryPlayerItem[]>([]);
  const [totalPlayers, setTotalPlayers] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check if currently selected game or category is online
  const selectedGame = games.find((g) => g.id === selectedGameId);
  const isOnlineSelected =
    category === 'online' ||
    (selectedGame && !selectedGame.requiresPhysicalLocation);

  // Load reference options on mount
  useEffect(() => {
    async function loadOptions() {
      try {
        setOptionsLoading(true);
        const res = await profileService.getOptions();
        setGames(res.data.games);
        setAreas(res.data.areas);
        setLanguages(res.data.languages);
      } catch (err) {
        console.error('Failed to load filter options:', err);
      } finally {
        setOptionsLoading(false);
      }
    }
    loadOptions();
  }, []);

  // Fetch players with applied filters
  const fetchPlayers = useCallback(
    async (currentPage = page) => {
      try {
        setLoading(true);
        setError(null);
        const token = await getToken();

        const filters: DiscoveryFilters = {
          page: currentPage,
          limit: 12,
        };

        if (category) filters.category = category;
        if (selectedGameId) filters.gameId = selectedGameId;
        if (!isOnlineSelected && selectedAreaId)
          filters.areaId = selectedAreaId;
        if (selectedLanguageId) filters.languageId = selectedLanguageId;
        if (selectedSkillLevel) filters.skillLevel = selectedSkillLevel;
        if (selectedPlayingStyle) filters.playingStyle = selectedPlayingStyle;
        if (availability !== 'all') filters.availability = availability;
        if (searchQuery.trim()) filters.search = searchQuery.trim();

        const res = await profileService.discoverPlayers(filters, token);
        setPlayers(res.data.players);
        setTotalPlayers(res.data.pagination.total);
        setTotalPages(res.data.pagination.totalPages);
      } catch (err: unknown) {
        const message =
          err instanceof Error
            ? err.message
            : 'Failed to discover players from database.';
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [
      getToken,
      page,
      category,
      selectedGameId,
      isOnlineSelected,
      selectedAreaId,
      selectedLanguageId,
      selectedSkillLevel,
      selectedPlayingStyle,
      availability,
      searchQuery,
    ]
  );

  useEffect(() => {
    fetchPlayers(page);
  }, [fetchPlayers, page]);

  // Handle filter resets
  const handleResetFilters = () => {
    setCategory('');
    setSelectedGameId('');
    setSelectedAreaId('');
    setSelectedLanguageId('');
    setSelectedSkillLevel('');
    setSelectedPlayingStyle('');
    setAvailability('all');
    setSearchQuery('');
    setPage(1);
  };

  const hasActiveFilters = Boolean(
    category ||
    selectedGameId ||
    selectedAreaId ||
    selectedLanguageId ||
    selectedSkillLevel ||
    selectedPlayingStyle ||
    availability !== 'all' ||
    searchQuery.trim()
  );

  // Filter games dropdown by selected category
  const filteredGames = category
    ? games.filter((g) => g.category === category)
    : games;

  return (
    <div className="space-y-6">
      {/* Tab Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/discover/players"
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
              !isMatches
                ? 'bg-brand-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            )}
          >
            <Users className="h-4 w-4" />
            Find Players
          </Link>
          <Link
            to="/discover/matches"
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
              isMatches
                ? 'bg-brand-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            )}
          >
            <CalendarDays className="h-4 w-4" />
            Discover Matches
          </Link>
          <button
            type="button"
            onClick={() => setIsAiModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50/80 px-3.5 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-100 transition-colors shadow-sm"
          >
            <Sparkles className="h-4 w-4 text-brand-600" />
            AI Search
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Compass className="h-4 w-4 text-brand-600" />
          <span>
            Physical games: Changanassery Town, Perunna, Vazhappally, Kurisummoodu
          </span>
        </div>
      </div>

      {isMatches ? (
        <PhasePlaceholder
          title="Discover Matches"
          phase="Phase 5"
          description="Browse upcoming open and approval-based matches filtered by game category, game, date, Changanassery local area, language, skill level, and available positions."
          plannedCapabilities={[
            'Filter by outdoor, indoor, and online games',
            'Hide expired and cancelled matches automatically',
            'Display occupied vs. available positions',
            'Join open matches or send approval requests',
          ]}
        />
      ) : (
        <div className="space-y-6">
          {/* Filter Bar */}
          <Card className="p-4 sm:p-5">
            <div className="flex flex-col gap-4">
              {/* Search and Category Row */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search players by name..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setPage(1);
                    }}
                    className="pl-9"
                  />
                </div>

                <select
                  value={category}
                  onChange={(e) => {
                    const cat = e.target.value as GameCategorySlug | '';
                    setCategory(cat);
                    setSelectedGameId('');
                    if (cat === 'online') setSelectedAreaId('');
                    setPage(1);
                  }}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                >
                  <option value="">All Game Categories</option>
                  <option value="outdoor">Outdoor Sports</option>
                  <option value="indoor">Indoor & Recreational</option>
                  <option value="online">Online Multiplayer</option>
                </select>

                <select
                  value={selectedGameId}
                  onChange={(e) => {
                    const gId = e.target.value;
                    setSelectedGameId(gId);
                    const g = games.find((item) => item.id === gId);
                    if (g && !g.requiresPhysicalLocation) {
                      setSelectedAreaId('');
                    }
                    setPage(1);
                  }}
                  disabled={optionsLoading}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 disabled:bg-slate-50 disabled:text-slate-500"
                >
                  <option value="">All Games</option>
                  {filteredGames.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}
                    </option>
                  ))}
                </select>

                {/* Location Filter (Hidden for Online Games) */}
                {!isOnlineSelected ? (
                  <select
                    value={selectedAreaId}
                    onChange={(e) => {
                      setSelectedAreaId(e.target.value);
                      setPage(1);
                    }}
                    disabled={optionsLoading}
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 disabled:bg-slate-50 disabled:text-slate-500"
                  >
                    <option value="">All Changanassery Areas</option>
                    {areas.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 text-xs text-slate-500">
                    <Globe className="h-4 w-4 text-brand-600 shrink-0" />
                    <span>Location unrestricted for online games</span>
                  </div>
                )}
              </div>

              {/* Secondary Filters Row */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
                <select
                  value={availability}
                  onChange={(e) => {
                    setAvailability(
                      e.target.value as 'all' | 'instant' | 'weekday' | 'weekend'
                    );
                    setPage(1);
                  }}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                >
                  <option value="all">Any Availability</option>
                  <option value="instant">⚡ Available Now</option>
                  <option value="weekday">Weekday Players</option>
                  <option value="weekend">Weekend Players</option>
                </select>

                <select
                  value={selectedSkillLevel}
                  onChange={(e) => {
                    setSelectedSkillLevel(e.target.value as SkillLevel | '');
                    setPage(1);
                  }}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                >
                  <option value="">Any Skill Level</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>

                <select
                  value={selectedPlayingStyle}
                  onChange={(e) => {
                    setSelectedPlayingStyle(e.target.value as PlayingStyle | '');
                    setPage(1);
                  }}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                >
                  <option value="">Any Playing Style</option>
                  <option value="casual">Casual</option>
                  <option value="competitive">Competitive</option>
                </select>

                <select
                  value={selectedLanguageId}
                  onChange={(e) => {
                    setSelectedLanguageId(e.target.value);
                    setPage(1);
                  }}
                  disabled={optionsLoading}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 disabled:bg-slate-50 disabled:text-slate-500"
                >
                  <option value="">Any Language</option>
                  {languages.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>

                {hasActiveFilters && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleResetFilters}
                    className="col-span-2 sm:col-span-1 text-slate-600 hover:text-slate-900 h-10"
                  >
                    <X className="h-4 w-4 mr-1.5" />
                    Clear Filters
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>
              {loading
                ? 'Searching player database...'
                : totalPlayers === 1
                  ? '1 player found'
                  : `${totalPlayers} players found`}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => fetchPlayers(page)}
              disabled={loading}
              className="gap-1.5 text-xs text-slate-500 hover:text-slate-700"
            >
              <RefreshCw
                className={cn('h-3.5 w-3.5', loading && 'animate-spin')}
              />
              Refresh
            </Button>
          </div>

          {/* Error Message */}
          {error && (
            <Card className="border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <p className="font-semibold">Unable to load players</p>
              <p className="mt-1">{error}</p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => fetchPlayers(page)}
                className="mt-3 border-red-300 bg-white text-red-700 hover:bg-red-50"
              >
                Try Again
              </Button>
            </Card>
          )}

          {/* Loading Skeletons */}
          {loading && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="animate-pulse p-5">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-slate-200" />
                    <div className="space-y-2 flex-1">
                      <div className="h-4 w-28 rounded bg-slate-200" />
                      <div className="h-3 w-20 rounded bg-slate-200" />
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="h-3 w-full rounded bg-slate-200" />
                    <div className="h-3 w-4/5 rounded bg-slate-200" />
                  </div>
                  <div className="mt-4 flex gap-1.5">
                    <div className="h-5 w-16 rounded-full bg-slate-200" />
                    <div className="h-5 w-16 rounded-full bg-slate-200" />
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && players.length === 0 && (
            <EmptyState
              icon={<Users className="h-6 w-6" />}
              title="No players found"
              description="No players match your selected filters. Try broadening your game, area, or availability preferences."
              action={
                hasActiveFilters ? (
                  <Button onClick={handleResetFilters} variant="outline">
                    Reset All Filters
                  </Button>
                ) : undefined
              }
            />
          )}

          {/* Player Cards Grid */}
          {!loading && !error && players.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {players.map((player) => {
                const isInstant = player.instantAvailability?.isAvailable;

                return (
                  <Card
                    key={player.id}
                    className="flex flex-col justify-between p-5 transition-shadow hover:shadow-md border-slate-200"
                  >
                    <div className="space-y-4">
                      {/* Top Header: Avatar, Name, Area & Demo Tag */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <Avatar
                              src={player.avatarUrl}
                              name={player.displayName}
                              size="md"
                            />
                            {isInstant && (
                              <span
                                className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500 ring-2 ring-green-100"
                                title="Available Now"
                              />
                            )}
                          </div>

                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h3 className="font-semibold text-slate-900 text-sm">
                                {player.displayName}
                              </h3>
                              {player.isDemoProfile && (
                                <Badge
                                  variant="neutral"
                                  className="text-[10px] px-1.5 py-0 bg-slate-100 text-slate-600 border border-slate-200 font-normal"
                                >
                                  Demo Profile
                                </Badge>
                              )}
                            </div>

                            <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                              {player.area ? (
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3 text-brand-600 shrink-0" />
                                  <span>{player.area.name}</span>
                                </span>
                              ) : (
                                <span className="flex items-center gap-1">
                                  <Globe className="h-3 w-3 text-slate-400 shrink-0" />
                                  <span>Online Gamer</span>
                                </span>
                              )}
                              <span>•</span>
                              <span>
                                {player.ageGroup === 'below_18'
                                  ? 'Below 18'
                                  : '18+'}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Availability Pill */}
                        {isInstant ? (
                          <Badge
                            variant="brand"
                            className="shrink-0 text-[11px] gap-1 px-2 py-0.5 bg-green-50 text-green-700 border-green-200"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-green-600 animate-pulse" />
                            Available Now
                          </Badge>
                        ) : (
                          <Badge
                            variant="neutral"
                            className="shrink-0 text-[11px] text-slate-500 bg-slate-50 border-slate-200"
                          >
                            Scheduled
                          </Badge>
                        )}
                      </div>

                      {/* Bio */}
                      {player.bio && (
                        <p className="text-xs text-slate-600 line-clamp-2">
                          {player.bio}
                        </p>
                      )}

                      {/* Preferred Games */}
                      <div>
                        <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1.5">
                          Plays
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {player.games.slice(0, 3).map((g) => (
                            <span
                              key={g.id}
                              className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700 border border-slate-200/60"
                            >
                              <span>{g.name}</span>
                              {g.skillLevel && (
                                <span className="text-[10px] text-brand-700 font-medium">
                                  ({g.skillLevel[0].toUpperCase()})
                                </span>
                              )}
                            </span>
                          ))}
                          {player.games.length > 3 && (
                            <span className="text-xs text-slate-400 self-center">
                              +{player.games.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Languages */}
                      {player.languages.length > 0 && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <span className="font-medium text-slate-400 text-[11px]">
                            Speaks:
                          </span>
                          <span className="truncate">
                            {player.languages.map((l) => l.name).join(', ')}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Actions */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <Link
                        to={`/players/${player.id}`}
                        className="w-full text-center"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full justify-center text-xs"
                        >
                          <User className="h-3.5 w-3.5 mr-1" />
                          View Profile
                        </Button>
                      </Link>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {!loading && !error && totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-200 pt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
              >
                Previous
              </Button>
              <span className="text-xs text-slate-500 font-medium">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      )}

      {/* AI Search Modal */}
      <AISearchModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        initialPrompt={searchQuery}
      />
    </div>
  );
}
