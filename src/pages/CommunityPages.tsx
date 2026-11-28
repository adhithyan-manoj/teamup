import { useAuth } from '@clerk/react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  LogOut,
  MessageSquare,
  Plus,
  Search,
  UserPlus,
  Users,
  X,
  Zap,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { profileService, socialService } from '@/services/api';
import type {
  CommunityItem,
  CreateCommunityPayload,
  FullCommunityDetails,
  GameSummary,
} from '@/types';

/**
 * COMMUNITIES DIRECTORY PAGE
 */
export function CommunitiesPage() {
  const { getToken, isSignedIn } = useAuth();
  const navigate = useNavigate();

  // State
  const [communities, setCommunities] = useState<CommunityItem[]>([]);
  const [games, setGames] = useState<GameSummary[]>([]);
  const [selectedGameId, setSelectedGameId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Create Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [gameId, setGameId] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch games & communities
  const loadData = async () => {
    setIsLoading(true);
    try {
      const token = isSignedIn ? await getToken() : null;
      const [commsRes, optRes] = await Promise.all([
        socialService.getCommunities(
          {
            gameId: selectedGameId || undefined,
            search: searchQuery.trim() || undefined,
          },
          token
        ),
        profileService.getOptions(),
      ]);

      setCommunities(commsRes.data);
      setGames(optRes.data.games);
      if (!gameId && optRes.data.games.length > 0) {
        setGameId(optRes.data.games[0].id);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load gaming communities');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedGameId, searchQuery, isSignedIn]);

  // Handle Join Community
  const handleJoin = async (communityId: string, communityName: string) => {
    if (!isSignedIn) {
      navigate('/sign-in');
      return;
    }
    try {
      const token = await getToken();
      await socialService.joinCommunity(communityId, token);
      setActionSuccess(`Joined ${communityName}! You now have access to the community group chat.`);
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to join community');
    }
  };

  // Handle Create Community
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignedIn) {
      navigate('/sign-in');
      return;
    }
    if (!name.trim() || !description.trim() || !gameId) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const token = await getToken();
      const payload: CreateCommunityPayload = {
        name: name.trim(),
        description: description.trim(),
        gameId,
        imageUrl: imageUrl.trim() || undefined,
      };

      const res = await socialService.createCommunity(payload, token);
      setActionSuccess(res.data.message);
      setShowCreateModal(false);
      setName('');
      setDescription('');
      setImageUrl('');
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to create community');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Alerts */}
      {errorMsg && (
        <div className="mb-6 flex items-center justify-between rounded-lg bg-red-50 p-4 text-sm text-red-700 border border-red-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-red-500 hover:text-red-700">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {actionSuccess && (
        <div className="mb-6 flex items-center justify-between rounded-lg bg-emerald-50 p-4 text-sm text-emerald-800 border border-emerald-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            <span>{actionSuccess}</span>
          </div>
          <button onClick={() => setActionSuccess(null)} className="text-emerald-500 hover:text-emerald-700">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Hero Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-3">
            <Users className="h-7 w-7 text-brand-600" />
            Gaming Communities
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Connect with permanent local sports hubs and online squads in Changanassery and beyond.
          </p>
        </div>

        <div>
          <Button
            onClick={() => {
              if (!isSignedIn) {
                navigate('/sign-in');
              } else {
                setShowCreateModal(true);
              }
            }}
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Create Community
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="mb-8 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search communities by name or description..."
            className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 shadow-sm"
          />
        </div>

        <select
          value={selectedGameId}
          onChange={(e) => setSelectedGameId(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 shadow-sm"
        >
          <option value="">All Games ({games.length})</option>
          {games.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      {/* Communities Grid */}
      {isLoading ? (
        <div className="py-20 text-center text-sm text-slate-400">Loading communities...</div>
      ) : communities.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center text-slate-500">
            <Users className="mx-auto h-12 w-12 text-slate-300 mb-3" />
            <h3 className="text-base font-bold text-slate-800">No Communities Found</h3>
            <p className="mt-1 text-xs text-slate-500">
              Try adjusting your search filters or be the first to start a community for your favorite game.
            </p>
            <div className="mt-4">
              <Button size="sm" onClick={() => setShowCreateModal(true)}>
                <Plus className="h-4 w-4 mr-1" />
                Start Community
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map((c) => (
            <Card
              key={c.id}
              className="flex flex-col justify-between overflow-hidden border border-slate-200 transition hover:shadow-md"
            >
              <div className="p-5">
                {/* Header: Game Badge & Member Count */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="brand" className="font-semibold text-xs">
                    {c.game.name}
                  </Badge>
                  <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-slate-400" />
                    {c.memberCount} {c.memberCount === 1 ? 'member' : 'members'}
                  </span>
                </div>

                {/* Title & Description */}
                <Link to={`/communities/${c.id}`} className="group block">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-600 transition">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {c.description}
                  </p>
                </Link>
              </div>

              {/* Footer: Creator & Actions */}
              <div className="border-t border-slate-100 bg-slate-50/60 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Avatar
                    name={c.creator.displayName}
                    src={c.creator.avatarUrl || undefined}
                    className="h-7 w-7 text-[10px]"
                  />
                  <span className="text-xs text-slate-600 truncate font-medium">
                    {c.creator.displayName}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {c.isMember ? (
                    <Link to={`/communities/${c.id}`}>
                      <Badge variant="neutral" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Joined
                      </Badge>
                    </Link>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleJoin(c.id, c.name)}
                      className="text-xs h-8 px-3"
                    >
                      Join
                    </Button>
                  )}
                  <Link to={`/communities/${c.id}`}>
                    <Button size="sm" variant="secondary" className="text-xs h-8 px-2.5">
                      View
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* CREATE COMMUNITY MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Users className="h-5 w-5 text-brand-600" />
                Create New Community
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Community Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Changanassery Football Club, Vazhappally Badminton Squad"
                  maxLength={60}
                  required
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Dedicated Game <span className="text-red-500">*</span>
                </label>
                <select
                  value={gameId}
                  onChange={(e) => setGameId(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  {games.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name} ({g.categoryName || g.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What is this community about? When do you usually play?"
                  rows={4}
                  maxLength={500}
                  required
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <Button variant="outline" size="sm" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  disabled={isSubmitting || !name.trim() || !description.trim()}
                  className="bg-brand-600 hover:bg-brand-700 text-white"
                >
                  {isSubmitting ? 'Creating...' : 'Create Community'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * COMMUNITY DETAILS & ROSTER PAGE
 */
export function CommunityDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { getToken, isSignedIn } = useAuth();
  const navigate = useNavigate();

  const [community, setCommunity] = useState<FullCommunityDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [isActionSubmitting, setIsActionSubmitting] = useState(false);

  const fetchCommunity = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const token = isSignedIn ? await getToken() : null;
      const res = await socialService.getCommunityById(id, token);
      setCommunity(res.data);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load community details');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunity();
  }, [id, isSignedIn]);

  const handleJoin = async () => {
    if (!isSignedIn) {
      navigate('/sign-in');
      return;
    }
    if (!id || isActionSubmitting) return;
    setIsActionSubmitting(true);
    try {
      const token = await getToken();
      await socialService.joinCommunity(id, token);
      setActionSuccess('You are now a member of this community!');
      await fetchCommunity();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to join community');
    } finally {
      setIsActionSubmitting(false);
    }
  };

  const handleLeave = async () => {
    if (!id || isActionSubmitting) return;
    setIsActionSubmitting(true);
    try {
      const token = await getToken();
      await socialService.leaveCommunity(id, token);
      setActionSuccess('You have left the community.');
      await fetchCommunity();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to leave community');
    } finally {
      setIsActionSubmitting(false);
    }
  };

  if (isLoading) {
    return <div className="py-24 text-center text-sm text-slate-400">Loading community...</div>;
  }

  if (!community) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-lg font-bold text-slate-800">Community Not Found</h2>
        <Link to="/communities" className="mt-4 inline-block">
          <Button size="sm">Back to Communities</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Back button */}
      <Link
        to="/communities"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Communities
      </Link>

      {/* Top Alerts */}
      {errorMsg && (
        <div className="mb-6 flex items-center justify-between rounded-lg bg-red-50 p-4 text-sm text-red-700 border border-red-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-red-500 hover:text-red-700">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {actionSuccess && (
        <div className="mb-6 flex items-center justify-between rounded-lg bg-emerald-50 p-4 text-sm text-emerald-800 border border-emerald-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            <span>{actionSuccess}</span>
          </div>
          <button onClick={() => setActionSuccess(null)} className="text-emerald-500 hover:text-emerald-700">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Hero Banner Card */}
      <Card className="mb-8 overflow-hidden border border-slate-200 shadow-sm">
        <div className="bg-gradient-to-r from-brand-600 to-emerald-700 p-6 sm:p-8 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white">
              {community.game.name} • {community.game.category || 'Gaming Community'}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-white/90">
              <Users className="h-4 w-4" />
              {community.memberCount} members
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold">{community.name}</h1>
          <p className="mt-3 text-sm text-white/90 max-w-2xl leading-relaxed">
            {community.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {community.isMember ? (
              <>
                <Link to={`/messages`}>
                  <Button
                    size="sm"
                    className="bg-white text-brand-700 hover:bg-slate-100 font-semibold"
                  >
                    <MessageSquare className="h-4 w-4 mr-1.5 text-brand-600" />
                    Community Messages
                  </Button>
                </Link>

                <Link to={`/matches/create?gameId=${community.game.id}`}>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/40 text-white hover:bg-white/10"
                  >
                    <Zap className="h-4 w-4 mr-1.5" />
                    Host Match for Community
                  </Button>
                </Link>

                {community.role !== 'creator' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleLeave}
                    disabled={isActionSubmitting}
                    className="border-white/40 text-white hover:bg-red-500/20"
                  >
                    <LogOut className="h-4 w-4 mr-1.5" />
                    Leave
                  </Button>
                )}
              </>
            ) : (
              <Button
                size="sm"
                onClick={handleJoin}
                disabled={isActionSubmitting}
                className="bg-white text-brand-700 hover:bg-slate-100 font-bold px-5"
              >
                <UserPlus className="h-4 w-4 mr-1.5 text-brand-600" />
                Join Community
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Roster & Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Members Roster (2 cols) */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Users className="h-5 w-5 text-brand-600" />
              Member Roster ({community.members.length})
            </h3>
          </div>

          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            {community.members.map((m) => (
              <div
                key={m.id}
                className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50/50 transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={m.displayName} src={m.avatarUrl || undefined} className="h-9 w-9 text-xs" />
                  <div className="min-w-0">
                    <Link
                      to={`/players/${m.id}`}
                      className="font-bold text-sm text-slate-900 hover:text-brand-600 truncate block"
                    >
                      {m.displayName}
                    </Link>
                    <span className="text-[11px] text-slate-400">
                      Joined {new Date(m.joinedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {m.role === 'creator' ? (
                    <Badge variant="brand" className="text-[10px]">
                      Creator
                    </Badge>
                  ) : (
                    <Badge variant="neutral" className="text-[10px]">
                      Member
                    </Badge>
                  )}

                  <Link to={`/messages?recipientId=${m.id}`}>
                    <Button size="sm" variant="outline" className="h-7 text-xs px-2">
                      <MessageSquare className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Info (1 col) */}
        <div className="space-y-6">
          <Card className="border border-slate-200 shadow-sm p-5 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              About This Hub
            </h4>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-500">Game:</span>
                <span className="font-semibold text-slate-800">{community.game.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-500">Type:</span>
                <span className="font-semibold text-slate-800">
                  {community.game.requiresPhysicalLocation
                    ? 'Changanassery Local Turf/Ground'
                    : 'Global Online Multiplayer'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-500">Founded by:</span>
                <span className="font-semibold text-slate-800">{community.creator.displayName}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500">
              Gaming communities allow regular players to form squads, organize weekly matches, and build lasting friendships.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
