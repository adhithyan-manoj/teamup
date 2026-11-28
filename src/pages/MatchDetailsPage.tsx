import { useAuth } from '@clerk/react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  Globe2,
  Lock,
  LogOut,
  MapPin,
  MessageSquare,
  Shield,
  Sparkles,
  UserCheck,
  UserPlus,
  Users,
  XCircle,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { matchService, matchmakingService, socialService } from '@/services/api';
import type { FullMatchDetails, MatchCandidateRecommendation, WaitlistEntryItem } from '@/types';

export function MatchDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { getToken, isSignedIn } = useAuth();
  const navigate = useNavigate();

  const [match, setMatch] = useState<FullMatchDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Join Request Modal state
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestNote, setRequestNote] = useState('');
  const [isSubmittingAction, setIsSubmittingAction] = useState(false);

  // Invite Modal state
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteeProfileId, setInviteeProfileId] = useState('');
  const [candidates, setCandidates] = useState<MatchCandidateRecommendation[]>([]);
  const [waitlist, setWaitlist] = useState<WaitlistEntryItem[]>([]);
  const [userWaitlistPosition, setUserWaitlistPosition] = useState<number | null>(null);

  // Edit Session Details Modal state
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [sessionRoomCode, setSessionRoomCode] = useState('');
  const [sessionPassword, setSessionPassword] = useState('');
  const [sessionInstructions, setSessionInstructions] = useState('');

  // Copy feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const loadMatchDetails = async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const token = await getToken();
      const res = await matchService.getMatchById(id, token);
      setMatch(res.data);
      if (res.data.sessionDetails) {
        setSessionRoomCode(res.data.sessionDetails.roomCode || '');
        setSessionPassword(res.data.sessionDetails.roomPassword || '');
        setSessionInstructions(res.data.sessionDetails.joiningInstructions || '');
      }

      // Fetch match waitlist
      try {
        const wlRes = await socialService.getMatchWaitlist(id, token);
        setWaitlist(wlRes.data.waitlist || []);
        setUserWaitlistPosition(wlRes.data.userPosition);
      } catch (wErr) {
        console.error('Failed to load waitlist', wErr);
      }

      // If user is organizer and spots are available, load recommendations
      if (res.data.userRelation.isOrganizer && res.data.status === 'recruiting') {
        try {
          const candRes = await matchmakingService.getMatchCandidates(id, token, 6);
          setCandidates(candRes.data || []);
        } catch (cErr) {
          console.error('Failed to load candidate recommendations', cErr);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load match details');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMatchDetails();
  }, [id, getToken]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // 1. Join Open Match
  const handleJoinOpenMatch = async () => {
    if (!match || !isSignedIn) {
      navigate('/sign-in');
      return;
    }
    setIsSubmittingAction(true);
    setError(null);
    try {
      const token = await getToken();
      const res = await matchService.joinMatch(match.id, token);
      setMatch(res.data);
      setActionSuccess('You have successfully joined this match!');
    } catch (err: any) {
      setError(err.message || 'Unable to join match');
    } finally {
      setIsSubmittingAction(false);
    }
  };


  // 2. Submit Join Request
  const handleSubmitJoinRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!match || !isSignedIn) return;

    setIsSubmittingAction(true);
    setError(null);
    try {
      const token = await getToken();
      await matchService.submitJoinRequest(match.id, requestNote, token);
      setShowRequestModal(false);
      setActionSuccess('Your join request has been submitted to the host!');
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || 'Failed to submit join request');
    } finally {
      setIsSubmittingAction(false);
    }
  };


  // 3. Leave Match
  const handleLeaveMatch = async () => {
    if (!match) return;
    const confirmed = window.confirm(
      'Are you sure you want to leave this match? Your spot will become available to others.'
    );
    if (!confirmed) return;

    setIsSubmittingAction(true);
    setError(null);
    try {
      const token = await getToken();
      await matchService.leaveMatch(match.id, token);
      setActionSuccess('You have left the match.');
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || 'Failed to leave match');
    } finally {
      setIsSubmittingAction(false);
    }
  };


  // 4. Respond to Join Request (Host action)
  const handleRespondRequest = async (requestId: string, action: 'accept' | 'reject') => {
    if (!match) return;
    setIsSubmittingAction(true);
    setError(null);
    try {
      const token = await getToken();
      await matchService.respondJoinRequest(match.id, requestId, action, token);
      setActionSuccess(
        action === 'accept'
          ? 'Player request accepted and confirmed into match!'
          : 'Player request rejected.'
      );
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || `Failed to ${action} request`);
    } finally {
      setIsSubmittingAction(false);
    }
  };


  // 5. Send Invitation (Host action)
  const handleInviteCandidateDirect = async (profileId: string) => {
    if (!match) return;
    setIsSubmittingAction(true);
    setError(null);
    try {
      const token = await getToken();
      await matchService.invitePlayer(match.id, profileId, token);
      setActionSuccess('Player invitation sent successfully!');
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || 'Failed to send invitation');
    } finally {
      setIsSubmittingAction(false);
    }
  };


  const handleSendInvitation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!match || !inviteeProfileId.trim()) return;

    setIsSubmittingAction(true);
    setError(null);
    try {
      const token = await getToken();
      await matchService.invitePlayer(match.id, inviteeProfileId.trim(), token);
      setShowInviteModal(false);
      setInviteeProfileId('');
      setActionSuccess('Player invitation sent!');
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || 'Failed to send invitation');
    } finally {
      setIsSubmittingAction(false);
    }
  };


  // 6. Update Online Session Details (Host action)
  const handleSaveSessionDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!match) return;

    setIsSubmittingAction(true);
    setError(null);
    try {
      const token = await getToken();
      await matchService.updateSessionDetails(
        match.id,
        {
          roomCode: sessionRoomCode || null,
          roomPassword: sessionPassword || null,
          joiningInstructions: sessionInstructions || null,
        },
        token
      );
      setShowSessionModal(false);
      setActionSuccess('Online lobby details updated successfully!');
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || 'Failed to update session details');
    } finally {
      setIsSubmittingAction(false);
    }
  };


  // 7. Complete Match (Host action)
  const handleCompleteMatch = async () => {
    if (!match) return;
    const ok = window.confirm('Mark this match as completed?');
    if (!ok) return;

    setIsSubmittingAction(true);
    try {
      const token = await getToken();
      await matchService.completeMatch(match.id, token);
      setActionSuccess('Match has been marked as completed!');
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || 'Failed to complete match');
    } finally {
      setIsSubmittingAction(false);
    }
  };


  // 8. Cancel Match (Host action)
  const handleCancelMatch = async () => {
    if (!match) return;
    const ok = window.confirm('Are you sure you want to cancel this match? This cannot be undone.');
    if (!ok) return;

    setIsSubmittingAction(true);
    try {
      const token = await getToken();
      await matchService.cancelMatch(match.id, token);
      setActionSuccess('Match has been cancelled.');
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || 'Failed to cancel match');
    } finally {
      setIsSubmittingAction(false);
    }
  };

  // 9. Match Waitlist Handlers
  const handleJoinWaitlist = async () => {
    if (!id) return;
    if (!isSignedIn) {
      navigate('/sign-in');
      return;
    }
    setIsSubmittingAction(true);
    try {
      const token = await getToken();
      const res = await socialService.joinMatchWaitlist(id, token);
      setActionSuccess(res.data.message);
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || 'Failed to join waitlist');
    } finally {
      setIsSubmittingAction(false);
    }
  };

  const handleLeaveWaitlist = async () => {
    if (!id) return;
    setIsSubmittingAction(true);
    try {
      const token = await getToken();
      const res = await socialService.leaveMatchWaitlist(id, token);
      setActionSuccess(res.data.message);
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || 'Failed to leave waitlist');
    } finally {
      setIsSubmittingAction(false);
    }
  };

  const handlePromoteWaitlistPlayer = async (waitlistProfileId: string) => {
    if (!id) return;
    setIsSubmittingAction(true);
    try {
      const token = await getToken();
      const res = await socialService.promoteWaitlistPlayer(id, waitlistProfileId, token);
      setActionSuccess(res.data.message);
      await loadMatchDetails();
    } catch (err: any) {
      setError(err.message || 'Failed to promote player from waitlist');
    } finally {
      setIsSubmittingAction(false);
    }
  };


  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <Skeleton className="h-44 w-full rounded-xl" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Skeleton className="h-64 md:col-span-2 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="mx-auto max-w-2xl py-12 text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
        <h2 className="mt-4 text-xl font-bold text-slate-900">Match Not Found</h2>
        <p className="mt-2 text-sm text-slate-600">
          The requested match could not be found or has been removed.
        </p>
        <Link to="/discover/matches" className="mt-6 inline-block">
          <Button variant="outline">Browse Available Matches</Button>
        </Link>
      </div>
    );
  }

  const { userRelation } = match;
  const isRecruiting = match.status === 'recruiting';
  const isFull = match.status === 'full';
  const progressPercent = Math.min(
    100,
    Math.round((match.occupiedSlots / match.totalCapacity) * 100)
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Action Notification Banner */}
      {actionSuccess && (
        <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <span>{actionSuccess}</span>
          </div>
          <button
            onClick={() => setActionSuccess(null)}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-900"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
          <span>{error}</span>
        </div>
      )}

      {/* Match Header Hero Card */}
      <Card className="overflow-hidden border-slate-200">
        <div className="border-b border-slate-100 bg-slate-900 p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    isRecruiting ? 'brand' : isFull ? 'amber' : 'neutral'
                  }
                  className="bg-white/10 text-white border-white/20"
                >
                  {match.status.toUpperCase()}
                </Badge>
                <span className="text-xs text-slate-300">
                  {match.game.category}
                </span>
              </div>
              <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                {match.game.name}
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                Organized by{' '}
                <Link
                  to={`/players/${match.organizer.id}`}
                  className="font-medium text-brand-400 hover:underline"
                >
                  {match.organizer.displayName}
                </Link>
                {match.organizer.area && ` (${match.organizer.area})`}
              </p>
            </div>

            {/* Quick Hero Badge */}
            <div className="rounded-xl bg-white/10 p-3 text-right">
              <div className="text-xs text-slate-300 font-medium">Capacity</div>
              <div className="text-2xl font-bold text-white">
                {match.occupiedSlots} / {match.totalCapacity}
              </div>
              <div className="text-xs text-brand-400 font-medium">
                {match.remainingSlots > 0
                  ? `${match.remainingSlots} spots remaining`
                  : 'Full Capacity'}
              </div>
            </div>
          </div>

          {/* Key Match Details Row */}
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs sm:text-sm text-slate-200">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-slate-400" />
              {match.matchDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-slate-400" />
              {match.startTime.slice(0, 5)} ({match.durationMinutes} minutes)
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-slate-400" />
              {match.joiningMethod === 'open'
                ? '⚡ Open Join'
                : match.joiningMethod === 'approval'
                ? '🔒 Host Approval Required'
                : '🛡️ Private Invite Only'}
            </span>
          </div>
        </div>

        {/* Capacity Bar in Header */}
        <CardContent className="p-4 bg-slate-50 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs text-slate-600 font-medium mb-1.5">
            <span>
              {match.occupiedSlots} of {match.totalCapacity} total players confirmed
              {match.guestCount > 0 && ` (${match.guestCount} guests reserved)`}
            </span>
            <span>{progressPercent}% filled</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full transition-all ${
                isFull ? 'bg-amber-500' : 'bg-brand-600'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Main Grid: Details & Participants */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Left Column (2 cols): Details, Location, Online Lobby, Requests */}
        <div className="space-y-6 md:col-span-2">
          {/* Location & Instructions Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                {match.isOnline ? (
                  <Globe2 className="h-5 w-5 text-emerald-600" />
                ) : (
                  <MapPin className="h-5 w-5 text-brand-600" />
                )}
                {match.isOnline ? 'Online Match Session' : 'Meeting Location'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {match.meetingPlace ? (
                <div className="rounded-lg bg-slate-50 p-4">
                  <h4 className="font-semibold text-slate-900 text-sm">
                    {match.meetingPlace.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {match.meetingPlace.address}
                  </p>
                  <p className="mt-2 text-xs font-medium text-slate-500">
                    Changanassery Locality: {match.meetingPlace.area}
                  </p>
                </div>
              ) : (
                <div className="rounded-lg bg-emerald-50 p-4 text-emerald-900">
                  <h4 className="font-semibold text-sm">
                    Global Online Multiplayer Session
                  </h4>
                  <p className="mt-1 text-xs text-emerald-700">
                    No physical travel required. Play from anywhere. Join the lobby using in-game details below.
                  </p>
                </div>
              )}

              {/* Instructions */}
              {match.additionalInstructions && (
                <div>
                  <h5 className="text-xs font-semibold text-slate-700 mb-1">
                    Organizer Instructions
                  </h5>
                  <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-700 leading-relaxed">
                    {match.additionalInstructions}
                  </p>
                </div>
              )}

              {/* Preferences Badges */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                {match.preferredLanguage && (
                  <Badge variant="neutral">
                    Language: {match.preferredLanguage}
                  </Badge>
                )}
                {match.skillLevel && (
                  <Badge variant="neutral">
                    Skill: {match.skillLevel}
                  </Badge>
                )}
                {match.playingStyle && (
                  <Badge variant="neutral">
                    Style: {match.playingStyle}
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Online Gaming Session Details Card (Strictly Protected) */}
          {match.isOnline && (
            <Card className="border-emerald-200">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-base flex items-center gap-2 text-emerald-900">
                  <Lock className="h-5 w-5 text-emerald-600" />
                  Private Online Gaming Lobby Credentials
                </CardTitle>
                {userRelation.isOrganizer && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowSessionModal(true)}
                  >
                    Edit Credentials
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {userRelation.isOrganizer || userRelation.isParticipant ? (
                  match.sessionDetails ? (
                    <div className="space-y-3 rounded-lg bg-emerald-50/50 p-4 border border-emerald-100 text-xs">
                      {match.sessionDetails.roomCode && (
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-slate-700">
                            Room / Custom Game Code:
                          </span>
                          <div className="flex items-center gap-2 font-mono font-bold text-slate-900 text-sm">
                            <span>{match.sessionDetails.roomCode}</span>
                            <button
                              onClick={() =>
                                handleCopy(match.sessionDetails!.roomCode!, 'code')
                              }
                              className="text-slate-500 hover:text-slate-800"
                              title="Copy code"
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </button>
                            {copiedKey === 'code' && (
                              <span className="text-[10px] text-emerald-600">Copied!</span>
                            )}
                          </div>
                        </div>
                      )}

                      {match.sessionDetails.roomPassword && (
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-slate-700">
                            Room Password:
                          </span>
                          <div className="flex items-center gap-2 font-mono font-bold text-slate-900 text-sm">
                            <span>{match.sessionDetails.roomPassword}</span>
                            <button
                              onClick={() =>
                                handleCopy(match.sessionDetails!.roomPassword!, 'pwd')
                              }
                              className="text-slate-500 hover:text-slate-800"
                              title="Copy password"
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </button>
                            {copiedKey === 'pwd' && (
                              <span className="text-[10px] text-emerald-600">Copied!</span>
                            )}
                          </div>
                        </div>
                      )}

                      {match.sessionDetails.joiningInstructions && (
                        <div className="pt-2 border-t border-emerald-100">
                          <span className="font-medium text-slate-700 block mb-1">
                            Lobby Joining Instructions:
                          </span>
                          <p className="text-slate-600 bg-white/70 p-2.5 rounded border border-emerald-100">
                            {match.sessionDetails.joiningInstructions}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-lg bg-slate-50 p-4 text-xs text-slate-600">
                      <span>
                        The host has not yet posted room codes. Check back closer to match time.
                      </span>
                    </div>
                  )
                ) : (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 text-center">
                    <Lock className="mx-auto h-8 w-8 text-slate-400 mb-2" />
                    <h5 className="font-semibold text-sm text-slate-900">
                      Credentials are Protected
                    </h5>
                    <p className="mt-1 text-xs text-slate-500 max-w-sm mx-auto">
                      Private custom room codes, passwords, and voice channel details are safely revealed to confirmed match participants.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Organizer Section: Pending Join Requests */}
          {userRelation.isOrganizer && match.joinRequests && match.joinRequests.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <UserPlus className="h-5 w-5 text-brand-600" />
                    Pending Join Requests ({match.joinRequests.length})
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {match.joinRequests.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 p-3 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={req.profiles.displayName}
                        src={req.profiles.avatarUrl || undefined}
                        className="h-9 w-9"
                      />
                      <div>
                        <Link
                          to={`/players/${req.applicantId}`}
                          className="font-semibold text-sm text-slate-900 hover:underline"
                        >
                          {req.profiles.displayName}
                        </Link>
                        {req.message && (
                          <p className="text-xs text-slate-600 italic">
                            "{req.message}"
                          </p>
                        )}
                        <span className="text-[11px] text-slate-400">
                          Applied: {new Date(req.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        size="sm"
                        onClick={() => handleRespondRequest(req.id, 'accept')}
                        disabled={isSubmittingAction || match.remainingSlots <= 0}
                      >
                        Accept
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRespondRequest(req.id, 'reject')}
                        disabled={isSubmittingAction}
                      >
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Organizer Section: Smart Recommended Candidates */}
          {userRelation.isOrganizer && isRecruiting && candidates.length > 0 && (
            <Card className="border-brand-200 bg-gradient-to-b from-brand-50/20 to-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-brand-600" />
                    Recommended Players to Invite ({candidates.length})
                  </span>
                  <Badge variant="brand">Matchmaking</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {candidates.map(({ candidate, compatibilityScore, reasons }) => (
                  <div
                    key={candidate.id}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={candidate.displayName}
                        src={candidate.avatarUrl || undefined}
                        className="h-10 w-10"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/players/${candidate.id}`}
                            className="font-semibold text-sm text-slate-900 hover:underline"
                          >
                            {candidate.displayName}
                          </Link>
                          <Badge variant="brand" className="text-[10px] font-bold">
                            {compatibilityScore}% Match
                          </Badge>
                        </div>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {reasons.map((r, idx) => (
                            <span
                              key={idx}
                              className="rounded bg-brand-50 px-1.5 py-0.2 text-[10px] font-medium text-brand-700"
                            >
                              ✓ {r}
                            </span>
                          ))}
                        </div>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {candidate.area || 'Changanassery'} • Skill:{' '}
                          {candidate.skillLevel || 'Casual'}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleInviteCandidateDirect(candidate.id)}
                      disabled={isSubmittingAction || match.remainingSlots <= 0}
                      className="shrink-0"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      Invite
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Confirmed Participants Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="h-5 w-5 text-brand-600" />
                Confirmed Participants ({match.participants.length} authenticated)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {match.participants.map((p) => {
                  const isHost = p.profileId === match.organizer.id;
                  return (
                    <div
                      key={p.id}
                      className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 p-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <Avatar
                          name={p.profile.displayName}
                          src={p.profile.avatarUrl || undefined}
                          className="h-8 w-8"
                        />
                        <div>
                          <Link
                            to={`/players/${p.profileId}`}
                            className="font-medium text-xs text-slate-900 hover:underline flex items-center gap-1.5"
                          >
                            <span>{p.profile.displayName}</span>
                            {isHost && (
                              <span className="rounded bg-brand-100 px-1 py-0.2 text-[10px] font-semibold text-brand-700">
                                Host
                              </span>
                            )}
                          </Link>
                          {p.profile.area && (
                            <span className="text-[11px] text-slate-500">
                              {p.profile.area}
                            </span>
                          )}
                        </div>
                      </div>

                      {p.profile.ageGroup && (
                        <span className="text-[10px] text-slate-400">
                          {p.profile.ageGroup === 'below_18' ? 'Minor' : '18+'}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Reserved Guests Spot Card */}
              {match.guestCount > 0 && (
                <div className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 p-3 text-xs text-slate-600 bg-slate-50/70">
                  <Users className="h-4 w-4 text-slate-400" />
                  <span>
                    <strong>{match.guestCount} guest positions</strong> reserved by
                    host for friends without accounts.
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column (1 col): Actions & Host Profile */}
        <div className="space-y-6">
          {/* Action Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Your Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* If user is the host */}
              {userRelation.isOrganizer ? (
                <div className="space-y-3">
                  <div className="rounded-lg bg-brand-50 p-3 text-xs text-brand-900 font-medium">
                    🌟 You are the organizer of this match.
                  </div>

                  <Link to={`/messages?matchId=${match.id}`} className="block w-full">
                    <Button
                      variant="primary"
                      className="w-full justify-center bg-brand-600 hover:bg-brand-700 text-white"
                    >
                      <MessageSquare className="h-4 w-4 mr-1.5" />
                      Match Group Chat
                    </Button>
                  </Link>

                  {isRecruiting && (
                    <Button
                      variant="outline"
                      className="w-full justify-center"
                      onClick={() => setShowInviteModal(true)}
                    >
                      <UserPlus className="h-4 w-4" />
                      Invite Player
                    </Button>
                  )}

                  {isRecruiting && (
                    <Button
                      variant="outline"
                      className="w-full justify-center text-red-600 hover:bg-red-50 hover:text-red-700"
                      onClick={handleCancelMatch}
                      disabled={isSubmittingAction}
                    >
                      <XCircle className="h-4 w-4" />
                      Cancel Match
                    </Button>
                  )}

                  {waitlist.length > 0 && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-amber-900">
                        <span className="flex items-center gap-1.5">
                          <Users className="h-4 w-4 text-amber-600" />
                          Waiting List ({waitlist.length})
                        </span>
                        <span className="text-[10px] text-amber-700">Replacements</span>
                      </div>
                      <div className="divide-y divide-amber-200/60 max-h-36 overflow-y-auto">
                        {waitlist.map((w) => (
                          <div key={w.id} className="py-1.5 flex items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="font-bold text-amber-800 text-[10px]">#{w.position}</span>
                              <Avatar name={w.displayName} src={w.avatarUrl || undefined} className="h-5 w-5 text-[9px]" />
                              <span className="truncate text-slate-800 text-[11px]">{w.displayName}</span>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => handlePromoteWaitlistPlayer(w.profileId)}
                              disabled={isSubmittingAction}
                              className="h-6 text-[10px] px-2 bg-brand-600 hover:bg-brand-700 text-white shrink-0"
                            >
                              Promote
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {isRecruiting && (
                    <Button
                      variant="outline"
                      className="w-full justify-center text-slate-700"
                      onClick={handleCompleteMatch}
                      disabled={isSubmittingAction}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Mark as Completed
                    </Button>
                  )}
                </div>
              ) : userRelation.isParticipant ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 rounded-lg bg-brand-50 p-3 text-xs text-brand-900 font-medium">
                    <UserCheck className="h-4 w-4 text-brand-600 shrink-0" />
                    <span>You are confirmed for this match!</span>
                  </div>

                  <Link to={`/messages?matchId=${match.id}`} className="block w-full">
                    <Button
                      variant="primary"
                      className="w-full justify-center bg-brand-600 hover:bg-brand-700 text-white"
                    >
                      <MessageSquare className="h-4 w-4 mr-1.5" />
                      Match Group Chat
                    </Button>
                  </Link>

                  <Button
                    variant="outline"
                    className="w-full justify-center text-red-600 hover:bg-red-50 hover:text-red-700"
                    onClick={handleLeaveMatch}
                    disabled={isSubmittingAction}
                  >
                    <LogOut className="h-4 w-4" />
                    Leave Match
                  </Button>
                </div>
              ) : userRelation.hasPendingJoinRequest ? (
                <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-900 space-y-1">
                  <div className="font-semibold flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-amber-600" />
                    <span>Request Pending</span>
                  </div>
                  <p className="text-amber-800">
                    Your join request is awaiting host review.
                  </p>
                </div>
              ) : userRelation.canJoinDirectly ? (
                <div className="space-y-3">
                  <p className="text-xs text-slate-600">
                    This is an open match. You can claim a spot immediately.
                  </p>
                  <Button
                    className="w-full justify-center"
                    onClick={handleJoinOpenMatch}
                    disabled={isSubmittingAction}
                  >
                    ⚡ Join Match Now
                  </Button>
                </div>
              ) : userRelation.canRequestToJoin ? (
                <div className="space-y-3">
                  <p className="text-xs text-slate-600">
                    This match requires organizer approval.
                  </p>
                  <Button
                    className="w-full justify-center"
                    onClick={() => setShowRequestModal(true)}
                  >
                    🔒 Request to Join
                  </Button>
                </div>
              ) : isFull ? (
                <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800 space-y-2.5">
                  <div>
                    <span className="font-semibold block mb-0.5">Match Full</span>
                    All player positions for this match are currently occupied.
                  </div>
                  {userWaitlistPosition ? (
                    <div className="pt-2 border-t border-amber-200">
                      <div className="flex items-center gap-1.5 font-bold text-amber-900 mb-1.5">
                        <Clock className="h-4 w-4 text-amber-600" />
                        <span>You are on the waitlist (Position #{userWaitlistPosition})</span>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleLeaveWaitlist}
                        disabled={isSubmittingAction}
                        className="w-full text-xs text-red-600 border-red-200 hover:bg-red-50"
                      >
                        Leave Waitlist
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      onClick={handleJoinWaitlist}
                      disabled={isSubmittingAction}
                      className="w-full justify-center bg-amber-600 hover:bg-amber-700 text-white font-semibold"
                    >
                      <UserPlus className="h-4 w-4 mr-1.5" />
                      Join Waiting List ({waitlist.length} waiting)
                    </Button>
                  )}
                </div>
              ) : (
                <div className="text-xs text-slate-500">
                  This match is {match.status}.
                </div>
              )}
            </CardContent>
          </Card>

          {/* Organizer Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Organizer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Avatar
                  name={match.organizer.displayName}
                  src={match.organizer.avatarUrl || undefined}
                  className="h-11 w-11"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    {match.organizer.displayName}
                  </h4>
                  {match.organizer.area && (
                    <p className="text-xs text-slate-500">
                      {match.organizer.area}
                    </p>
                  )}
                  {match.organizer.isDemoProfile && (
                    <Badge variant="neutral" className="mt-1 text-[10px]">
                      Demo Host
                    </Badge>
                  )}
                </div>
              </div>

              {match.organizer.bio && (
                <p className="mt-3 text-xs text-slate-600 line-clamp-3">
                  {match.organizer.bio}
                </p>
              )}

              <div className="mt-4 pt-3 border-t border-slate-100">
                <Link to={`/players/${match.organizer.id}`} className="block">
                  <Button variant="outline" size="sm" className="w-full justify-center text-xs">
                    View Host Profile
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal: Join Request Note */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-md shadow-xl">
            <CardHeader>
              <CardTitle className="text-base">Request to Join Match</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitJoinRequest} className="space-y-4">
                <p className="text-xs text-slate-600">
                  Send a brief note to the organizer ({match.organizer.displayName}). They will review your profile and respond.
                </p>
                <textarea
                  rows={3}
                  value={requestNote}
                  onChange={(e) => setRequestNote(e.target.value)}
                  placeholder="E.g. Hey, I play regular football and would love to join your squad!"
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowRequestModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" disabled={isSubmittingAction}>
                    {isSubmittingAction ? 'Sending...' : 'Submit Request'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal: Invite Player */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-md shadow-xl">
            <CardHeader>
              <CardTitle className="text-base">Invite Player to Match</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSendInvitation} className="space-y-4">
                <p className="text-xs text-slate-600">
                  Enter the player profile ID (UUID) to send a match invitation:
                </p>
                <input
                  type="text"
                  value={inviteeProfileId}
                  onChange={(e) => setInviteeProfileId(e.target.value)}
                  placeholder="e.g. 00000000-0000-0000-0000-000000000002"
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900 font-mono focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  required
                />
                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowInviteModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" disabled={isSubmittingAction}>
                    {isSubmittingAction ? 'Sending...' : 'Send Invitation'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal: Edit Online Session Details */}
      {showSessionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-md shadow-xl">
            <CardHeader>
              <CardTitle className="text-base">Update Online Lobby Credentials</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveSessionDetails} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Room Code / Match ID
                  </label>
                  <input
                    type="text"
                    value={sessionRoomCode}
                    onChange={(e) => setSessionRoomCode(e.target.value)}
                    placeholder="e.g. 784920"
                    className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Room Password
                  </label>
                  <input
                    type="text"
                    value={sessionPassword}
                    onChange={(e) => setSessionPassword(e.target.value)}
                    placeholder="e.g. teamup2026"
                    className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Joining Instructions / Voice details
                  </label>
                  <input
                    type="text"
                    value={sessionInstructions}
                    onChange={(e) => setSessionInstructions(e.target.value)}
                    placeholder="e.g. Mic check 10 mins early"
                    className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowSessionModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" disabled={isSubmittingAction}>
                    Save Changes
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
