import { useAuth } from '@clerk/react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Edit,
  Gamepad2,
  Globe,
  Languages,
  MapPin,
  MessageSquare,
  Plus,
  Radio,
  Save,
  Trash2,
  User,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PhasePlaceholder } from '@/components/PhasePlaceholder';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { profileService, socialService } from '@/services/api';
import type {
  AgeGroup,
  AreaSummary,
  FriendItem,
  FullPlayerProfile,
  GameSummary,
  LanguageSummary,
  PlayingStyle,
  ScheduledSlot,
  SkillLevel,
} from '@/types';
import { cn } from '@/utils/cn';

const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

// ============================================================================
// 1. PLAYER PROFILE PAGE (/profile & /players/:id)
// ============================================================================
export function PlayerProfilePage() {
  const { id } = useParams<{ id?: string }>();
  const { getToken } = useAuth();

  const [profile, setProfile] = useState<FullPlayerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Is this the logged-in user's profile?
  const [isOwner, setIsOwner] = useState(!id);
  const [friendshipStatus, setFriendshipStatus] = useState<string>('none');
  const [isUpdatingFriend, setIsUpdatingFriend] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      try {
        setLoading(true);
        setError(null);
        const token = await getToken();

        if (id) {
          // View specific player by ID
          const res = await profileService.getProfileById(id, token);
          setProfile(res.data);
          // Check if viewed profile matches current user
          const myProfile = await profileService.getMyProfile(token).catch(() => null);
          if (myProfile && myProfile.data.id === id) {
            setIsOwner(true);
          } else {
            setIsOwner(false);
            if (token) {
              const fStatus = await socialService.getFriendshipStatus(id, token).catch(() => null);
              if (fStatus?.data?.status) {
                setFriendshipStatus(fStatus.data.status);
              }
            }
          }
        } else {
          // View own profile
          const res = await profileService.getMyProfile(token);
          setProfile(res.data);
          setIsOwner(true);
        }
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Failed to load player profile';
        setError(msg);
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, [id, getToken]);

  const handleSendFriendRequest = async () => {
    if (!profile || isUpdatingFriend) return;
    setIsUpdatingFriend(true);
    try {
      const token = await getToken();
      await socialService.sendFriendRequest(profile.id, token);
      setFriendshipStatus('pending_sent');
    } catch (err: any) {
      alert(err.message || 'Failed to send friend request');
    } finally {
      setIsUpdatingFriend(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Card className="animate-pulse p-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-slate-200" />
            <div className="space-y-2 flex-1">
              <div className="h-5 w-48 rounded bg-slate-200" />
              <div className="h-4 w-32 rounded bg-slate-200" />
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <Card className="p-8 text-center border-red-200 bg-red-50">
        <AlertCircle className="mx-auto h-10 w-10 text-red-500 mb-3" />
        <h2 className="text-lg font-semibold text-red-900">Profile Not Found</h2>
        <p className="mt-1 text-sm text-red-700">{error || 'Unable to display this player.'}</p>
        <Link to="/discover/players" className="mt-4 inline-block">
          <Button variant="outline" size="sm">
            Back to Find Players
          </Button>
        </Link>
      </Card>
    );
  }

  const isInstant = profile.availability.instant.isAvailable;
  const instantExpiresAt = profile.availability.instant.expiresAt;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Profile Header Card */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="relative">
              <Avatar
                src={profile.avatarUrl}
                name={profile.displayName}
                size="lg"
                className="h-20 w-20 ring-4 ring-slate-100"
              />
              {isInstant && (
                <span
                  className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white bg-green-500 ring-2 ring-green-100"
                  title="Available Now"
                />
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  {profile.displayName}
                </h1>
                {profile.isDemoProfile && (
                  <Badge
                    variant="neutral"
                    className="text-xs bg-slate-100 text-slate-600 border border-slate-200 font-normal"
                  >
                    Demonstration Profile
                  </Badge>
                )}
                {profile.role === 'admin' && (
                  <Badge variant="brand" className="text-xs">
                    Admin
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                {profile.area ? (
                  <span className="flex items-center gap-1 font-medium text-slate-700">
                    <MapPin className="h-4 w-4 text-brand-600" />
                    <span>{profile.area.name}</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-slate-600">
                    <Globe className="h-4 w-4 text-slate-400" />
                    <span>Online Multiplayer Player</span>
                  </span>
                )}
                <span>•</span>
                <span>
                  {profile.ageGroup === 'below_18'
                    ? 'Age: Below 18'
                    : 'Age: 18 and above'}
                </span>
              </div>

              {profile.bio ? (
                <p className="text-sm text-slate-600 max-w-xl pt-1">
                  {profile.bio}
                </p>
              ) : (
                <p className="text-sm italic text-slate-400 pt-1">
                  No biography provided yet.
                </p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex sm:flex-col items-center gap-2 shrink-0">
            {isOwner ? (
              <>
                <Link to="/profile/edit" className="w-full">
                  <Button variant="outline" size="sm" className="w-full justify-center">
                    <Edit className="h-4 w-4 mr-1.5" />
                    Edit Profile
                  </Button>
                </Link>
                <Link to="/profile/availability" className="w-full">
                  <Button variant="outline" size="sm" className="w-full justify-center">
                    <Clock className="h-4 w-4 mr-1.5" />
                    Availability
                  </Button>
                </Link>
              </>
            ) : (
              <>
                {friendshipStatus === 'friends' ? (
                  <Button variant="outline" size="sm" disabled className="w-full justify-center bg-brand-50 text-brand-700 border-brand-200">
                    <UserCheck className="h-4 w-4 mr-1.5" />
                    Friends
                  </Button>
                ) : friendshipStatus === 'pending_sent' ? (
                  <Button variant="outline" size="sm" disabled className="w-full justify-center text-slate-500">
                    <Clock className="h-4 w-4 mr-1.5" />
                    Request Sent
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSendFriendRequest}
                    disabled={isUpdatingFriend}
                    className="w-full justify-center"
                  >
                    <UserPlus className="h-4 w-4 mr-1.5" />
                    {isUpdatingFriend ? 'Sending...' : 'Add Friend'}
                  </Button>
                )}
                <Link to="/matches/create" className="w-full">
                  <Button size="sm" className="w-full justify-center">
                    <Zap className="h-4 w-4 mr-1.5" />
                    Invite to Match
                  </Button>
                </Link>
                <Link to={`/messages?recipientId=${profile.id}`} className="w-full">
                  <Button variant="outline" size="sm" className="w-full justify-center">
                    <User className="h-4 w-4 mr-1.5" />
                    Send Message
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Current Availability Status Banner */}
        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Radio
              className={cn(
                'h-4 w-4',
                isInstant ? 'text-green-600 animate-pulse' : 'text-slate-400'
              )}
            />
            <span className="text-sm font-medium text-slate-700">Status:</span>
            {isInstant ? (
              <Badge
                variant="brand"
                className="bg-green-50 text-green-700 border-green-200"
              >
                Available Now
              </Badge>
            ) : (
              <Badge variant="neutral">Scheduled Availability Only</Badge>
            )}
            {isInstant && instantExpiresAt && (
              <span className="text-xs text-slate-500">
                (active until{' '}
                {new Date(instantExpiresAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
                )
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Languages className="h-3.5 w-3.5 text-slate-400" />
            <span>
              Languages:{' '}
              {profile.languages.length > 0
                ? profile.languages.map((l) => l.name).join(', ')
                : 'Not specified'}
            </span>
          </div>
        </div>
      </Card>

      {/* Preferred Games Section */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-brand-600" />
            Preferred Games ({profile.games.length})
          </h2>
          {isOwner && (
            <Link
              to="/profile/edit"
              className="text-xs font-medium text-brand-600 hover:text-brand-700 hover:underline"
            >
              Manage Games
            </Link>
          )}
        </div>

        {profile.games.length === 0 ? (
          <p className="text-sm text-slate-500 italic">No games configured.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {profile.games.map((g) => (
              <div
                key={g.id}
                className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900 text-sm">
                    {g.name}
                  </span>
                  <Badge variant="neutral" className="capitalize text-[10px]">
                    {g.category}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="font-medium text-slate-500">Skill:</span>
                  <span className="capitalize font-semibold text-brand-700">
                    {g.skillLevel || 'Casual / Any'}
                  </span>
                  <span>•</span>
                  <span className="capitalize text-slate-600">
                    {g.playingStyle || 'Casual'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Online Gaming Handles (if any) */}
      {profile.gamingProfiles.length > 0 && (
        <Card className="p-6">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
            <Globe className="h-5 w-5 text-brand-600" />
            Online Gaming Profiles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {profile.gamingProfiles.map((gp) => (
              <div
                key={gp.id}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1"
              >
                <span className="text-xs font-semibold text-slate-500 uppercase">
                  {gp.gameName}
                </span>
                <p className="font-medium text-slate-900 text-sm">
                  IGN: <span className="font-bold text-brand-700">{gp.inGameName}</span>
                </p>
                {gp.playerId && (
                  <p className="text-xs text-slate-500">ID / Tag: {gp.playerId}</p>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Weekly Availability Schedule */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Clock className="h-5 w-5 text-brand-600" />
            Weekly Playing Schedule (Asia/Kolkata)
          </h2>
          {isOwner && (
            <Link
              to="/profile/availability"
              className="text-xs font-medium text-brand-600 hover:text-brand-700 hover:underline"
            >
              Update Availability
            </Link>
          )}
        </div>

        {profile.availability.scheduled.length === 0 ? (
          <p className="text-sm text-slate-500 italic">
            No recurring weekly slots specified yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {profile.availability.scheduled.map((slot, index) => (
              <div
                key={slot.id || index}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3 text-sm"
              >
                <span className="font-medium text-slate-800">
                  {DAYS_OF_WEEK[slot.dayOfWeek]}
                </span>
                <span className="rounded bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700 border border-brand-100">
                  {slot.startTime} – {slot.endTime}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

// ============================================================================
// 2. EDIT PROFILE PAGE (/profile/edit)
// ============================================================================
export function EditProfilePage() {
  const { getToken } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Available options
  const [allGames, setAllGames] = useState<GameSummary[]>([]);
  const [allAreas, setAllAreas] = useState<AreaSummary[]>([]);
  const [allLanguages, setAllLanguages] = useState<LanguageSummary[]>([]);

  // Form state
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('18_and_above');
  const [areaId, setAreaId] = useState<string>('');

  // Selected games with skill & style
  const [selectedGames, setSelectedGames] = useState<
    Array<{
      gameId: string;
      skillLevel: SkillLevel;
      playingStyle: PlayingStyle;
    }>
  >([]);

  // Selected languages
  const [selectedLanguageIds, setSelectedLanguageIds] = useState<string[]>([]);

  // Online gaming profiles
  const [gamingProfiles, setGamingProfiles] = useState<
    Array<{
      gameId: string;
      inGameName: string;
      playerId: string;
    }>
  >([]);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const token = await getToken();
        const [optRes, profileRes] = await Promise.all([
          profileService.getOptions(),
          profileService.getMyProfile(token),
        ]);

        setAllGames(optRes.data.games);
        setAllAreas(optRes.data.areas);
        setAllLanguages(optRes.data.languages);

        const p = profileRes.data;
        setDisplayName(p.displayName || '');
        setBio(p.bio || '');
        setAgeGroup(p.ageGroup || '18_and_above');
        setAreaId(p.area?.id || '');

        setSelectedGames(
          p.games.map((g) => ({
            gameId: g.id,
            skillLevel: (g.skillLevel as SkillLevel) || 'intermediate',
            playingStyle: (g.playingStyle as PlayingStyle) || 'casual',
          }))
        );

        setSelectedLanguageIds(p.languages.map((l) => l.id));

        setGamingProfiles(
          p.gamingProfiles.map((gp) => ({
            gameId: gp.gameId,
            inGameName: gp.inGameName,
            playerId: gp.playerId || '',
          }))
        );
      } catch (err: unknown) {
        setErrorMsg(
          err instanceof Error ? err.message : 'Failed to load profile data.'
        );
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [getToken]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setErrorMsg('Display name is required');
      return;
    }
    if (selectedGames.length === 0) {
      setErrorMsg('Please select at least one preferred game');
      return;
    }
    if (selectedLanguageIds.length === 0) {
      setErrorMsg('Please select at least one language');
      return;
    }

    try {
      setSaving(true);
      setErrorMsg(null);
      setSuccessMsg(null);
      const token = await getToken();

      // 1. Update base profile
      await profileService.updateProfile(
        {
          displayName: displayName.trim(),
          bio: bio.trim() || null,
          ageGroup,
          areaId: areaId || null,
        },
        token
      );

      // 2. Update games
      await profileService.updateGames(selectedGames, token);

      // 3. Update languages
      await profileService.updateLanguages(selectedLanguageIds, token);

      // 4. Update online gaming profiles
      await profileService.updateGamingProfiles(
        gamingProfiles.filter((gp) => gp.inGameName.trim()),
        token
      );

      setSuccessMsg('Profile changes saved successfully!');
      setTimeout(() => {
        navigate('/profile');
      }, 1200);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to save changes.'
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleGame = (gameId: string) => {
    if (selectedGames.some((g) => g.gameId === gameId)) {
      setSelectedGames(selectedGames.filter((g) => g.gameId !== gameId));
    } else {
      setSelectedGames([
        ...selectedGames,
        { gameId, skillLevel: 'intermediate', playingStyle: 'casual' },
      ]);
    }
  };

  const toggleLanguage = (langId: string) => {
    if (selectedLanguageIds.includes(langId)) {
      setSelectedLanguageIds(selectedLanguageIds.filter((id) => id !== langId));
    } else {
      setSelectedLanguageIds([...selectedLanguageIds, langId]);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 max-w-3xl mx-auto">
        <Card className="animate-pulse p-6">
          <div className="h-6 w-40 bg-slate-200 rounded mb-4" />
          <div className="space-y-3">
            <div className="h-10 bg-slate-200 rounded" />
            <div className="h-20 bg-slate-200 rounded" />
          </div>
        </Card>
      </div>
    );
  }

  // Filter online games for gaming profiles entry
  const onlineGames = allGames.filter((g) => g.supportsGamingId);

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Edit Profile</h1>
          <p className="text-sm text-slate-500">
            Update your gaming interests, locality, and preferred languages.
          </p>
        </div>
        <Link to="/profile">
          <Button variant="outline" size="sm">
            Cancel
          </Button>
        </Link>
      </div>

      {errorMsg && (
        <Card className="border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {errorMsg}
        </Card>
      )}

      {successMsg && (
        <Card className="border-green-200 bg-green-50 p-4 text-sm text-green-700 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>{successMsg}</span>
        </Card>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Basic Details */}
        <Card className="p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900">Basic Information</h2>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Display Name *
            </label>
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Short Bio
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full rounded-md border border-slate-300 p-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              placeholder="Tell others when you like to play, team style, etc."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Age Group *
              </label>
              <select
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value as AgeGroup)}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
              >
                <option value="18_and_above">18 and above</option>
                <option value="below_18">Below 18</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Primary Local Area (Changanassery)
              </label>
              <select
                value={areaId}
                onChange={(e) => setAreaId(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
              >
                <option value="">Online Gamers / No Physical Area</option>
                {allAreas.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Game Preferences */}
        <Card className="p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Preferred Games *
            </h2>
            <p className="text-xs text-slate-500">
              Select games and optionally customize your skill level and playing style.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {allGames.map((g) => {
              const isSelected = selectedGames.some((sg) => sg.gameId === g.id);
              return (
                <button
                  type="button"
                  key={g.id}
                  onClick={() => toggleGame(g.id)}
                  className={cn(
                    'flex items-center justify-between rounded-lg border p-2.5 text-left text-xs font-medium transition-colors',
                    isSelected
                      ? 'border-brand-500 bg-brand-50 text-brand-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  )}
                >
                  <span>{g.name}</span>
                  {isSelected && (
                    <CheckCircle2 className="h-4 w-4 text-brand-600 shrink-0 ml-1" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Skill & Style Tuning for Selected Games */}
          {selectedGames.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
              <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Game Preferences & Styles
              </p>
              <div className="space-y-3">
                {selectedGames.map((sg) => {
                  const g = allGames.find((item) => item.id === sg.gameId);
                  if (!g) return null;

                  return (
                    <div
                      key={sg.gameId}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 bg-slate-50"
                    >
                      <span className="font-semibold text-slate-800 text-sm">
                        {g.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <select
                          value={sg.skillLevel}
                          onChange={(e) => {
                            const val = e.target.value as SkillLevel;
                            setSelectedGames(
                              selectedGames.map((item) =>
                                item.gameId === sg.gameId
                                  ? { ...item, skillLevel: val }
                                  : item
                              )
                            );
                          }}
                          className="h-8 rounded border border-slate-300 bg-white px-2 text-xs text-slate-800 focus:border-brand-600 focus:outline-none"
                        >
                          <option value="beginner">Beginner</option>
                          <option value="intermediate">Intermediate</option>
                          <option value="advanced">Advanced</option>
                        </select>

                        <select
                          value={sg.playingStyle}
                          onChange={(e) => {
                            const val = e.target.value as PlayingStyle;
                            setSelectedGames(
                              selectedGames.map((item) =>
                                item.gameId === sg.gameId
                                  ? { ...item, playingStyle: val }
                                  : item
                              )
                            );
                          }}
                          className="h-8 rounded border border-slate-300 bg-white px-2 text-xs text-slate-800 focus:border-brand-600 focus:outline-none"
                        >
                          <option value="casual">Casual</option>
                          <option value="competitive">Competitive</option>
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </Card>

        {/* Spoken Languages */}
        <Card className="p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Preferred Languages *
            </h2>
            <p className="text-xs text-slate-500">
              Used to match you with players speaking the same language.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {allLanguages.map((l) => {
              const isSelected = selectedLanguageIds.includes(l.id);
              return (
                <button
                  type="button"
                  key={l.id}
                  onClick={() => toggleLanguage(l.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                    isSelected
                      ? 'border-brand-500 bg-brand-50 text-brand-800 font-semibold'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  )}
                >
                  {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-brand-600" />}
                  <span>{l.name}</span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Online Gaming Profiles */}
        <Card className="p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Online Gaming Handles
            </h2>
            <p className="text-xs text-slate-500">
              Provide your in-game names for matchmaking and lobby coordination.
            </p>
          </div>

          <div className="space-y-3">
            {onlineGames.map((g) => {
              const existing = gamingProfiles.find((gp) => gp.gameId === g.id);
              const ign = existing?.inGameName || '';
              const pid = existing?.playerId || '';

              return (
                <div
                  key={g.id}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-3 rounded-lg border border-slate-200 bg-white"
                >
                  <span className="font-semibold text-slate-800 text-sm self-center">
                    {g.name}
                  </span>
                  <Input
                    placeholder="In-Game Name (IGN)"
                    value={ign}
                    onChange={(e) => {
                      const val = e.target.value;
                      const rest = gamingProfiles.filter(
                        (gp) => gp.gameId !== g.id
                      );
                      if (val || pid) {
                        setGamingProfiles([
                          ...rest,
                          { gameId: g.id, inGameName: val, playerId: pid },
                        ]);
                      } else {
                        setGamingProfiles(rest);
                      }
                    }}
                    className="text-xs"
                  />
                  <Input
                    placeholder="Player ID / Tag (Optional)"
                    value={pid}
                    onChange={(e) => {
                      const val = e.target.value;
                      const rest = gamingProfiles.filter(
                        (gp) => gp.gameId !== g.id
                      );
                      if (ign || val) {
                        setGamingProfiles([
                          ...rest,
                          { gameId: g.id, inGameName: ign, playerId: val },
                        ]);
                      } else {
                        setGamingProfiles(rest);
                      }
                    }}
                    className="text-xs"
                  />
                </div>
              );
            })}
          </div>
        </Card>

        <div className="flex justify-end gap-3 pt-2">
          <Link to="/profile">
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </Link>
          <Button type="submit" disabled={saving}>
            <Save className="h-4 w-4 mr-1.5" />
            {saving ? 'Saving...' : 'Save Profile Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// 3. AVAILABILITY MANAGEMENT PAGE (/profile/availability)
// ============================================================================
export function AvailabilityPage() {
  const { getToken } = useAuth();
  const [loading, setLoading] = useState(true);
  const [savingInstant, setSavingInstant] = useState(false);
  const [savingScheduled, setSavingScheduled] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Instant Availability State
  const [isInstantActive, setIsInstantActive] = useState(false);
  const [instantExpiresAt, setInstantExpiresAt] = useState<string | null>(null);
  const [selectedDuration, setSelectedDuration] = useState(60); // minutes

  // Scheduled Slots State
  const [slots, setSlots] = useState<ScheduledSlot[]>([]);

  // New slot entry form
  const [newDay, setNewDay] = useState(1); // Monday
  const [newStart, setNewStart] = useState('16:00');
  const [newEnd, setNewEnd] = useState('18:30');

  useEffect(() => {
    async function loadAvailability() {
      try {
        setLoading(true);
        const token = await getToken();
        const res = await profileService.getMyProfile(token);
        const avail = res.data.availability;

        setIsInstantActive(avail.instant.isAvailable);
        setInstantExpiresAt(avail.instant.expiresAt);
        setSlots(avail.scheduled);
      } catch (err: unknown) {
        console.error('Failed to load availability:', err);
      } finally {
        setLoading(false);
      }
    }
    loadAvailability();
  }, [getToken]);

  // Activate Instant Availability
  const handleActivateInstant = async () => {
    try {
      setSavingInstant(true);
      setFeedback(null);
      const token = await getToken();
      const res = await profileService.setInstantAvailability(
        selectedDuration,
        token
      );
      setIsInstantActive(true);
      setInstantExpiresAt(res.data.expiresAt);
      setFeedback({
        type: 'success',
        message: `Available Now status activated for ${selectedDuration} minutes!`,
      });
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Failed to activate instant availability',
      });
    } finally {
      setSavingInstant(false);
    }
  };

  // Clear Instant Availability
  const handleClearInstant = async () => {
    try {
      setSavingInstant(true);
      setFeedback(null);
      const token = await getToken();
      await profileService.clearInstantAvailability(token);
      setIsInstantActive(false);
      setInstantExpiresAt(null);
      setFeedback({
        type: 'success',
        message: 'Instant availability turned off.',
      });
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Failed to turn off instant availability',
      });
    } finally {
      setSavingInstant(false);
    }
  };

  // Add a slot to local state
  const handleAddSlot = () => {
    if (newStart >= newEnd) {
      setFeedback({
        type: 'error',
        message: 'End time must be after start time',
      });
      return;
    }
    setSlots([
      ...slots,
      { dayOfWeek: newDay, startTime: newStart, endTime: newEnd },
    ]);
  };

  // Remove a slot from local state
  const handleRemoveSlot = (index: number) => {
    setSlots(slots.filter((_, i) => i !== index));
  };

  // Save Scheduled Slots to Backend
  const handleSaveScheduled = async () => {
    try {
      setSavingScheduled(true);
      setFeedback(null);
      const token = await getToken();
      const res = await profileService.setScheduledAvailability(slots, token);
      setSlots(res.data);
      setFeedback({
        type: 'success',
        message: 'Weekly schedule saved successfully!',
      });
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Failed to save weekly schedule',
      });
    } finally {
      setSavingScheduled(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 max-w-3xl mx-auto">
        <Card className="animate-pulse p-6">
          <div className="h-6 w-40 bg-slate-200 rounded mb-4" />
          <div className="h-24 bg-slate-200 rounded" />
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Player Availability
          </h1>
          <p className="text-sm text-slate-500">
            Toggle your instant playing status and manage your weekly schedule.
          </p>
        </div>
        <Link to="/profile">
          <Button variant="outline" size="sm">
            Back to Profile
          </Button>
        </Link>
      </div>

      {feedback && (
        <Card
          className={cn(
            'p-4 text-sm flex items-center gap-2',
            feedback.type === 'success'
              ? 'border-green-200 bg-green-50 text-green-700'
              : 'border-red-200 bg-red-50 text-red-700'
          )}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </Card>
      )}

      {/* 1. Instant Availability (Available Now) */}
      <Card className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Zap
                className={cn(
                  'h-5 w-5',
                  isInstantActive ? 'text-green-600' : 'text-slate-400'
                )}
              />
              <h2 className="text-base font-bold text-slate-900">
                Instant Availability (Available Now)
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-lg">
              Let other players and match organizers in Changanassery know you
              are ready to play immediately. Automatically expires in the database.
            </p>
          </div>

          {isInstantActive ? (
            <Badge
              variant="brand"
              className="bg-green-50 text-green-700 border-green-200 text-xs px-2.5 py-1"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-green-600 animate-pulse mr-1.5" />
              Active
            </Badge>
          ) : (
            <Badge variant="neutral" className="text-xs">
              Inactive
            </Badge>
          )}
        </div>

        {isInstantActive ? (
          <div className="rounded-lg border border-green-200 bg-green-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-green-900 text-sm">
                You are currently marked as Available Now!
              </p>
              {instantExpiresAt && (
                <p className="text-xs text-green-700 mt-0.5">
                  Expires at:{' '}
                  {new Date(instantExpiresAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}{' '}
                  ({new Date(instantExpiresAt).toLocaleDateString()})
                </p>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearInstant}
              disabled={savingInstant}
              className="border-green-300 bg-white text-green-800 hover:bg-green-100"
            >
              {savingInstant ? 'Turning off...' : 'Turn Off Available Now'}
            </Button>
          </div>
        ) : (
          <div className="space-y-4 pt-2">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">
                Select Duration:
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: '30 Minutes', mins: 30 },
                  { label: '1 Hour', mins: 60 },
                  { label: '2 Hours', mins: 120 },
                  { label: '4 Hours', mins: 240 },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.mins}
                    onClick={() => setSelectedDuration(item.mins)}
                    className={cn(
                      'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                      selectedDuration === item.mins
                        ? 'border-brand-500 bg-brand-50 text-brand-800 font-semibold'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleActivateInstant}
              disabled={savingInstant}
              className="gap-2"
            >
              <Zap className="h-4 w-4" />
              {savingInstant
                ? 'Activating...'
                : `Go Available Now for ${selectedDuration} mins`}
            </Button>
          </div>
        )}
      </Card>

      {/* 2. Scheduled Weekly Availability */}
      <Card className="p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-brand-600" />
            <h2 className="text-base font-bold text-slate-900">
              Weekly Scheduled Availability
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Specify recurring weekly slots in <span className="font-semibold text-slate-700">Asia/Kolkata</span> time. Used by TeamUp matchmaking to calculate match compatibility.
          </p>
        </div>

        {/* Existing Slots List */}
        <div className="space-y-2">
          {slots.length === 0 ? (
            <p className="text-xs italic text-slate-400 py-2">
              No weekly slots configured. Add your first time slot below.
            </p>
          ) : (
            slots.map((slot, idx) => (
              <div
                key={slot.id || idx}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-slate-800">
                    {DAYS_OF_WEEK[slot.dayOfWeek]}
                  </span>
                  <Badge variant="brand" className="text-xs font-normal">
                    {slot.startTime} – {slot.endTime}
                  </Badge>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveSlot(idx)}
                  className="text-slate-400 hover:text-red-600 transition-colors p-1"
                  title="Remove slot"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Add New Slot Row */}
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 space-y-3">
          <p className="text-xs font-semibold text-slate-700">Add Time Slot</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] text-slate-500 block mb-1">
                Day of Week
              </label>
              <select
                value={newDay}
                onChange={(e) => setNewDay(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-slate-900 focus:border-brand-600 focus:outline-none"
              >
                {DAYS_OF_WEEK.map((day, idx) => (
                  <option key={idx} value={idx}>
                    {day}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] text-slate-500 block mb-1">
                Start Time (HH:mm)
              </label>
              <Input
                type="time"
                value={newStart}
                onChange={(e) => setNewStart(e.target.value)}
                className="text-xs"
              />
            </div>

            <div>
              <label className="text-[11px] text-slate-500 block mb-1">
                End Time (HH:mm)
              </label>
              <Input
                type="time"
                value={newEnd}
                onChange={(e) => setNewEnd(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAddSlot}
            className="w-full sm:w-auto"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Add Slot to Schedule
          </Button>
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <Button
            onClick={handleSaveScheduled}
            disabled={savingScheduled}
            className="gap-2"
          >
            <Save className="h-4 w-4" />
            {savingScheduled ? 'Saving Schedule...' : 'Save Weekly Schedule'}
          </Button>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// 4. PLACEHOLDERS FOR FUTURE PHASES
// ============================================================================
// ============================================================================
// 4. FRIENDS MANAGEMENT PAGE
// ============================================================================
export function FriendsPage() {
  const { getToken, isSignedIn } = useAuth();

  const [activeTab, setActiveTab] = useState<'friends' | 'requests'>('friends');
  const [friends, setFriends] = useState<FriendItem[]>([]);
  const [requests, setRequests] = useState<{
    incoming: any[];
    outgoing: any[];
  }>({ incoming: [], outgoing: [] });
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const loadData = async () => {
    if (!isSignedIn) return;
    setLoading(true);
    try {
      const token = await getToken();
      const [friendsRes, requestsRes] = await Promise.all([
        socialService.getFriends(token),
        socialService.getFriendRequests(token),
      ]);
      setFriends(friendsRes.data);
      setRequests(requestsRes.data);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load friends');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [isSignedIn]);

  const handleRespond = async (friendshipId: string, action: 'accept' | 'decline') => {
    setActionLoading(friendshipId);
    setErrorMsg(null);
    try {
      const token = await getToken();
      const res = await socialService.respondFriendRequest(friendshipId, action, token);
      setSuccessMsg(res.data.message);
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to respond to friend request');
    } finally {
      setActionLoading(null);
    }
  };

  const handleRemoveFriend = async (friendProfileId: string, friendName: string) => {
    if (!confirm(`Are you sure you want to remove ${friendName} from your friends?`)) return;
    setActionLoading(friendProfileId);
    setErrorMsg(null);
    try {
      const token = await getToken();
      await socialService.removeFriend(friendProfileId, token);
      setSuccessMsg(`${friendName} removed from friends.`);
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to remove friend');
    } finally {
      setActionLoading(null);
    }
  };

  if (!isSignedIn) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <Card className="p-8">
          <Users className="mx-auto h-12 w-12 text-slate-300 mb-4" />
          <h2 className="text-xl font-bold text-slate-900">Sign In to View Friends</h2>
          <p className="mt-2 text-sm text-slate-600">
            Connect with teammates and build your sports and gaming circle.
          </p>
          <div className="mt-6">
            <Link to="/sign-in">
              <Button>Sign In</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <Users className="h-6 w-6 text-brand-600" />
            Friends & Social
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Keep track of your sports partners, squad mates, and pending friend requests.
          </p>
        </div>

        <Link to="/discover">
          <Button size="sm" variant="outline" className="flex items-center gap-1.5">
            <UserPlus className="h-4 w-4" />
            Find New Players
          </Button>
        </Link>
      </div>

      {/* Top Alerts */}
      {errorMsg && (
        <div className="mb-4 flex items-center justify-between rounded-lg bg-red-50 p-3 text-sm text-red-700 border border-red-200">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg(null)} className="text-red-500 hover:text-red-700">
            ×
          </button>
        </div>
      )}

      {successMsg && (
        <div className="mb-4 flex items-center justify-between rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800 border border-emerald-200">
          <span>{successMsg}</span>
          <button onClick={() => setSuccessMsg(null)} className="text-emerald-500 hover:text-emerald-700">
            ×
          </button>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-3 mb-6 text-xs">
        <button
          onClick={() => setActiveTab('friends')}
          className={`rounded-lg px-3.5 py-1.5 font-medium transition ${
            activeTab === 'friends'
              ? 'bg-brand-50 text-brand-700 font-semibold'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          My Friends ({friends.length})
        </button>
        <button
          onClick={() => setActiveTab('requests')}
          className={`rounded-lg px-3.5 py-1.5 font-medium transition flex items-center gap-1.5 ${
            activeTab === 'requests'
              ? 'bg-brand-50 text-brand-700 font-semibold'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <span>Requests</span>
          {requests.incoming.length > 0 && (
            <span className="rounded-full bg-brand-600 px-1.5 py-0.2 text-[10px] font-bold text-white">
              {requests.incoming.length}
            </span>
          )}
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="py-20 text-center text-sm text-slate-400">Loading friends...</div>
      ) : activeTab === 'friends' ? (
        friends.length === 0 ? (
          <Card className="p-12 text-center text-slate-500">
            <Users className="mx-auto h-12 w-12 text-slate-300 mb-3" />
            <h3 className="text-base font-bold text-slate-800">No Friends Added Yet</h3>
            <p className="mt-1 text-xs text-slate-500 max-w-sm mx-auto">
              Explore player discovery in Changanassery or connect with teammates from your matches.
            </p>
            <div className="mt-4">
              <Link to="/discover">
                <Button size="sm">Discover Players</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {friends.map((f) => (
              <Card key={f.id} className="p-4 flex items-center justify-between gap-4 border border-slate-200">
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={f.displayName} src={f.avatarUrl || undefined} className="h-11 w-11 text-xs" />
                  <div className="min-w-0">
                    <Link
                      to={`/players/${f.id}`}
                      className="font-bold text-sm text-slate-900 hover:text-brand-600 truncate block"
                    >
                      {f.displayName}
                    </Link>
                    {f.area && (
                      <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3 w-3 text-slate-400" />
                        {f.area.name}
                      </span>
                    )}
                    {f.games.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {f.games.slice(0, 3).map((g) => (
                          <span
                            key={g.id}
                            className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600"
                          >
                            {g.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 shrink-0">
                  <Link to={`/messages?recipientId=${f.id}`}>
                    <Button size="sm" variant="outline" className="text-xs h-8 px-2.5">
                      <MessageSquare className="h-3.5 w-3.5 mr-1 text-brand-600" />
                      Chat
                    </Button>
                  </Link>

                  <button
                    onClick={() => handleRemoveFriend(f.id, f.displayName)}
                    disabled={actionLoading === f.id}
                    className="text-xs text-slate-400 hover:text-red-600 p-1.5 rounded transition"
                    title="Remove Friend"
                  >
                    <UserMinus className="h-4 w-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )
      ) : (
        /* Requests Tab */
        <div className="space-y-6">
          {/* Incoming */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5">
              <span>Incoming Requests</span>
              <span className="text-xs text-slate-500 font-normal">
                ({requests.incoming.length})
              </span>
            </h3>

            {requests.incoming.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No incoming friend requests.</p>
            ) : (
              <div className="space-y-2.5">
                {requests.incoming.map((req) => (
                  <Card key={req.id} className="p-3.5 flex items-center justify-between gap-3 border border-slate-200">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={req.sender.displayName} src={req.sender.avatarUrl} className="h-9 w-9 text-xs" />
                      <div className="min-w-0">
                        <Link to={`/players/${req.sender.id}`} className="font-bold text-xs text-slate-900 hover:underline">
                          {req.sender.displayName}
                        </Link>
                        {req.sender.area && (
                          <span className="text-[11px] text-slate-400 block">{req.sender.area}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        size="sm"
                        onClick={() => handleRespond(req.id, 'accept')}
                        disabled={actionLoading === req.id}
                        className="text-xs h-7 px-3 bg-brand-600 hover:bg-brand-700 text-white"
                      >
                        Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRespond(req.id, 'decline')}
                        disabled={actionLoading === req.id}
                        className="text-xs h-7 px-2.5 text-slate-600"
                      >
                        Decline
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Outgoing */}
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5">
              <span>Outgoing Requests</span>
              <span className="text-xs text-slate-500 font-normal">
                ({requests.outgoing.length})
              </span>
            </h3>

            {requests.outgoing.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No outgoing friend requests.</p>
            ) : (
              <div className="space-y-2.5">
                {requests.outgoing.map((req) => (
                  <Card key={req.id} className="p-3.5 flex items-center justify-between gap-3 border border-slate-200 bg-slate-50/50">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={req.recipient.displayName} src={req.recipient.avatarUrl} className="h-9 w-9 text-xs" />
                      <div className="min-w-0">
                        <Link to={`/players/${req.recipient.id}`} className="font-bold text-xs text-slate-900 hover:underline">
                          {req.recipient.displayName}
                        </Link>
                        {req.recipient.area && (
                          <span className="text-[11px] text-slate-400 block">{req.recipient.area}</span>
                        )}
                      </div>
                    </div>

                    <Badge variant="neutral" className="text-xs text-slate-500">
                      <Clock className="h-3 w-3 mr-1" />
                      Pending
                    </Badge>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function SettingsPage() {
  return (
    <PhasePlaceholder
      title="Account Settings"
      phase="Phase 2 & Phase 7"
      description="Manage Clerk account session, blocked users, and safety preferences."
      plannedCapabilities={[
        'Clerk session & sign-out controls',
        'Blocked users management',
        'Quick links to profile & availability',
      ]}
    />
  );
}
