import { useAuth } from '@clerk/react';
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flag,
  Loader2,
  MessageCircle,
  MessageSquare,
  Search,
  Send,
  Shield,
  ShieldAlert,
  UserMinus,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { subscribeToMessages } from '@/lib/supabase';
import { communicationService, profileService } from '@/services/api';
import type {
  BlockedUserItem,
  ConversationItem,
  FullPlayerProfile,
  MessageItem,
  NotificationItem,
} from '@/types';

// Helper for relative timestamps
function formatTimeAgo(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}d ago`;
  return date.toLocaleDateString();
}

/**
 * MESSAGES PAGE
 */
export function MessagesPage() {
  const { getToken, isSignedIn } = useAuth();
  const [searchParams] = useSearchParams();

  // State
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [activeConv, setActiveConv] = useState<any>(null);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [currentProfile, setCurrentProfile] = useState<FullPlayerProfile | null>(null);

  // Filter & Search
  const [filterType, setFilterType] = useState<'all' | 'direct' | 'match'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Loading & Error States
  const [isLoadingConvs, setIsLoadingConvs] = useState(true);
  const [isLoadingMsgs, setIsLoadingMsgs] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Modals
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('Inappropriate conduct');
  const [reportDetails, setReportDetails] = useState('');
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);

  const [showBlockModal, setShowBlockModal] = useState(false);
  const [isBlocking, setIsBlocking] = useState(false);

  const [showBlockedListModal, setShowBlockedListModal] = useState(false);
  const [blockedUsers, setBlockedUsers] = useState<BlockedUserItem[]>([]);
  const [isLoadingBlocked, setIsLoadingBlocked] = useState(false);

  // Chat scroll container
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 1. Load Current User Profile
  useEffect(() => {
    async function fetchProfile() {
      if (!isSignedIn) return;
      try {
        const token = await getToken();
        const res = await profileService.getMyProfile(token);
        setCurrentProfile(res.data);
      } catch (err) {
        console.error('Failed to load user profile in chat', err);
      }
    }
    fetchProfile();
  }, [isSignedIn, getToken]);

  // 2. Fetch Conversations
  const fetchConversations = async (targetConvId?: string) => {
    if (!isSignedIn) return;
    try {
      const token = await getToken();
      const res = await communicationService.getConversations(token);
      setConversations(res.data);

      if (targetConvId) {
        setActiveConvId(targetConvId);
      } else if (!activeConvId && res.data.length > 0) {
        // default select first if query param not present
        const queryRecipient = searchParams.get('recipientId');
        const queryMatch = searchParams.get('matchId');
        if (!queryRecipient && !queryMatch) {
          setActiveConvId(res.data[0].id);
        }
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load conversations');
    } finally {
      setIsLoadingConvs(false);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, [isSignedIn]);

  // 3. Handle query params (auto-open direct or match conversation)
  useEffect(() => {
    async function handleQueryParams() {
      if (!isSignedIn) return;
      const recipientId = searchParams.get('recipientId');
      const matchId = searchParams.get('matchId');

      if (recipientId) {
        try {
          setIsLoadingMsgs(true);
          const token = await getToken();
          const res = await communicationService.getOrCreateDirectConversation(
            recipientId,
            token
          );
          await fetchConversations(res.data.id);
          setActiveConvId(res.data.id);
        } catch (err: any) {
          setErrorMsg(err.message || 'Unable to open direct chat');
        } finally {
          setIsLoadingMsgs(false);
        }
      } else if (matchId) {
        try {
          setIsLoadingMsgs(true);
          const token = await getToken();
          const res = await communicationService.getOrCreateMatchConversation(
            matchId,
            token
          );
          await fetchConversations(res.data.id);
          setActiveConvId(res.data.id);
        } catch (err: any) {
          setErrorMsg(err.message || 'Unable to open match group chat');
        } finally {
          setIsLoadingMsgs(false);
        }
      }
    }

    handleQueryParams();
  }, [searchParams, isSignedIn]);

  // 4. Load Messages when active conversation changes
  useEffect(() => {
    if (!activeConvId || !isSignedIn) return;

    let isMounted = true;
    async function loadMessages() {
      setIsLoadingMsgs(true);
      setErrorMsg(null);
      try {
        const token = await getToken();
        const res = await communicationService.getConversationMessages(
          activeConvId!,
          token
        );
        if (isMounted) {
          setActiveConv(res.data.conversation);
          setMessages(res.data.messages);

          // Update local unread counter in conversations list
          setConversations((prev) =>
            prev.map((c) => (c.id === activeConvId ? { ...c, unreadCount: 0 } : c))
          );
        }
      } catch (err: any) {
        if (isMounted) setErrorMsg(err.message || 'Failed to load messages');
      } finally {
        if (isMounted) setIsLoadingMsgs(false);
      }
    }

    loadMessages();

    // 5. Supabase Realtime Subscription for incoming messages
    const unsubscribe = subscribeToMessages(activeConvId, (newMsgRecord) => {
      // If message is from active conversation, append it
      if (newMsgRecord.conversation_id === activeConvId) {
        setMessages((prev) => {
          if (prev.some((m) => m.id === newMsgRecord.id)) return prev;
          return [
            ...prev,
            {
              id: newMsgRecord.id,
              conversationId: newMsgRecord.conversation_id,
              senderId: newMsgRecord.sender_id,
              content: newMsgRecord.content,
              createdAt: newMsgRecord.created_at,
              sender: {
                id: newMsgRecord.sender_id,
                displayName:
                  newMsgRecord.sender_id === currentProfile?.id
                    ? currentProfile?.displayName || 'You'
                    : activeConv?.members?.find(
                        (m: any) => m.id === newMsgRecord.sender_id
                      )?.displayName || 'Player',
                avatarUrl:
                  newMsgRecord.sender_id === currentProfile?.id
                    ? currentProfile?.avatarUrl
                    : activeConv?.members?.find(
                        (m: any) => m.id === newMsgRecord.sender_id
                      )?.avatarUrl,
                role: 'player',
              },
            },
          ];
        });

        // Also update conversation's lastMessage in list
        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeConvId
              ? {
                  ...c,
                  lastMessage: {
                    id: newMsgRecord.id,
                    content: newMsgRecord.content,
                    senderId: newMsgRecord.sender_id,
                    createdAt: newMsgRecord.created_at,
                  },
                  updatedAt: newMsgRecord.created_at,
                }
              : c
          )
        );
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [activeConvId, isSignedIn]);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle Send Message
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!messageInput.trim() || !activeConvId || isSending) return;

    const content = messageInput.trim();
    setMessageInput('');
    setIsSending(true);

    try {
      const token = await getToken();
      const res = await communicationService.sendMessage(activeConvId, content, token);

      // Append sent message locally
      setMessages((prev) => {
        if (prev.some((m) => m.id === res.data.id)) return prev;
        return [...prev, res.data];
      });

      // Update conversation in list
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConvId
            ? {
                ...c,
                lastMessage: {
                  id: res.data.id,
                  content: res.data.content,
                  senderId: res.data.senderId,
                  createdAt: res.data.createdAt,
                },
                updatedAt: res.data.createdAt,
              }
            : c
        )
      );
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to send message');
      setMessageInput(content); // restore on error
    } finally {
      setIsSending(false);
    }
  };

  // Handle Report User / Match
  const handleReport = async () => {
    if (!activeConv || isSubmittingReport) return;
    setIsSubmittingReport(true);
    setErrorMsg(null);

    try {
      const token = await getToken();
      const partner = activeConv.members?.find((m: any) => m.id !== currentProfile?.id);

      await communicationService.report(
        {
          reportedProfileId: activeConv.type === 'direct' ? partner?.id : undefined,
          matchId: activeConv.type === 'match' ? activeConv.matchId : undefined,
          reason: reportReason,
          details: reportDetails,
        },
        token
      );

      setActionSuccess('Report submitted. Our moderation team will investigate.');
      setShowReportModal(false);
      setReportDetails('');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit report');
    } finally {
      setIsSubmittingReport(false);
    }
  };

  // Handle Block User
  const handleBlockUser = async () => {
    const partner = activeConv?.members?.find((m: any) => m.id !== currentProfile?.id);
    if (!partner || isBlocking) return;
    setIsBlocking(true);
    setErrorMsg(null);

    try {
      const token = await getToken();
      await communicationService.blockUser(partner.id, token);
      setActionSuccess(`Blocked ${partner.displayName}. You will no longer receive direct messages.`);
      setShowBlockModal(false);

      // Refresh conversations list
      await fetchConversations();
      setActiveConvId(null);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to block user');
    } finally {
      setIsBlocking(false);
    }
  };

  // Handle Open Blocked Users Modal
  const handleOpenBlockedList = async () => {
    setShowBlockedListModal(true);
    setIsLoadingBlocked(true);
    try {
      const token = await getToken();
      const res = await communicationService.getBlockedUsers(token);
      setBlockedUsers(res.data);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load blocked users');
    } finally {
      setIsLoadingBlocked(false);
    }
  };

  // Handle Unblock User
  const handleUnblockUser = async (blockedProfileId: string) => {
    try {
      const token = await getToken();
      await communicationService.unblockUser(blockedProfileId, token);
      setBlockedUsers((prev) => prev.filter((u) => u.blockedId !== blockedProfileId));
      setActionSuccess('User unblocked successfully.');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to unblock user');
    }
  };

  // Filtered conversations
  const filteredConversations = conversations.filter((c) => {
    if (filterType === 'direct' && c.type !== 'direct') return false;
    if (filterType === 'match' && c.type !== 'match') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const title = c.type === 'direct' ? c.recipient?.displayName || '' : c.match?.title || '';
      return title.toLowerCase().includes(q);
    }
    return true;
  });

  const otherMember = activeConv?.members?.find((m: any) => m.id !== currentProfile?.id);

  if (!isSignedIn) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <Card>
          <CardContent className="p-8">
            <MessageSquare className="mx-auto h-12 w-12 text-slate-300 mb-4" />
            <h2 className="text-xl font-bold text-slate-900">Sign In to Access Messages</h2>
            <p className="mt-2 text-sm text-slate-600">
              Connect with teammates, coordinate matches, and chat in real-time.
            </p>
            <div className="mt-6">
              <Link to="/sign-in">
                <Button>Sign In</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Top Banner & Alerts */}
      {errorMsg && (
        <div className="mb-4 flex items-center justify-between rounded-lg bg-red-50 p-3 text-sm text-red-700 border border-red-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-red-500 hover:text-red-700">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {actionSuccess && (
        <div className="mb-4 flex items-center justify-between rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800 border border-emerald-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{actionSuccess}</span>
          </div>
          <button onClick={() => setActionSuccess(null)} className="text-emerald-500 hover:text-emerald-700">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Main Split-Pane Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm min-h-[680px] h-[calc(100vh-140px)]">
        {/* LEFT PANE: Conversation Directory (4 cols) */}
        <div className="flex flex-col border-r border-slate-200 md:col-span-4 bg-slate-50/50">
          {/* Header & Controls */}
          <div className="p-4 border-b border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-brand-600" />
                Messages
              </h1>
              <button
                onClick={handleOpenBlockedList}
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1"
                title="Manage Blocked Users"
              >
                <Shield className="h-3.5 w-3.5 text-slate-400" />
                <span>Blocked</span>
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-1 border-t border-slate-100 pt-2 text-xs">
              <button
                onClick={() => setFilterType('all')}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  filterType === 'all'
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterType('direct')}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  filterType === 'direct'
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Direct Chats
              </button>
              <button
                onClick={() => setFilterType('match')}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  filterType === 'match'
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Matches
              </button>
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {isLoadingConvs ? (
              <div className="p-8 text-center text-slate-400 text-xs flex flex-col items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
                <span>Loading conversations...</span>
              </div>
            ) : filteredConversations.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs">
                <MessageCircle className="mx-auto h-8 w-8 text-slate-300 mb-2" />
                <p>No conversations found.</p>
                <p className="mt-1 text-slate-500">
                  Join a match or visit player profiles in Player Discovery to start chatting.
                </p>
              </div>
            ) : (
              filteredConversations.map((c) => {
                const isSelected = c.id === activeConvId;
                const isDirect = c.type === 'direct';
                const displayName = isDirect
                  ? c.recipient?.displayName || 'Unknown Player'
                  : c.match?.title || 'Match Group Chat';
                const subtext = isDirect
                  ? c.lastMessage?.content || 'Started a conversation'
                  : c.lastMessage
                  ? `${c.lastMessage.content}`
                  : `Match chat for ${c.match?.gameName || 'game'}`;

                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveConvId(c.id)}
                    className={`w-full text-left p-3.5 transition flex items-start gap-3 ${
                      isSelected
                        ? 'bg-brand-50/60 border-l-4 border-brand-600'
                        : 'hover:bg-slate-100/60'
                    }`}
                  >
                    <div className="relative shrink-0">
                      {isDirect ? (
                        <Avatar
                          name={displayName}
                          src={c.recipient?.avatarUrl || undefined}
                          className="h-10 w-10 text-xs"
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                          <Users className="h-5 w-5" />
                        </div>
                      )}
                      {c.unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                          {c.unreadCount}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className="font-semibold text-xs text-slate-900 truncate">
                          {displayName}
                        </span>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          {formatTimeAgo(c.updatedAt)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-slate-500 truncate">{subtext}</p>
                        <Badge
                          variant={isDirect ? 'neutral' : 'brand'}
                          className="text-[9px] px-1 py-0 ml-1 shrink-0"
                        >
                          {isDirect ? 'Direct' : 'Match'}
                        </Badge>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT PANE: Chat Room (8 cols) */}
        <div className="flex flex-col md:col-span-8 bg-white h-full">
          {activeConvId && activeConv ? (
            <>
              {/* Chat Header */}
              <div className="p-3.5 border-b border-slate-200 bg-white flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {activeConv.type === 'direct' ? (
                    <Avatar
                      name={otherMember?.displayName || 'Player'}
                      src={otherMember?.avatarUrl || undefined}
                      className="h-9 w-9 text-xs"
                    />
                  ) : (
                    <div className="h-9 w-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">
                      <Users className="h-5 w-5" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-bold text-slate-900 truncate">
                        {activeConv.type === 'direct'
                          ? otherMember?.displayName || 'Player'
                          : activeConv.match?.title || 'Match Group Chat'}
                      </h2>
                      {activeConv.type === 'direct' && otherMember?.ageGroup && (
                        <Badge variant="neutral" className="text-[10px] py-0 px-1 text-slate-600">
                          {otherMember.ageGroup === 'below_18' ? 'Minor' : '18+'}
                        </Badge>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1.5 truncate">
                      {activeConv.type === 'direct' ? (
                        <span>Direct 1-on-1 Chat</span>
                      ) : (
                        <>
                          <span>Match Chat • {activeConv.match?.games?.name || 'Session'}</span>
                          {activeConv.matchId && (
                            <Link
                              to={`/matches/${activeConv.matchId}`}
                              className="text-brand-600 hover:underline flex items-center gap-0.5 ml-1 font-medium"
                            >
                              <span>View Match</span>
                              <ExternalLink className="h-3 w-3" />
                            </Link>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Header Options */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => setShowReportModal(true)}
                    className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    title="Report"
                  >
                    <Flag className="h-4 w-4" />
                  </button>
                  {activeConv.type === 'direct' && (
                    <button
                      onClick={() => setShowBlockModal(true)}
                      className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      title="Block User"
                    >
                      <UserMinus className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Safety Banner */}
              <div className="bg-slate-50 px-4 py-2 border-b border-slate-100 flex items-center gap-2 text-[11px] text-slate-600">
                <ShieldAlert className="h-3.5 w-3.5 text-brand-600 shrink-0" />
                <span>
                  TeamUp strictly restricts direct adult-minor private messaging. Keep chats sports-focused and respectful.
                </span>
              </div>

              {/* Messages Stream */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/20">
                {isLoadingMsgs ? (
                  <div className="h-full flex items-center justify-center text-slate-400 text-xs gap-2">
                    <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
                    <span>Loading message history...</span>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 text-xs gap-2">
                    <MessageSquare className="h-8 w-8 text-slate-300" />
                    <p>No messages yet.</p>
                    <p className="text-slate-500">Send a greeting to start the conversation!</p>
                  </div>
                ) : (
                  messages.map((m) => {
                    const isOwn = m.senderId === currentProfile?.id;

                    return (
                      <div
                        key={m.id}
                        className={`flex gap-2.5 max-w-[80%] ${
                          isOwn ? 'ml-auto flex-row-reverse' : 'mr-auto'
                        }`}
                      >
                        {!isOwn && (
                          <Avatar
                            name={m.sender?.displayName || 'Player'}
                            src={m.sender?.avatarUrl || undefined}
                            className="h-7 w-7 text-[10px] mt-0.5 shrink-0"
                          />
                        )}

                        <div>
                          {!isOwn && activeConv.type !== 'direct' && (
                            <p className="text-[10px] font-semibold text-slate-600 mb-0.5 pl-1">
                              {m.sender?.displayName || 'Player'}
                            </p>
                          )}
                          <div
                            className={`rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                              isOwn
                                ? 'bg-brand-600 text-white rounded-tr-none'
                                : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/60'
                            }`}
                          >
                            <p className="whitespace-pre-wrap break-words">{m.content}</p>
                          </div>
                          <span
                            className={`block text-[9px] text-slate-400 mt-0.5 ${
                              isOwn ? 'text-right' : 'text-left pl-1'
                            }`}
                          >
                            {formatTimeAgo(m.createdAt)}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input Footer */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-200 bg-white flex items-center gap-2">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
                  disabled={isSending}
                />
                <Button
                  type="submit"
                  size="sm"
                  disabled={!messageInput.trim() || isSending}
                  className="bg-brand-600 hover:bg-brand-700 text-white px-3.5 shrink-0"
                >
                  {isSending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </form>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-sm p-8 text-center">
              <MessageSquare className="h-12 w-12 text-slate-300 mb-3" />
              <h3 className="text-base font-bold text-slate-700">Select a Conversation</h3>
              <p className="mt-1 text-xs text-slate-500 max-w-sm">
                Choose a chat from the directory on the left or reach out to players from the Player Discovery page.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* REPORT MODAL */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-red-600 font-bold text-sm">
                <Flag className="h-4 w-4" />
                <span>Submit Safety Report</span>
              </div>
              <button onClick={() => setShowReportModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-medium text-slate-700 mb-1">Reason for report</label>
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-1 focus:ring-brand-500"
                >
                  <option value="Inappropriate conduct">Inappropriate conduct</option>
                  <option value="Harassment or abusive language">Harassment or abusive language</option>
                  <option value="Spam or promotional messaging">Spam or promotional messaging</option>
                  <option value="Impersonation or fake account">Impersonation or fake account</option>
                  <option value="No-show or match disruption">No-show or match disruption</option>
                  <option value="Other safety concern">Other safety concern</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">Additional details</label>
                <textarea
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  placeholder="Provide any relevant context for our moderation team..."
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-1 focus:ring-brand-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => setShowReportModal(false)}>
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleReport}
                  disabled={isSubmittingReport}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  {isSubmittingReport ? 'Submitting...' : 'Submit Report'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BLOCK MODAL */}
      {showBlockModal && otherMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-900">Block {otherMember.displayName}?</h3>
            <p className="mt-2 text-xs text-slate-600">
              They will no longer be able to message you directly or invite you to matches. You can unblock them at any time from your blocked users list.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowBlockModal(false)}>
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleBlockUser}
                disabled={isBlocking}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {isBlocking ? 'Blocking...' : 'Block User'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* BLOCKED USERS LIST MODAL */}
      {showBlockedListModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                <Shield className="h-4 w-4 text-slate-500" />
                <span>Blocked Accounts</span>
              </div>
              <button onClick={() => setShowBlockedListModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 max-h-60 overflow-y-auto divide-y divide-slate-100 text-xs">
              {isLoadingBlocked ? (
                <div className="py-6 text-center text-slate-400">Loading blocked users...</div>
              ) : blockedUsers.length === 0 ? (
                <div className="py-6 text-center text-slate-400">You have not blocked any users.</div>
              ) : (
                blockedUsers.map((u) => (
                  <div key={u.id} className="py-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Avatar name={u.displayName} src={u.avatarUrl || undefined} className="h-7 w-7 text-[10px]" />
                      <span className="font-semibold text-slate-800">{u.displayName}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleUnblockUser(u.blockedId)}
                      className="text-xs py-1 h-7"
                    >
                      Unblock
                    </Button>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 flex justify-end">
              <Button size="sm" variant="outline" onClick={() => setShowBlockedListModal(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * NOTIFICATIONS PAGE
 */
export function NotificationsPage() {
  const { getToken, isSignedIn } = useAuth();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [filterUnreadOnly, setFilterUnreadOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchNotifications = async (unreadOnly = false) => {
    if (!isSignedIn) return;
    try {
      const token = await getToken();
      const res = await communicationService.getNotifications(token, unreadOnly);
      setNotifications(res.data.notifications);
      setUnreadCount(res.data.unreadCount);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load notifications');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications(filterUnreadOnly);
  }, [isSignedIn, filterUnreadOnly]);

  const handleMarkAsRead = async (id: string) => {
    try {
      const token = await getToken();
      await communicationService.markNotificationRead(id, token);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to mark notification as read');
    }
  };

  const handleMarkAllRead = async () => {
    try {
      const token = await getToken();
      await communicationService.markAllNotificationsRead(token);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to mark all as read');
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'new_message':
        return <MessageSquare className="h-5 w-5 text-brand-600" />;
      case 'match_invitation':
        return <UserPlus className="h-5 w-5 text-emerald-600" />;
      case 'join_request':
        return <Clock className="h-5 w-5 text-amber-600" />;
      case 'request_accepted':
        return <CheckCircle2 className="h-5 w-5 text-brand-600" />;
      case 'match_cancelled':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'match_full':
        return <Users className="h-5 w-5 text-blue-600" />;
      default:
        return <Bell className="h-5 w-5 text-slate-500" />;
    }
  };

  if (!isSignedIn) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <Card>
          <CardContent className="p-8">
            <Bell className="mx-auto h-12 w-12 text-slate-300 mb-4" />
            <h2 className="text-xl font-bold text-slate-900">Sign In to View Notifications</h2>
            <p className="mt-2 text-sm text-slate-600">
              Stay updated on match invitations, messages, and responses.
            </p>
            <div className="mt-6">
              <Link to="/sign-in">
                <Button>Sign In</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <Bell className="h-6 w-6 text-brand-600" />
            Notifications
            {unreadCount > 0 && (
              <Badge className="bg-brand-600 text-white hover:bg-brand-600 font-bold">
                {unreadCount} new
              </Badge>
            )}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time alerts for match updates, invitations, and chat messages.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleMarkAllRead}
              className="text-xs flex items-center gap-1.5"
            >
              <CheckCheck className="h-3.5 w-3.5 text-slate-500" />
              <span>Mark all read</span>
            </Button>
          )}
        </div>
      </div>

      {errorMsg && (
        <div className="mb-4 flex items-center justify-between rounded-lg bg-red-50 p-3 text-sm text-red-700 border border-red-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-red-500 hover:text-red-700">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-3 mb-4 text-xs">
        <button
          onClick={() => setFilterUnreadOnly(false)}
          className={`rounded-lg px-3 py-1.5 font-medium transition ${
            !filterUnreadOnly
              ? 'bg-brand-50 text-brand-700'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          All Notifications
        </button>
        <button
          onClick={() => setFilterUnreadOnly(true)}
          className={`rounded-lg px-3 py-1.5 font-medium transition ${
            filterUnreadOnly
              ? 'bg-brand-50 text-brand-700'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Unread Only {unreadCount > 0 && `(${unreadCount})`}
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {isLoading ? (
          <div className="p-12 text-center text-slate-400 text-xs flex flex-col items-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
            <span>Loading notifications...</span>
          </div>
        ) : notifications.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center text-slate-400 text-xs">
              <Bell className="mx-auto h-8 w-8 text-slate-300 mb-2" />
              <p className="font-semibold text-slate-600">No notifications to show</p>
              <p className="mt-1 text-slate-400">
                You're all caught up! Match activity and chat alerts will appear here.
              </p>
            </CardContent>
          </Card>
        ) : (
          notifications.map((n) => {
            const hasMatch = n.data?.matchId;
            const hasConv = n.data?.conversationId;

            return (
              <Card
                key={n.id}
                className={`transition ${
                  !n.isRead ? 'border-brand-200 bg-brand-50/20' : 'bg-white'
                }`}
              >
                <CardContent className="p-4 flex items-start gap-3.5">
                  <div className="mt-0.5 rounded-lg bg-slate-100 p-2 shrink-0">
                    {getNotificationIcon(n.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="font-bold text-xs text-slate-900 truncate">
                        {n.title}
                      </h4>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {formatTimeAgo(n.createdAt)}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed mb-2.5">
                      {n.body}
                    </p>

                    <div className="flex items-center gap-2">
                      {hasConv && (
                        <Link to={`/messages`}>
                          <Button size="sm" variant="outline" className="h-7 text-xs">
                            <MessageSquare className="h-3.5 w-3.5 mr-1" />
                            Open Messages
                          </Button>
                        </Link>
                      )}

                      {hasMatch && (
                        <Link to={`/matches/${hasMatch}`}>
                          <Button size="sm" variant="outline" className="h-7 text-xs">
                            <ExternalLink className="h-3.5 w-3.5 mr-1" />
                            View Match
                          </Button>
                        </Link>
                      )}

                      {!n.isRead && (
                        <button
                          onClick={() => handleMarkAsRead(n.id)}
                          className="text-[11px] text-slate-500 hover:text-brand-700 ml-auto flex items-center gap-1 font-medium"
                        >
                          <Check className="h-3 w-3" />
                          Mark read
                        </button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
