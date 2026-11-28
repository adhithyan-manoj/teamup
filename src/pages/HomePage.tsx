import { useAuth } from '@clerk/react';
import {
  Calendar,
  Clock,
  Compass,
  Gamepad2,
  Globe2,
  MapPin,
  Plus,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { AISearchModal } from '@/components/AISearchModal';
import { matchmakingService } from '@/services/api';
import type {
  PersonalizedRecommendations,
  RecommendedMatchItem,
  RecommendedPlayerItem,
} from '@/types';

type CategoryTab = 'for_you' | 'outdoor' | 'indoor' | 'online';

const categoryTabs: { id: CategoryTab; label: string }[] = [
  { id: 'for_you', label: 'For You' },
  { id: 'outdoor', label: 'Outdoor' },
  { id: 'indoor', label: 'Indoor' },
  { id: 'online', label: 'Online' },
];

export function HomePage() {
  const { getToken } = useAuth();
  const [activeTab, setActiveTab] = useState<CategoryTab>('for_you');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  const [recommendations, setRecommendations] =
    useState<PersonalizedRecommendations>({
      recommendedMatches: [],
      recommendedPlayers: [],
    });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const token = await getToken();
        const res = await matchmakingService.getRecommendations(
          token,
          activeTab
        );
        setRecommendations(res.data);
      } catch (err) {
        console.error('Failed to load personalized recommendations', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [activeTab, getToken]);

  return (
    <div className="space-y-8">
      {/* Welcome Banner & Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome back
            </h1>
            <Badge variant="brand">Smart Matchmaking</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Find your people. Play together in Changanassery and online.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/discover/players">
            <Button variant="outline">
              <Compass className="h-4 w-4" />
              Find Players
            </Button>
          </Link>
          <Link to="/matches/create">
            <Button>
              <Plus className="h-4 w-4" />
              Create Match
            </Button>
          </Link>
        </div>
      </div>

      {/* AI Search Card */}
      <Card className="border-brand-200 bg-gradient-to-r from-brand-50/70 via-white to-emerald-50/30 shadow-sm">
        <CardContent className="p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-sm text-slate-900">
                    AI Natural Language Matchmaking
                  </h3>
                  <Badge variant="brand" className="text-[10px]">Active</Badge>
                </div>
                <p className="text-xs text-slate-500">
                  Search players & matches across Changanassery with natural conversational prompts
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsAiModalOpen(true);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. Find 2 Malayalam PUBG players tonight"
                className="h-9 w-full sm:w-72 rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
              <Button
                type="submit"
                size="sm"
                className="gap-1.5 whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5" />
                AI Search
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>

      {/* Category Tabs Bar */}
      <div className="flex border-b border-slate-200">
        {categoryTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
              activeTab === tab.id
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Section 1: Recommended Matches */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-brand-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Recommended Matches for You
            </h2>
          </div>
          <Link
            to="/discover/matches"
            className="text-xs font-semibold text-brand-600 hover:underline"
          >
            View all matches →
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="p-4">
                <Skeleton className="h-6 w-1/3 mb-2" />
                <Skeleton className="h-4 w-2/3 mb-4" />
                <Skeleton className="h-8 w-full" />
              </Card>
            ))}
          </div>
        ) : recommendations.recommendedMatches.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recommendations.recommendedMatches.map((match: RecommendedMatchItem) => (
              <Card
                key={match.id}
                className="flex flex-col justify-between transition-all hover:border-slate-300 hover:shadow-sm"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 text-sm">
                          {match.game.name}
                        </span>
                        <span className="text-xs text-slate-500">
                          • {match.game.category}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Host: {match.organizer.displayName}
                      </p>
                    </div>

                    <Badge variant="brand" className="font-bold text-xs">
                      {match.compatibilityScore}% Match
                    </Badge>
                  </div>

                  {/* Matching Reasons */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {match.reasons.map((r, idx) => (
                      <span
                        key={idx}
                        className="rounded bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand-700"
                      >
                        ✓ {r}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>{match.matchDate}</span>
                      <span className="text-slate-400">•</span>
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      <span>{match.startTime.slice(0, 5)}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {match.meetingPlace ? (
                        <>
                          <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">
                            {match.meetingPlace.name} ({match.meetingPlace.area})
                          </span>
                        </>
                      ) : (
                        <>
                          <Globe2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                          <span className="text-emerald-700 font-medium">
                            Online Gaming Session
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
                    <span>
                      {match.occupiedSlots} of {match.totalCapacity} players
                    </span>
                    <span className="font-semibold text-brand-600">
                      {match.remainingSlots} spots left
                    </span>
                  </div>
                </CardContent>

                <div className="border-t border-slate-100 bg-slate-50/70 p-3">
                  <Link to={`/matches/${match.id}`} className="block">
                    <Button variant="outline" size="sm" className="w-full justify-center text-xs">
                      View Match Details
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Gamepad2 className="h-8 w-8 text-slate-400" />}
            title="No recommended matches right now"
            description="Create your own match or discover open games across Changanassery."
            action={
              <Link to="/matches/create">
                <Button size="sm">Create Match</Button>
              </Link>
            }
          />
        )}
      </div>

      {/* Section 2: Recommended Players */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-brand-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Recommended Teammates & Players
            </h2>
          </div>
          <Link
            to="/discover/players"
            className="text-xs font-semibold text-brand-600 hover:underline"
          >
            Explore all players →
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="p-4">
                <Skeleton className="h-10 w-10 rounded-full mb-3" />
                <Skeleton className="h-4 w-1/2 mb-2" />
                <Skeleton className="h-3 w-3/4" />
              </Card>
            ))}
          </div>
        ) : recommendations.recommendedPlayers.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommendations.recommendedPlayers.map((player: RecommendedPlayerItem) => (
              <Card
                key={player.id}
                className="flex flex-col justify-between transition-all hover:border-slate-300 hover:shadow-sm"
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={player.displayName}
                        src={player.avatarUrl || undefined}
                        className="h-11 w-11"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">
                          {player.displayName}
                        </h4>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <span>{player.area || 'Changanassery'}</span>
                          {player.ageGroup && (
                            <span>• {player.ageGroup === 'below_18' ? 'Minor' : '18+'}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <Badge variant="brand" className="font-bold text-xs">
                      {player.compatibilityScore}%
                    </Badge>
                  </div>

                  {/* Matching Reasons */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {player.reasons.map((r, idx) => (
                      <span
                        key={idx}
                        className="rounded bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand-700"
                      >
                        ✓ {r}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <Badge variant="neutral" className="text-[10px]">
                      Plays: {player.topGame}
                    </Badge>
                    {player.skillLevel && (
                      <Badge variant="neutral" className="text-[10px]">
                        {player.skillLevel}
                      </Badge>
                    )}
                    {player.instantAvailable && (
                      <Badge variant="amber" className="text-[10px]">
                        ⚡ Available Now
                      </Badge>
                    )}
                  </div>
                </CardContent>

                <div className="border-t border-slate-100 bg-slate-50/70 p-3">
                  <Link to={`/players/${player.id}`} className="block">
                    <Button variant="outline" size="sm" className="w-full justify-center text-xs">
                      View Player Profile
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Users className="h-8 w-8 text-slate-400" />}
            title="No player recommendations found"
            description="Explore players in Changanassery to connect and invite to matches."
            action={
              <Link to="/discover/players">
                <Button size="sm" variant="outline">
                  Browse Players
                </Button>
              </Link>
            }
          />
        )}
      </div>

      {/* AI Search Modal */}
      <AISearchModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        initialPrompt={searchQuery}
      />
    </div>
  );
}
