import { useAuth } from '@clerk/react';
import {
  AlertCircle,
  Calendar,
  Gamepad2,
  Globe2,
  Info,
  Lock,
  MapPin,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { matchService, profileService } from '@/services/api';
import type {
  CreateMatchPayload,
  GameSummary,
  JoiningMethod,
  LanguageSummary,
  MeetingPlaceSummary,
  PlayingStyle,
  SkillLevel,
} from '@/types';

// Default player capacity suggestions per game slug
const defaultCapacities: Record<string, number> = {
  football: 10,
  cricket: 12,
  basketball: 6,
  volleyball: 8,
  tennis: 2,
  chess: 2,
  carrom: 2,
  badminton: 2,
  'table-tennis': 2,
  pool: 2,
  pubg: 4,
  bgmi: 4,
  'free-fire': 4,
  valorant: 5,
  minecraft: 4,
  fortnite: 4,
};

export function CreateMatchPage() {
  const { getToken } = useAuth();
  const navigate = useNavigate();

  const [games, setGames] = useState<GameSummary[]>([]);
  const [languages, setLanguages] = useState<LanguageSummary[]>([]);
  const [meetingPlaces, setMeetingPlaces] = useState<MeetingPlaceSummary[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);

  // Form State
  const [selectedGameId, setSelectedGameId] = useState('');
  const [matchDate, setMatchDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [startTime, setStartTime] = useState('17:30');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [totalCapacity, setTotalCapacity] = useState(10);
  const [guestCount, setGuestCount] = useState(0);
  const [meetingPlaceId, setMeetingPlaceId] = useState('');
  const [joiningMethod, setJoiningMethod] = useState<JoiningMethod>('open');
  const [preferredLanguageId, setPreferredLanguageId] = useState('');
  const [skillLevel, setSkillLevel] = useState<SkillLevel | ''>('');
  const [playingStyle, setPlayingStyle] = useState<PlayingStyle | ''>('');
  const [additionalInstructions, setAdditionalInstructions] = useState('');

  // Online Session Details
  const [roomCode, setRoomCode] = useState('');
  const [roomPassword, setRoomPassword] = useState('');
  const [joiningInstructions, setJoiningInstructions] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedGame = games.find((g) => g.id === selectedGameId);
  const isOnline = selectedGame ? !selectedGame.requiresPhysicalLocation : false;

  // Calculate capacity math
  const occupiedByHostAndGuests = 1 + guestCount;
  const openPositions = Math.max(0, totalCapacity - occupiedByHostAndGuests);
  const isOverCapacity = occupiedByHostAndGuests > totalCapacity;

  // Load initial options
  useEffect(() => {
    async function loadInitial() {
      try {
        const res = await profileService.getOptions();
        setGames(res.data.games || []);
        setLanguages(res.data.languages || []);
        if (res.data.games?.length > 0) {
          const firstGame = res.data.games[0];
          setSelectedGameId(firstGame.id);
          const defCap = defaultCapacities[firstGame.slug] || 4;
          setTotalCapacity(defCap);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load games and options');
      } finally {
        setLoadingOptions(false);
      }
    }
    loadInitial();
  }, []);

  // Update meeting places whenever selected game changes
  useEffect(() => {
    if (!selectedGameId) return;

    const game = games.find((g) => g.id === selectedGameId);
    if (!game) return;

    // Update sensible capacity default
    const defCap = defaultCapacities[game.slug] || 4;
    setTotalCapacity(defCap);
    setGuestCount(0);

    if (game.requiresPhysicalLocation) {
      matchService
        .getMeetingPlaces(selectedGameId)
        .then((res) => {
          setMeetingPlaces(res.data || []);
          if (res.data && res.data.length > 0) {
            setMeetingPlaceId(res.data[0].id);
          } else {
            setMeetingPlaceId('');
          }
        })
        .catch((err) => console.error('Failed to load meeting places', err));
    } else {
      setMeetingPlaces([]);
      setMeetingPlaceId('');
    }
  }, [selectedGameId, games]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedGameId) {
      setError('Please select a game');
      return;
    }

    if (isOverCapacity) {
      setError(
        `Total occupied (${guestCount} guests + 1 organizer) exceeds total capacity of ${totalCapacity}`
      );
      return;
    }

    if (!isOnline && !meetingPlaceId) {
      setError('Please select a meeting location for this physical game');
      return;
    }

    setIsSubmitting(true);
    try {
      const token = await getToken();

      const payload: CreateMatchPayload = {
        gameId: selectedGameId,
        matchDate,
        startTime,
        durationMinutes: Number(durationMinutes),
        totalCapacity: Number(totalCapacity),
        guestCount: Number(guestCount),
        meetingPlaceId: isOnline ? null : meetingPlaceId || null,
        joiningMethod,
        preferredLanguageId: preferredLanguageId || null,
        skillLevel: (skillLevel as SkillLevel) || null,
        playingStyle: (playingStyle as PlayingStyle) || null,
        additionalInstructions: additionalInstructions || null,
        sessionDetails: isOnline
          ? {
              roomCode: roomCode || null,
              roomPassword: roomPassword || null,
              joiningInstructions: joiningInstructions || null,
            }
          : null,
      };

      const res = await matchService.createMatch(payload, token);
      navigate(`/matches/${res.data.id}`);
    } catch (err: any) {
      setError(err.message || 'Failed to create match');
      setIsSubmitting(false);
    }
  };

  if (loadingOptions) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Create a Match
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Organize a sports game or online squad. Reserve positions for your existing friends and discover missing players.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Game & Category */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Gamepad2 className="h-5 w-5 text-brand-600" />
              1. Select Game
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Game
              </label>
              <select
                value={selectedGameId}
                onChange={(e) => setSelectedGameId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                required
              >
                {games.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name} ({(g.category || 'game').toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            {selectedGame && (
              <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                <Info className="h-4 w-4 shrink-0 text-slate-400" />
                <span>
                  {selectedGame.requiresPhysicalLocation
                    ? 'Physical game: Requires choosing an authorized Changanassery gathering location.'
                    : 'Online game: No physical location required. Private room details can be shared with confirmed players.'}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Step 2: Location (Dynamic) */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <MapPin className="h-5 w-5 text-brand-600" />
              2. Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isOnline ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-800">
                <div className="flex items-center gap-2 font-semibold">
                  <Globe2 className="h-4 w-4 text-emerald-600" />
                  <span>Online Multiplayer Mode</span>
                </div>
                <p className="mt-1 text-xs text-emerald-700">
                  This game takes place online with no geographical restrictions. Room codes and passwords are protected and revealed only to confirmed participants.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700">
                  Meeting Location (Changanassery)
                </label>
                {meetingPlaces.length > 0 ? (
                  <select
                    value={meetingPlaceId}
                    onChange={(e) => setMeetingPlaceId(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    required
                  >
                    {meetingPlaces.map((p) => {
                      const areaName =
                        typeof p.area === 'object' && p.area ? p.area.name : p.area;
                      return (
                        <option key={p.id} value={p.id}>
                          {p.name} ({areaName}) — {p.address}
                        </option>
                      );
                    })}
                  </select>
                ) : (
                  <p className="text-sm text-amber-600">
                    No predefined meeting places found for this game in Changanassery.
                  </p>
                )}
                <p className="text-xs text-slate-500">
                  Gathering spots are predefined non-bookable turfs, grounds, courts, and parks in Changanassery Town, Perunna, Vazhappally, and Kurisummoodu.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Step 3: Date, Time & Duration */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="h-5 w-5 text-brand-600" />
              3. Date & Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Match Date
              </label>
              <input
                type="date"
                value={matchDate}
                onChange={(e) => setMatchDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Start Time (Asia/Kolkata)
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Duration (minutes)
              </label>
              <select
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              >
                <option value={30}>30 mins</option>
                <option value={45}>45 mins</option>
                <option value={60}>60 mins (1 hr)</option>
                <option value={90}>90 mins (1.5 hrs)</option>
                <option value={120}>120 mins (2 hrs)</option>
                <option value={180}>180 mins (3 hrs)</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Step 4: Capacity & Guest Reservations */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="h-5 w-5 text-brand-600" />
              4. Capacity & Guest Reservations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Total Players Required
                </label>
                <input
                  type="number"
                  min={2}
                  max={50}
                  value={totalCapacity}
                  onChange={(e) => setTotalCapacity(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  required
                />
                <p className="mt-1 text-xs text-slate-500">
                  Total player capacity needed for the match.
                </p>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Existing Guest Friends (Excluding You)
                </label>
                <input
                  type="number"
                  min={0}
                  max={totalCapacity - 1}
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
                <p className="mt-1 text-xs text-slate-500">
                  Friends already with you who do not have TeamUp accounts.
                </p>
              </div>
            </div>

            {/* Live calculation banner */}
            <div
              className={`rounded-lg p-3 text-xs ${
                isOverCapacity
                  ? 'border border-red-200 bg-red-50 text-red-800'
                  : 'border border-brand-200 bg-brand-50 text-brand-900'
              }`}
            >
              <div className="flex items-center justify-between font-semibold">
                <span>Capacity Breakdown:</span>
                <span>
                  {occupiedByHostAndGuests} / {totalCapacity} Occupied
                </span>
              </div>
              <p className="mt-1">
                • 1 Authenticated Organizer (You) + {guestCount} Reserved Guest
                positions = <strong>{occupiedByHostAndGuests} spots reserved</strong>.
              </p>
              <p className="mt-0.5">
                • <strong>{openPositions} positions open</strong> for new TeamUp
                players to join.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Step 5: Joining Method */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="h-5 w-5 text-brand-600" />
              5. Joining Method
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <label
                className={`flex cursor-pointer flex-col justify-between rounded-lg border p-4 transition-all ${
                  joiningMethod === 'open'
                    ? 'border-brand-600 bg-brand-50/50 ring-1 ring-brand-600'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-900">
                      ⚡ Open Match
                    </span>
                    <input
                      type="radio"
                      name="joiningMethod"
                      value="open"
                      checked={joiningMethod === 'open'}
                      onChange={() => setJoiningMethod('open')}
                      className="text-brand-600"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">
                    Eligible players can join directly while spots are open.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer flex-col justify-between rounded-lg border p-4 transition-all ${
                  joiningMethod === 'approval'
                    ? 'border-brand-600 bg-brand-50/50 ring-1 ring-brand-600'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-900">
                      🔒 Approval Based
                    </span>
                    <input
                      type="radio"
                      name="joiningMethod"
                      value="approval"
                      checked={joiningMethod === 'approval'}
                      onChange={() => setJoiningMethod('approval')}
                      className="text-brand-600"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">
                    Players submit a join request. You review their profile and approve.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer flex-col justify-between rounded-lg border p-4 transition-all ${
                  joiningMethod === 'private'
                    ? 'border-brand-600 bg-brand-50/50 ring-1 ring-brand-600'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-900">
                      🛡️ Private Match
                    </span>
                    <input
                      type="radio"
                      name="joiningMethod"
                      value="private"
                      checked={joiningMethod === 'private'}
                      onChange={() => setJoiningMethod('private')}
                      className="text-brand-600"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">
                    Hidden from public discovery. Only directly invited players can join.
                  </p>
                </div>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Step 6: Preferences & Instructions (Optional) */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand-600" />
              6. Preferences & Notes (Optional)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Preferred Language
                </label>
                <select
                  value={preferredLanguageId}
                  onChange={(e) => setPreferredLanguageId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="">No preference</option>
                  {languages.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Target Skill Level
                </label>
                <select
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(e.target.value as any)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="">Any skill level</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Playing Style
                </label>
                <select
                  value={playingStyle}
                  onChange={(e) => setPlayingStyle(e.target.value as any)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                >
                  <option value="">Any style</option>
                  <option value="casual">Casual & Friendly</option>
                  <option value="competitive">Competitive</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Additional Instructions
              </label>
              <textarea
                rows={3}
                value={additionalInstructions}
                onChange={(e) => setAdditionalInstructions(e.target.value)}
                placeholder="E.g. Please bring extra football boots; warm-up starts 10 mins before time..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>
          </CardContent>
        </Card>

        {/* Step 7: Online Session Details (If Online) */}
        {isOnline && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Lock className="h-5 w-5 text-brand-600" />
                7. Private Online Lobby Credentials (Optional)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Room Code / Lobby ID
                  </label>
                  <input
                    type="text"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value)}
                    placeholder="e.g. 784920"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Room Password
                  </label>
                  <input
                    type="text"
                    value={roomPassword}
                    onChange={(e) => setRoomPassword(e.target.value)}
                    placeholder="e.g. teamup2026"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Joining Instructions / Discord / In-game voice details
                </label>
                <input
                  type="text"
                  value={joiningInstructions}
                  onChange={(e) => setJoiningInstructions(e.target.value)}
                  placeholder="e.g. Join Discord channel or send in-game friend request 10 mins early"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>

              <p className="text-xs text-slate-500">
                🔒 Security Note: Room details are strictly protected by the backend and revealed only to confirmed participants.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Submit Action */}
        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/discover/matches')}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting || isOverCapacity}
            className="min-w-36"
          >
            {isSubmitting ? 'Creating Match...' : 'Create Match'}
          </Button>
        </div>
      </form>
    </div>
  );
}
