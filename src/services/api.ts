import type {
  AdminAnalytics,
  AdminGameItem,
  AdminMeetingPlaceItem,
  AdminReportItem,
  AdminStatusResponse,
  AdminUserItem,
  ApiErrorPayload,
  ApiResponse,
  AreaSummary,
  BlockedUserItem,
  CommunityItem,
  ConversationDetailsResponse,
  ConversationItem,
  CreateCommunityPayload,
  CreateMatchPayload,
  DiscoveryFilters,
  DiscoveryResult,
  FriendItem,
  FriendRequestsResponse,
  FriendshipStatusResponse,
  FullCommunityDetails,
  FullMatchDetails,
  FullPlayerProfile,
  GameSummary,
  LanguageSummary,
  MatchCandidateRecommendation,
  MatchDiscoveryFilters,
  MatchDiscoveryResult,
  MatchWaitlistResponse,
  AISearchResponse,
  AISearchStatusResponse,
  MeetingPlaceSummary,
  MessageItem,
  NotificationsResponse,
  PersonalizedRecommendations,
  ReportPayload,
  ScheduledSlot,
} from '@/types';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export class ApiClientError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.details = details;
  }
}

interface RequestOptions extends RequestInit {
  token?: string | null;
}

async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> {
  const { token, headers, ...rest } = options;

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  const payload = (await response.json().catch(() => null)) as
    | ApiResponse<T>
    | ApiErrorPayload
    | null;

  if (!response.ok) {
    const errorMessage =
      payload && 'error' in payload
        ? payload.error
        : `Request failed with status ${response.status}`;
    throw new ApiClientError(
      errorMessage,
      response.status,
      payload && 'details' in payload ? payload.details : undefined
    );
  }

  if (!payload || !('data' in payload)) {
    throw new ApiClientError('Invalid API response format', response.status);
  }

  return payload;
}

export const apiClient = {
  get: <T>(endpoint: string, token?: string | null) =>
    request<T>(endpoint, { method: 'GET', token }),

  post: <T>(endpoint: string, body: unknown, token?: string | null) =>
    request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
      token,
    }),

  put: <T>(endpoint: string, body: unknown, token?: string | null) =>
    request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
      token,
    }),

  patch: <T>(endpoint: string, body: unknown, token?: string | null) =>
    request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(body),
      token,
    }),

  delete: <T>(endpoint: string, token?: string | null) =>
    request<T>(endpoint, { method: 'DELETE', token }),

  healthCheck: () => request<{ status: string }>('/health', { method: 'GET' }),
};

