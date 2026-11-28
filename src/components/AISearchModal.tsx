import { useAuth } from '@clerk/react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  MessageSquare,
  Search,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { aiSearchService } from '@/services/api';
import type { AISearchResponse } from '@/types';
import { cn } from '@/utils/cn';

interface AISearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

const EXAMPLE_PROMPTS = [
  'Looking for someone to play football in Perunna this evening',
  'Intermediate badminton player near Vazhappally',
  'Need Malayalam PUBG teammates for squad matches tonight',
  'Casual chess player in Changanassery Town',
  'Advanced cricket player in Kurisummoodu on weekend',
];

export function AISearchModal({
  isOpen,
  onClose,
  initialPrompt = '',
}: AISearchModalProps) {
  const { getToken } = useAuth();
  const [prompt, setPrompt] = useState(initialPrompt);
  const [target, setTarget] = useState<'both' | 'players' | 'matches'>('both');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AISearchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSearch = async (searchQuery?: string) => {
    const q = searchQuery || prompt;
    if (!q.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const token = await getToken();
      const res = await aiSearchService.search(q.trim(), target, 10, token);
      setResults(res.data);
    } catch (err: any) {
      console.error('AI search failed:', err);
      setError(
        err.message || 'Failed to complete AI search. Please check backend connection.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleExampleClick = (example: string) => {
    setPrompt(example);
    handleSearch(example);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col rounded-2xl bg-white shadow-2xl overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-brand-50 via-emerald-50/40 to-slate-50 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  AI Natural Language Matchmaking
                </h2>
                <Badge variant="brand" className="text-[10px] uppercase tracking-wider">
                  Gemini AI
                </Badge>
              </div>
              <p className="text-xs text-slate-500">
                Find players and matches in Changanassery or online with conversational queries
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search Input Bar */}
        <div className="border-b border-slate-100 p-5 bg-white space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Find 2 Malayalam PUBG players tonight, or Football in Perunna..."
                className="h-10 w-full rounded-xl border border-slate-300 bg-slate-50/50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                autoFocus
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="gap-1.5 px-5"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Search
                </>
              )}
            </Button>
          </form>

          {/* Quick Filter Pill Controls & Examples */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="font-medium text-slate-500">Target:</span>
              {(['both', 'players', 'matches'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTarget(t)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 text-xs font-medium transition-colors capitalize',
                    target === t
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="text-[11px] text-slate-400">
              Locality: Changanassery (Town, Perunna, Vazhappally, Kurisummoodu)
            </div>
          </div>

          {/* Example prompt chips */}
          {!results && !isLoading && (
            <div className="pt-2">
              <span className="text-[11px] font-medium text-slate-400">Try asking:</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {EXAMPLE_PROMPTS.map((ex, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleExampleClick(ex)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-600 hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700 transition-colors"
                  >
                    "{ex}"
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
              {error}
            </div>
          )}

          {isLoading && (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-3">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 animate-pulse">
                <Sparkles className="h-6 w-6 animate-spin" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Analyzing prompt with Gemini AI...
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Extracting game, locality, skill tier, and matching compatible players
                </p>
              </div>
            </div>
          )}

          {results && !isLoading && (
            <div className="space-y-6">
              {/* Extracted Intent Summary Card */}
              <div className="rounded-xl border border-brand-200 bg-brand-50/40 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-600" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-900">
                      Understood Search Criteria
                    </span>
                  </div>
                  <Badge
                    variant="brand"
                    className="border-brand-200 bg-white text-[10px] text-brand-700"
                  >
                    {results.source === 'gemini_ai'
                      ? `Gemini ${results.modelUsed || '2.5 Flash'}`
                      : 'Smart Query Parser'}
                  </Badge>
                </div>

                <p className="text-sm font-medium text-slate-800">
                  {results.summary}
                </p>

                {/* Extracted Filter Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {results.extractedFilters.gameName && (
                    <Badge variant="neutral" className="gap-1 bg-white text-xs">
                      🎮 Game: {results.extractedFilters.gameName}
                    </Badge>
                  )}
                  {results.extractedFilters.areaName && (
                    <Badge variant="neutral" className="gap-1 bg-white text-xs">
                      📍 Locality: {results.extractedFilters.areaName}
                    </Badge>
                  )}
                  {results.extractedFilters.skillLevel && (
                    <Badge variant="neutral" className="gap-1 bg-white text-xs capitalize">
                      🎯 Skill: {results.extractedFilters.skillLevel}
                    </Badge>
                  )}
                  {results.extractedFilters.timePreference && (
                    <Badge variant="neutral" className="gap-1 bg-white text-xs capitalize">
                      ⏱️ Time: {results.extractedFilters.timePreference}
                    </Badge>
                  )}
                  {results.extractedFilters.languageName && (
                    <Badge variant="neutral" className="gap-1 bg-white text-xs">
                      🗣️ Language: {results.extractedFilters.languageName}
                    </Badge>
                  )}
                  {results.extractedFilters.playingStyle && (
                    <Badge variant="neutral" className="gap-1 bg-white text-xs capitalize">
                      ⚡ Style: {results.extractedFilters.playingStyle}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Matching Players Section */}
              {results.players.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Users className="h-4 w-4 text-brand-600" />
                      Matching Players ({results.players.length})
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {results.players.map((player) => (
                      <Card
                        key={player.id}
                        className="overflow-hidden border border-slate-200 transition-all hover:border-brand-200 hover:shadow-sm"
                      >
                        <CardContent className="p-4 space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <Avatar
                                src={player.avatarUrl}
                                name={player.displayName}
                                size="md"
                              />
                              <div>
                                <h4 className="text-sm font-semibold text-slate-900 line-clamp-1">
                                  {player.displayName}
                                </h4>
                                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                  <MapPin className="h-3 w-3 text-slate-400" />
                                  <span>{player.areaName || 'Changanassery'}</span>
                                </div>
                              </div>
                            </div>

                            <Badge
                              variant="brand"
                              className="font-mono text-xs font-bold"
                            >
                              {player.compatibilityScore}% Match
                            </Badge>
                          </div>

                          {/* Reasons */}
                          {player.reasons.length > 0 && (
                            <div className="space-y-1 rounded-lg bg-slate-50 p-2 text-[11px] text-slate-600">
                              {player.reasons.map((reason, idx) => (
                                <div key={idx} className="flex items-center gap-1.5">
                                  <span className="text-brand-600">•</span>
                                  <span>{reason}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-100">
                            <Link to={`/players/${player.id}`} onClick={onClose}>
                              <Button size="sm" variant="outline" className="h-7 text-xs">
                                <User className="h-3.5 w-3.5" />
                                View Profile
                              </Button>
                            </Link>
                            <Link
                              to={`/messages?recipientId=${player.id}`}
                              onClick={onClose}
                            >
                              <Button size="sm" className="h-7 text-xs">
                                <MessageSquare className="h-3.5 w-3.5" />
                                Message
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching Matches Section */}
              {results.matches.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-brand-600" />
                    Matching Open Matches ({results.matches.length})
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {results.matches.map((match) => (
                      <Card
                        key={match.id}
                        className="overflow-hidden border border-slate-200 transition-all hover:border-brand-200"
                      >
                        <CardContent className="p-4 space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="text-sm font-bold text-slate-900">
                                {match.gameName}
                              </h4>
                              <p className="text-xs text-slate-500">
                                Hosted by {match.organizerName}
                              </p>
                            </div>
                            <Badge variant="brand" className="text-xs">
                              {match.availablePositions} spot(s) open
                            </Badge>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-slate-400" />
                              <span>{match.matchDate}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-slate-400" />
                              <span>{match.startTime}</span>
                            </div>
                            <div className="col-span-2 flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-slate-400" />
                              <span className="line-clamp-1">{match.locationName}</span>
                            </div>
                          </div>

                          <div className="flex justify-end pt-1 border-t border-slate-100">
                            <Link to={`/matches/${match.id}`} onClick={onClose}>
                              <Button size="sm" variant="outline" className="h-7 text-xs">
                                <ExternalLink className="h-3.5 w-3.5" />
                                View Match Details
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty Results State */}
              {results.players.length === 0 && results.matches.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center space-y-2">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                    <Search className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    No active players or matches found
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    We understood your request for {results.summary}, but no matching players or matches are currently registered for this criteria.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-3 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>AI Matchmaking active</span>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-7 text-xs">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
