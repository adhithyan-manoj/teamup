import { useAuth } from '@clerk/react';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Gamepad2,
  Inbox,
  MapPin,
  Plus,
  Send,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { matchService } from '@/services/api';

type TabType = 'organized' | 'joined' | 'invitations' | 'requests' | 'history';

export function MyMatchesPage() {
  const { getToken } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('organized');
  const [matches, setMatches] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const loadTabData = async (tab: TabType) => {
    setIsLoading(true);
    setError(null);
    try {
      const token = await getToken();
      const res = await matchService.getUserMatches(tab, token);
      setMatches(res.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load matches');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTabData(activeTab);
  }, [activeTab, getToken]);

  const handleRespondInvitation = async (
    invitationId: string,
    action: 'accept' | 'decline'
  ) => {
    try {
      const token = await getToken();
      await matchService.respondInvitation(invitationId, action, token);
      setActionSuccess(
        action === 'accept'
          ? 'Invitation accepted! You are now in the match.'
          : 'Invitation declined.'
      );
      await loadTabData(activeTab);
    } catch (err: any) {
      setError(err.message || 'Failed to respond to invitation');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Matches
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage matches you organize, joined games, and invitations.
          </p>
        </div>

        <Link to="/matches/create">
          <Button size="sm">
            <Plus className="h-4 w-4" />
            Create Match
          </Button>
        </Link>
      </div>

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

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
          <span>{error}</span>
        </div>
      )}

      {/* Tabs Bar */}
      <div className="flex border-b border-slate-200 overflow-x-auto">
        <button
          onClick={() => setActiveTab('organized')}
          className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'organized'
              ? 'border-brand-600 text-brand-600'
              : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
          }`}
        >
          <span>Organized Matches</span>
        </button>

        <button
          onClick={() => setActiveTab('joined')}
          className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'joined'
              ? 'border-brand-600 text-brand-600'
              : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
          }`}
        >
          <span>Joined Matches</span>
        </button>

        <button
          onClick={() => setActiveTab('invitations')}
          className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'invitations'
              ? 'border-brand-600 text-brand-600'
              : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
          }`}
        >
          <Inbox className="h-4 w-4" />
          <span>Invitations</span>
        </button>

        <button
          onClick={() => setActiveTab('requests')}
          className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'requests'
              ? 'border-brand-600 text-brand-600'
              : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
          }`}
        >
          <Send className="h-4 w-4" />
          <span>Requests Sent</span>
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'history'
              ? 'border-brand-600 text-brand-600'
              : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
          }`}
        >
          <span>Match History</span>
        </button>
      </div>

      {/* Content Area */}
      {isLoading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="p-4">
              <Skeleton className="h-6 w-1/3 mb-2" />
              <Skeleton className="h-4 w-2/3 mb-4" />
              <Skeleton className="h-8 w-full" />
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && matches.length === 0 && (
        <EmptyState
          icon={<Gamepad2 className="h-10 w-10 text-slate-400" />}
          title={`No ${activeTab} matches`}
          description={
            activeTab === 'organized'
              ? "You haven't organized any matches yet. Click Create Match to host your first game!"
              : activeTab === 'joined'
              ? "You haven't joined any upcoming matches yet. Browse discover matches to find games."
              : activeTab === 'invitations'
              ? 'No pending match invitations from organizers.'
              : activeTab === 'requests'
              ? "You don't have any pending join requests."
              : 'No completed or past match history.'
          }
          action={
            activeTab === 'organized' ? (
              <Link to="/matches/create">
                <Button size="sm">Create a Match</Button>
              </Link>
            ) : (
              <Link to="/discover/matches">
                <Button size="sm" variant="outline">
                  Browse Matches
                </Button>
              </Link>
            )
          }
        />
      )}

      {/* Matches Grid */}
      {!isLoading && matches.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {matches.map((item) => {
            // For invitations tab: item is invitation object with nested match
            const m = activeTab === 'invitations' || activeTab === 'requests' ? item.matches : item;
            if (!m) return null;

            return (
              <Card
                key={item.id}
                className="flex flex-col justify-between transition-all hover:border-slate-300 hover:shadow-sm"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        {m.games?.name || 'Game'}
                      </h3>
                      {m.profiles?.displayName && (
                        <p className="text-xs text-slate-500">
                          Host: {m.profiles.displayName}
                        </p>
                      )}
                    </div>
                    {m.status && (
                      <Badge
                        variant={
                          m.status === 'recruiting'
                            ? 'brand'
                            : m.status === 'full'
                            ? 'amber'
                            : 'neutral'
                        }
                      >
                        {m.status.toUpperCase()}
                      </Badge>
                    )}
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>{m.match_date || m.matchDate}</span>
                      <span className="text-slate-400">•</span>
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      <span>{(m.start_time || m.startTime || '').slice(0, 5)}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      <span className="truncate">
                        {m.meeting_places?.name || m.meetingPlace?.name || 'Online Session'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-slate-400" />
                      <span>Capacity: {m.total_capacity || m.totalCapacity} players</span>
                    </div>
                  </div>

                  {/* Invitations Action Buttons */}
                  {activeTab === 'invitations' && (
                    <div className="mt-4 flex items-center gap-2 pt-3 border-t border-slate-100">
                      <Button
                        size="sm"
                        className="w-full justify-center text-xs"
                        onClick={() => handleRespondInvitation(item.id, 'accept')}
                      >
                        <Check className="h-3.5 w-3.5" />
                        Accept
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-center text-xs"
                        onClick={() => handleRespondInvitation(item.id, 'decline')}
                      >
                        <X className="h-3.5 w-3.5" />
                        Decline
                      </Button>
                    </div>
                  )}

                  {/* Requests Status indicator */}
                  {activeTab === 'requests' && (
                    <div className="mt-4 pt-3 border-t border-slate-100 text-xs">
                      <span className="text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full font-medium">
                        Status: {item.status.toUpperCase()}
                      </span>
                    </div>
                  )}
                </CardContent>

                <div className="border-t border-slate-100 bg-slate-50/70 p-3">
                  <Link to={`/matches/${m.id}`} className="block">
                    <Button variant="outline" size="sm" className="w-full justify-center text-xs">
                      View Match Details
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