// Profile & Discovery API Services
export const profileService = {
  getMyProfile: (token: string | null) =>
    apiClient.get<FullPlayerProfile>('/profiles/me', token),

  getProfileById: (id: string, token: string | null) =>
    apiClient.get<FullPlayerProfile>(`/profiles/${id}`, token),

  updateProfile: (
    data: {
      displayName?: string;
      bio?: string | null;
      ageGroup?: string;
      areaId?: string | null;
      avatarUrl?: string | null;
    },
    token: string | null
  ) => apiClient.patch<FullPlayerProfile>('/profiles/me', data, token),

  updateGames: (
    games: Array<{
      gameId: string;
      skillLevel?: string | null;
      playingStyle?: string | null;
    }>,
    token: string | null
  ) => apiClient.put<FullPlayerProfile>('/profiles/me/games', { games }, token),

  updateLanguages: (languageIds: string[], token: string | null) =>
    apiClient.put<FullPlayerProfile>(
      '/profiles/me/languages',
      { languageIds },
      token
    ),

  updateGamingProfiles: (
    gamingProfiles: Array<{
      gameId: string;
      inGameName: string;
      playerId?: string | null;
    }>,
    token: string | null
  ) =>
    apiClient.put<FullPlayerProfile>(
      '/profiles/me/gaming-profiles',
      { gamingProfiles },
      token
    ),

  setInstantAvailability: (durationMinutes: number, token: string | null) =>
    apiClient.post<{
      isAvailable: boolean;
      expiresAt: string;
      durationMinutes: number;
    }>('/profiles/me/availability/instant', { durationMinutes }, token),

  clearInstantAvailability: (token: string | null) =>
    apiClient.delete<{ isAvailable: boolean; expiresAt: null }>(
      '/profiles/me/availability/instant',
      token
    ),

  setScheduledAvailability: (
    slots: ScheduledSlot[],
    token: string | null
  ) =>
    apiClient.put<ScheduledSlot[]>(
      '/profiles/me/availability/scheduled',
      { slots },
      token
    ),

  discoverPlayers: (filters: DiscoveryFilters, token: string | null) => {
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.gameId) params.set('gameId', filters.gameId);
    if (filters.areaId) params.set('areaId', filters.areaId);
    if (filters.languageId) params.set('languageId', filters.languageId);
    if (filters.skillLevel) params.set('skillLevel', filters.skillLevel);
    if (filters.playingStyle) params.set('playingStyle', filters.playingStyle);
    if (filters.availability && filters.availability !== 'all')
      params.set('availability', filters.availability);
    if (filters.search) params.set('search', filters.search);
    if (filters.page) params.set('page', String(filters.page));
    if (filters.limit) params.set('limit', String(filters.limit));

    const qs = params.toString();
    return apiClient.get<DiscoveryResult>(
      `/profiles/discovery${qs ? `?${qs}` : ''}`,
      token
    );
  },

  getOptions: async () => {
    const res = await apiClient.get<{
      games: Array<
        GameSummary & {
          icon_name?: string;
          default_players?: number;
          requires_physical_location?: boolean;
          supports_gaming_id?: boolean;
          is_active?: boolean;
          game_categories?:
            | { slug?: GameSummary['category']; name?: string }
            | Array<{ slug?: GameSummary['category']; name?: string }>;
        }
      >;
      areas: Array<AreaSummary & { is_active?: boolean }>;
      languages: Array<LanguageSummary & { is_active?: boolean }>;
    }>('/onboarding/options');

    const games: GameSummary[] = (res.data.games || []).map((g) => {
      const cat = Array.isArray(g.game_categories)
        ? g.game_categories[0]
        : g.game_categories;
      return {
        id: g.id,
        slug: g.slug,
        name: g.name,
        category: g.category ?? cat?.slug ?? 'outdoor',
        categoryName: g.categoryName ?? cat?.name,
        description: g.description ?? '',
        iconName: g.iconName ?? g.icon_name ?? 'gamepad-2',
        defaultPlayers: g.defaultPlayers ?? g.default_players ?? 2,
        requiresPhysicalLocation:
          g.requiresPhysicalLocation ?? g.requires_physical_location ?? true,
        supportsGamingId: g.supportsGamingId ?? g.supports_gaming_id ?? false,
        isActive: g.isActive ?? g.is_active ?? true,
      };
    });

    return {
      ...res,
      data: {
        games,
        areas: (res.data.areas || []).map((a) => ({
          ...a,
          isActive: a.isActive ?? a.is_active ?? true,
        })),
        languages: (res.data.languages || []).map((l) => ({
          ...l,
          isActive: l.isActive ?? l.is_active ?? true,
        })),
      },
    };
  },
};

export const matchService = {
  getMeetingPlaces: (gameId?: string) => {
    const qs = gameId ? `?gameId=${gameId}` : '';
    return apiClient.get<MeetingPlaceSummary[]>(`/matches/meeting-places${qs}`);
  },

  discoverMatches: (filters: MatchDiscoveryFilters, token?: string | null) => {
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.gameId) params.set('gameId', filters.gameId);
    if (filters.areaId) params.set('areaId', filters.areaId);
    if (filters.languageId) params.set('languageId', filters.languageId);
    if (filters.skillLevel) params.set('skillLevel', filters.skillLevel);
    if (filters.playingStyle) params.set('playingStyle', filters.playingStyle);
    if (filters.joiningMethod) params.set('joiningMethod', filters.joiningMethod);
    if (filters.status) params.set('status', filters.status);
    if (filters.date) params.set('date', filters.date);
    if (filters.search) params.set('search', filters.search);
    if (filters.page) params.set('page', String(filters.page));
    if (filters.limit) params.set('limit', String(filters.limit));

    const qs = params.toString();
    return apiClient.get<MatchDiscoveryResult>(
      `/matches/discovery${qs ? `?${qs}` : ''}`,
      token
    );
  },

  getMatchById: (id: string, token?: string | null) =>
    apiClient.get<FullMatchDetails>(`/matches/${id}`, token),

  createMatch: (payload: CreateMatchPayload, token: string | null) =>
    apiClient.post<FullMatchDetails>('/matches', payload, token),

  joinMatch: (id: string, token: string | null) =>
    apiClient.post<FullMatchDetails>(`/matches/${id}/join`, {}, token),

  leaveMatch: (id: string, token: string | null) =>
    apiClient.post<{ success: boolean; message: string }>(`/matches/${id}/leave`, {}, token),

  submitJoinRequest: (id: string, message: string | undefined, token: string | null) =>
    apiClient.post<any>(`/matches/${id}/join-request`, { message }, token),

  respondJoinRequest: (
    matchId: string,
    requestId: string,
    action: 'accept' | 'reject',
    token: string | null
  ) =>
    apiClient.post<{ success: boolean; action: string }>(
      `/matches/${matchId}/join-requests/${requestId}/${action}`,
      {},
      token
    ),

  invitePlayer: (matchId: string, inviteeProfileId: string, token: string | null) =>
    apiClient.post<any>(`/matches/${matchId}/invitations`, { inviteeProfileId }, token),

  respondInvitation: (
    invitationId: string,
    action: 'accept' | 'decline',
    token: string | null
  ) =>
    apiClient.post<{ success: boolean; action: string }>(
      `/matches/invitations/${invitationId}/${action}`,
      {},
      token
    ),

  updateSessionDetails: (
    matchId: string,
    details: { roomCode?: string | null; roomPassword?: string | null; joiningInstructions?: string | null },
    token: string | null
  ) =>
    apiClient.put<{ roomCode: string | null; roomPassword: string | null; joiningInstructions: string | null }>(
      `/matches/${matchId}/session-details`,
      details,
      token
    ),

  cancelMatch: (matchId: string, token: string | null) =>
    apiClient.post<{ success: boolean; matchId: string }>(`/matches/${matchId}/cancel`, {}, token),

  completeMatch: (matchId: string, token: string | null) =>
    apiClient.post<{ success: boolean; matchId: string }>(`/matches/${matchId}/complete`, {}, token),

  getUserMatches: (
    type: 'organized' | 'joined' | 'invitations' | 'requests' | 'history',
    token: string | null
  ) => apiClient.get<any[]>(`/matches/me/${type}`, token),
};

export const matchmakingService = {
  getMatchCandidates: (matchId: string, token: string | null, limit = 10) =>
    apiClient.get<MatchCandidateRecommendation[]>(
      `/matchmaking/matches/${matchId}/candidates?limit=${limit}`,
      token
    ),

  getRecommendations: (token: string | null, category?: string) => {
    const qs = category && category !== 'for_you' ? `?category=${category}` : '';
    return apiClient.get<PersonalizedRecommendations>(
      `/matchmaking/recommendations${qs}`,
      token
    );
  },
};

export const communicationService = {
  getConversations: (token: string | null) =>
    apiClient.get<ConversationItem[]>('/communication/conversations', token),

  getOrCreateDirectConversation: (recipientProfileId: string, token: string | null) =>
    apiClient.post<ConversationItem>(
      '/communication/conversations/direct',
      { recipientProfileId },
      token
    ),

  getOrCreateMatchConversation: (matchId: string, token: string | null) =>
    apiClient.get<ConversationItem>(
      `/communication/conversations/match/${matchId}`,
      token
    ),

  getConversationMessages: (
    conversationId: string,
    token: string | null,
    page = 1,
    limit = 50
  ) =>
    apiClient.get<ConversationDetailsResponse>(
      `/communication/conversations/${conversationId}/messages?page=${page}&limit=${limit}`,
      token
    ),

  sendMessage: (
    conversationId: string,
    content: string,
    token: string | null
  ) =>
    apiClient.post<MessageItem>(
      `/communication/conversations/${conversationId}/messages`,
      { content },
      token
    ),

  getNotifications: (token: string | null, unreadOnly = false) =>
    apiClient.get<NotificationsResponse>(
      `/communication/notifications${unreadOnly ? '?unreadOnly=true' : ''}`,
      token
    ),

  markNotificationRead: (notificationId: string, token: string | null) =>
    apiClient.patch<any>(
      `/communication/notifications/${notificationId}/read`,
      {},
      token
    ),

  markAllNotificationsRead: (token: string | null) =>
    apiClient.patch<{ success: boolean }>(
      '/communication/notifications/read-all',
      {},
      token
    ),

  blockUser: (blockedProfileId: string, token: string | null) =>
    apiClient.post<{ success: boolean; message: string; blockedId: string }>(
      '/communication/users/block',
      { blockedProfileId },
      token
    ),

  unblockUser: (blockedProfileId: string, token: string | null) =>
    apiClient.post<{ success: boolean; message: string; unblockedId: string }>(
      '/communication/users/unblock',
      { blockedProfileId },
      token
    ),

  getBlockedUsers: (token: string | null) =>
    apiClient.get<BlockedUserItem[]>('/communication/users/blocked', token),

  report: (payload: ReportPayload, token: string | null) =>
    apiClient.post<{ success: boolean; message: string; reportId: string }>(
      '/communication/reports',
      payload,
      token
    ),
};

export const socialService = {
  // Friends
  getFriends: (token: string | null) =>
    apiClient.get<FriendItem[]>('/social/friends', token),

  getFriendRequests: (token: string | null) =>
    apiClient.get<FriendRequestsResponse>('/social/friends/requests', token),

  getFriendshipStatus: (targetId: string, token: string | null) =>
    apiClient.get<FriendshipStatusResponse>(
      `/social/friends/status/${targetId}`,
      token
    ),

  sendFriendRequest: (addresseeId: string, token: string | null) =>
    apiClient.post<{ success: boolean; message: string; status: string }>(
      '/social/friends/request',
      { addresseeId },
      token
    ),

  respondFriendRequest: (
    friendshipId: string,
    action: 'accept' | 'decline',
    token: string | null
  ) =>
    apiClient.post<{ success: boolean; message: string; status: string }>(
      '/social/friends/respond',
      { friendshipId, action },
      token
    ),

  removeFriend: (friendProfileId: string, token: string | null) =>
    apiClient.delete<{ success: boolean; message: string }>(
      `/social/friends/${friendProfileId}`,
      token
    ),

  // Communities
  getCommunities: (
    query: { gameId?: string; search?: string } = {},
    token: string | null
  ) => {
    const params = new URLSearchParams();
    if (query.gameId) params.append('gameId', query.gameId);
    if (query.search) params.append('search', query.search);
    const qs = params.toString() ? `?${params.toString()}` : '';
    return apiClient.get<CommunityItem[]>(`/social/communities${qs}`, token);
  },

  getCommunityById: (id: string, token: string | null) =>
    apiClient.get<FullCommunityDetails>(`/social/communities/${id}`, token),

  createCommunity: (payload: CreateCommunityPayload, token: string | null) =>
    apiClient.post<{ id: string; name: string; message: string }>(
      '/social/communities',
      payload,
      token
    ),

  joinCommunity: (id: string, token: string | null) =>
    apiClient.post<{ success: boolean; message: string }>(
      `/social/communities/${id}/join`,
      {},
      token
    ),

  leaveCommunity: (id: string, token: string | null) =>
    apiClient.post<{ success: boolean; message: string }>(
      `/social/communities/${id}/leave`,
      {},
      token
    ),

  getCommunityConversation: (id: string, token: string | null) =>
    apiClient.get<ConversationItem>(
      `/social/communities/${id}/conversation`,
      token
    ),

  // Match Waitlist
  getMatchWaitlist: (matchId: string, token: string | null) =>
    apiClient.get<MatchWaitlistResponse>(
      `/social/matches/${matchId}/waitlist`,
      token
    ),

  joinMatchWaitlist: (matchId: string, token: string | null) =>
    apiClient.post<{ success: boolean; position: number; message: string }>(
      `/social/matches/${matchId}/waitlist/join`,
      {},
      token
    ),

  leaveMatchWaitlist: (matchId: string, token: string | null) =>
    apiClient.post<{ success: boolean; message: string }>(
      `/social/matches/${matchId}/waitlist/leave`,
      {},
      token
    ),

  promoteWaitlistPlayer: (
    matchId: string,
    waitlistProfileId: string,
    token: string | null
  ) =>
    apiClient.post<{ success: boolean; message: string; occupied: number; capacity: number }>(
      `/social/matches/${matchId}/waitlist/promote`,
      { waitlistProfileId },
      token
    ),
};

export const aiSearchService = {
  search: (
    prompt: string,
    target: 'players' | 'matches' | 'both' = 'both',
    limit = 10,
    token: string | null = null
  ) =>
    apiClient.post<AISearchResponse>(
      '/search/ai',
      { prompt, target, limit },
      token
    ),

  getStatus: () =>
    apiClient.get<AISearchStatusResponse>('/search/ai/status', null),
};

export const adminService = {
  getMe: (token: string | null) =>
    apiClient.get<AdminStatusResponse>('/admin/me', token),

  getAnalytics: (token: string | null) =>
    apiClient.get<AdminAnalytics>('/admin/analytics', token),

  listUsers: (
    params: { search?: string; status?: string; page?: number },
    token: string | null
  ) => {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.status) qs.set('status', params.status);
    if (params.page) qs.set('page', String(params.page));
    return apiClient.get<{
      users: AdminUserItem[];
      pagination: { page: number; limit: number; total: number; totalPages: number };
    }>(`/admin/users?${qs.toString()}`, token);
  },

  updateUserStatus: (
    profileId: string,
    accountStatus: 'active' | 'suspended' | 'deactivated',
    token: string | null
  ) =>
    apiClient.patch<{ success: boolean; profileId: string; accountStatus: string }>(
      `/admin/users/${profileId}/status`,
      { accountStatus },
      token
    ),

  listGames: (token: string | null) =>
    apiClient.get<{
      games: AdminGameItem[];
      categories: { id: string; name: string; slug: string }[];
    }>('/admin/games', token),

  createGame: (payload: Record<string, unknown>, token: string | null) =>
    apiClient.post<{ id: string; name: string; slug: string }>(
      '/admin/games',
      payload,
      token
    ),

  updateGame: (
    gameId: string,
    payload: Record<string, unknown>,
    token: string | null
  ) =>
    apiClient.patch<{ id: string; name: string; is_active: boolean }>(
      `/admin/games/${gameId}`,
      payload,
      token
    ),

  listMeetingPlaces: (token: string | null) =>
    apiClient.get<{
      meetingPlaces: AdminMeetingPlaceItem[];
      areas: { id: string; name: string; slug: string; is_active: boolean }[];
    }>('/admin/meeting-places', token),

  createMeetingPlace: (payload: Record<string, unknown>, token: string | null) =>
    apiClient.post<{ id: string; name: string }>(
      '/admin/meeting-places',
      payload,
      token
    ),

  updateMeetingPlace: (
    placeId: string,
    payload: Record<string, unknown>,
    token: string | null
  ) =>
    apiClient.patch<{ id: string; name: string; is_active: boolean }>(
      `/admin/meeting-places/${placeId}`,
      payload,
      token
    ),

  listReports: (status: string, token: string | null) =>
    apiClient.get<AdminReportItem[]>(
      `/admin/reports?status=${encodeURIComponent(status)}`,
      token
    ),

  resolveReport: (
    reportId: string,
    status: 'pending' | 'reviewed' | 'dismissed',
    adminNotes: string,
    token: string | null
  ) =>
    apiClient.patch<{ id: string; status: string; admin_notes: string | null }>(
      `/admin/reports/${reportId}`,
      { status, adminNotes },
      token
    ),

  listMatches: (token: string | null) =>
    apiClient.get<any[]>('/admin/matches', token),

  cancelMatch: (matchId: string, token: string | null) =>
    apiClient.post<{ id: string; status: string }>(
      `/admin/matches/${matchId}/cancel`,
      {},
      token
    ),

  listCommunities: (token: string | null) =>
    apiClient.get<any[]>('/admin/communities', token),

  toggleCommunity: (communityId: string, isActive: boolean, token: string | null) =>
    apiClient.patch<{ id: string; is_active: boolean }>(
      `/admin/communities/${communityId}/status`,
      { isActive },
      token
    ),
};

