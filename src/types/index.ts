export type GameCategorySlug = 'outdoor' | 'indoor' | 'online';

export type AgeGroup = 'below_18' | '18_and_above';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';

export type PlayingStyle = 'casual' | 'competitive';

export type UserRole = 'player' | 'admin';

export type JoiningMethod = 'open' | 'approval' | 'private';

export type MatchStatus =
  | 'recruiting'
  | 'full'
  | 'completed'
  | 'cancelled'
  | 'ended';

export interface GameSummary {
  id: string;
  slug: string;
  name: string;
  category: GameCategorySlug;
  categoryName?: string;
  description: string;
  iconName: string;
  defaultPlayers: number;
  requiresPhysicalLocation: boolean;
  supportsGamingId: boolean;
  isActive: boolean;
}

export interface AreaSummary {
  id: string;
  slug: string;
  name: string;
  isActive: boolean;
}

export interface LanguageSummary {
  id: string;
  code: string;
  name: string;
  isActive?: boolean;
}

export interface PlayerGamePreference {
  id: string;
  slug: string;
  name: string;
  iconName: string;
  category: GameCategorySlug;
  categoryName?: string;
  requiresPhysicalLocation: boolean;
  supportsGamingId: boolean;
  skillLevel: SkillLevel | null;
  playingStyle: PlayingStyle | null;
}

export interface PlayerGamingProfile {
  id: string;
  gameId: string;
  gameSlug: string;
  gameName: string;
  inGameName: string;
  playerId: string | null;
}

export interface InstantAvailability {
  isAvailable: boolean;
  expiresAt: string | null;
}

export interface ScheduledSlot {
  id?: string;
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
}

export interface FullPlayerProfile {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  role: UserRole;
  ageGroup: AgeGroup | null;
  bio: string | null;
  onboardingCompleted: boolean;
  accountStatus: string;
  isDemoProfile: boolean;
  isLoginEnabled: boolean;
  createdAt: string;
  area: {
    id: string;
    slug: string;
    name: string;
  } | null;
  games: PlayerGamePreference[];
  languages: LanguageSummary[];
  gamingProfiles: PlayerGamingProfile[];
  availability: {
    instant: InstantAvailability;
    scheduled: ScheduledSlot[];
  };
}

export interface DiscoveryPlayerItem {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  ageGroup: AgeGroup | null;
  bio: string | null;
  isDemoProfile: boolean;
  isLoginEnabled: boolean;
  area: {
    id: string;
    slug: string;
    name: string;
  } | null;
  games: {
    id: string;
    slug: string;
    name: string;
    iconName: string;
    category: GameCategorySlug;
    skillLevel: SkillLevel | null;
    playingStyle: PlayingStyle | null;
  }[];
  languages: {
    id: string;
    code: string;
    name: string;
  }[];
  instantAvailability: InstantAvailability;
}

export interface DiscoveryPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DiscoveryResult {
  players: DiscoveryPlayerItem[];
  pagination: DiscoveryPagination;
}

export interface DiscoveryFilters {
  category?: GameCategorySlug;
  gameId?: string;
  areaId?: string;
  languageId?: string;
  skillLevel?: SkillLevel;
  playingStyle?: PlayingStyle;
  availability?: 'all' | 'instant' | 'weekday' | 'weekend';
  search?: string;
  page?: number;
  limit?: number;
}

export interface MeetingPlaceSummary {
  id: string;
  name: string;
  address: string;
  area: {
    id?: string;
    slug?: string;
    name: string;
  } | string;
}

export interface MatchParticipant {
  id: string;
  profileId: string;
  status: 'confirmed' | 'cancelled';
  joinedAt: string;
  profile: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
    role: UserRole;
    ageGroup: AgeGroup | null;
    isDemoProfile: boolean;
    area?: string;
  };
}

export interface MatchSessionDetails {
  roomCode: string | null;
  roomPassword: string | null;
  joiningInstructions: string | null;
}

export interface MatchSummary {
  id: string;
  matchDate: string;
  startTime: string;
  durationMinutes: number;
  totalCapacity: number;
  guestCount: number;
  occupiedSlots: number;
  remainingSlots: number;
  joiningMethod: JoiningMethod;
  status: MatchStatus;
  skillLevel: SkillLevel | null;
  playingStyle: PlayingStyle | null;
  additionalInstructions: string | null;
  createdAt: string;
  game: {
    id: string;
    slug: string;
    name: string;
    iconName: string;
    requiresPhysicalLocation: boolean;
    supportsGamingId: boolean;
    category: string;
  };
  meetingPlace: {
    id: string;
    name: string;
    address: string;
    area: string;
  } | null;
  organizer: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
    role: string;
    ageGroup: AgeGroup | null;
    bio?: string | null;
    isDemoProfile: boolean;
    area?: string;
  };
  preferredLanguage: string | null;
}

export interface FullMatchDetails extends MatchSummary {
  participants: MatchParticipant[];
  sessionDetails: MatchSessionDetails | null;
  hasSessionDetails: boolean;
  isOnline: boolean;
  userRelation: {
    isOrganizer: boolean;
    isParticipant: boolean;
    hasPendingJoinRequest: boolean;
    userJoinRequest: {
      id: string;
      status: string;
      message: string | null;
      createdAt: string;
    } | null;
    hasPendingInvitation: boolean;
    userInvitation: {
      id: string;
      status: string;
      createdAt: string;
    } | null;
    canJoinDirectly: boolean;
    canRequestToJoin: boolean;
  };
  joinRequests: {
    id: string;
    applicantId: string;
    status: 'pending' | 'accepted' | 'rejected';
    message: string | null;
    createdAt: string;
    profiles: {
      id: string;
      displayName: string;
      avatarUrl: string | null;
      ageGroup: AgeGroup | null;
      areas?: { name: string };
    };
  }[];
  invitations: {
    id: string;
    inviteeId: string;
    status: 'pending' | 'accepted' | 'declined';
    createdAt: string;
    profiles: {
      id: string;
      displayName: string;
      avatarUrl: string | null;
      ageGroup: AgeGroup | null;
      areas?: { name: string };
    };
  }[];
}

export interface MatchDiscoveryFilters {
  category?: GameCategorySlug;
  gameId?: string;
  areaId?: string;
  languageId?: string;
  skillLevel?: SkillLevel;
  playingStyle?: PlayingStyle;
  joiningMethod?: JoiningMethod;
  status?: MatchStatus | 'all';
  date?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface MatchDiscoveryResult {
  matches: MatchSummary[];
  pagination: DiscoveryPagination;
}

export interface CreateMatchPayload {
  gameId: string;
  matchDate: string;
  startTime: string;
  durationMinutes: number;
  totalCapacity: number;
  guestCount: number;
  meetingPlaceId?: string | null;
  joiningMethod: JoiningMethod;
  preferredLanguageId?: string | null;
  skillLevel?: SkillLevel | null;
  playingStyle?: PlayingStyle | null;
  additionalInstructions?: string | null;
  sessionDetails?: {
    roomCode?: string | null;
    roomPassword?: string | null;
    joiningInstructions?: string | null;
  } | null;
}

export interface MatchCandidateRecommendation {
  candidate: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
    ageGroup: AgeGroup | null;
    isDemoProfile: boolean;
    area: string | null;
    skillLevel: SkillLevel | null;
    playingStyle: PlayingStyle | null;
    languages: string[];
    instantAvailable: boolean;
  };
  compatibilityScore: number;
  factors: {
    availability: number;
    areaProximity: number;
    language: number;
    skill: number;
    style: number;
  };
  reasons: string[];
}

export interface RecommendedMatchItem {
  id: string;
  matchDate: string;
  startTime: string;
  durationMinutes: number;
  totalCapacity: number;
  guestCount: number;
  occupiedSlots: number;
  remainingSlots: number;
  joiningMethod: JoiningMethod;
  status: MatchStatus;
  game: {
    id: string;
    slug: string;
    name: string;
    category: string;
    requiresPhysicalLocation: boolean;
  };
  meetingPlace: {
    name: string;
    area: string;
  } | null;
  organizer: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
    area?: string;
  };
  compatibilityScore: number;
  reasons: string[];
}

export interface RecommendedPlayerItem {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  ageGroup: AgeGroup | null;
  isDemoProfile: boolean;
  area: string | null;
  topGame: string;
  skillLevel: SkillLevel | null;
  playingStyle: PlayingStyle | null;
  languages: string[];
  instantAvailable: boolean;
  compatibilityScore: number;
  reasons: string[];
}

export interface PersonalizedRecommendations {
  recommendedMatches: RecommendedMatchItem[];
  recommendedPlayers: RecommendedPlayerItem[];
}

export type ConversationType = 'direct' | 'match' | 'community';

export interface ConversationMember {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  role: string;
  ageGroup?: string | null;
}

export interface MessageItem {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  createdAt: string;
  sender?: {
    id?: string;
    displayName?: string;
    avatarUrl?: string | null;
    role?: string;
  };
}

export interface ConversationItem {
  id: string;
  type: ConversationType;
  matchId?: string | null;
  communityId?: string | null;
  match?: {
    id: string;
    title: string;
    status: string;
    gameName?: string;
    iconName?: string;
  } | null;
  recipient?: ConversationMember | null;
  lastMessage?: {
    id: string;
    content: string;
    senderId: string;
    createdAt: string;
  } | null;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ConversationDetailsResponse {
  conversation: {
    id: string;
    type: ConversationType;
    matchId?: string | null;
    communityId?: string | null;
    match?: any;
    members: ConversationMember[];
  };
  messages: MessageItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface NotificationItem {
  id: string;
  recipientId: string;
  actorId?: string | null;
  actor?: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
  } | null;
  type: string;
  title: string;
  body: string;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: string;
}

export interface NotificationsResponse {
  notifications: NotificationItem[];
  unreadCount: number;
}

export interface BlockedUserItem {
  id: string;
  blockedId: string;
  displayName: string;
  avatarUrl: string | null;
  createdAt: string;
}

export interface ReportPayload {
  reportedProfileId?: string;
  matchId?: string;
  communityId?: string;
  reason: string;
  details?: string;
}

export interface FriendItem {
  id: string;
  friendshipId: string;
  displayName: string;
  avatarUrl: string | null;
  ageGroup: string | null;
  role: string;
  area: { id: string; name: string } | null;
  games: { id: string; name: string; iconName: string }[];
  since: string;
}

export interface FriendRequestsResponse {
  incoming: {
    id: string;
    createdAt: string;
    sender: {
      id: string;
      displayName: string;
      avatarUrl: string | null;
      ageGroup: string | null;
      area?: string;
    };
  }[];
  outgoing: {
    id: string;
    createdAt: string;
    recipient: {
      id: string;
      displayName: string;
      avatarUrl: string | null;
      ageGroup: string | null;
      area?: string;
    };
  }[];
}

export interface FriendshipStatusResponse {
  status: 'self' | 'none' | 'pending_sent' | 'pending_received' | 'friends';
  friendshipId?: string;
}

export interface CommunityItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string | null;
  game: {
    id: string;
    name: string;
    slug: string;
    iconName: string;
    category?: string;
    requiresPhysicalLocation?: boolean;
  };
  creator: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
  };
  memberCount: number;
  isMember?: boolean;
  role?: string | null;
  createdAt: string;
}

export interface CommunityMemberItem {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  role: string;
  joinedAt: string;
}

export interface FullCommunityDetails extends CommunityItem {
  members: CommunityMemberItem[];
}

export interface CreateCommunityPayload {
  name: string;
  description: string;
  gameId: string;
  imageUrl?: string;
}

export interface WaitlistEntryItem {
  id: string;
  matchId: string;
  profileId: string;
  position: number;
  status: string;
  displayName: string;
  avatarUrl: string | null;
  ageGroup: string | null;
  createdAt: string;
}

export interface MatchWaitlistResponse {
  waitlist: WaitlistEntryItem[];
  userPosition: number | null;
}

export interface AISearchExtractedFilters {
  gameName: string | null;
  gameSlug: string | null;
  gameCategory: 'outdoor' | 'indoor' | 'online' | null;
  areaName: string | null;
  areaSlug: string | null;
  skillLevel: 'beginner' | 'intermediate' | 'advanced' | null;
  playingStyle: 'casual' | 'competitive' | 'both' | null;
  timePreference: 'now' | 'morning' | 'afternoon' | 'evening' | 'night' | null;
  dayPreference: string | null;
  languageName: string | null;
  target: 'players' | 'matches' | 'both';
  intentSummary: string;
}

export interface AISearchPlayerItem {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  areaName: string | null;
  skillLevel: string | null;
  playingStyle: string | null;
  isDemoProfile: boolean;
  compatibilityScore: number;
  reasons: string[];
  games: {
    name: string;
    skillLevel: string | null;
    isFavorite: boolean;
  }[];
}

export interface AISearchMatchItem {
  id: string;
  gameName: string;
  category: string;
  matchDate: string;
  startTime: string;
  durationMinutes: number;
  locationName: string;
  areaName: string;
  totalCapacity: number;
  occupiedCount: number;
  availablePositions: number;
  skillLevel: string | null;
  organizerName: string;
  status: string;
}

export interface AISearchResponse {
  query: string;
  source: 'gemini_ai' | 'local_parser';
  modelUsed?: string;
  extractedFilters: AISearchExtractedFilters;
  summary: string;
  players: AISearchPlayerItem[];
  matches: AISearchMatchItem[];
}

export interface AISearchStatusResponse {
  geminiConfigured: boolean;
  model: string;
  localityScope: string;
  features: string[];
}

export interface AdminStatusResponse {
  isAdmin: boolean;
  role: string;
  profileId: string | null;
  displayName?: string;
}

export interface AdminAnalytics {
  users: {
    total: number;
    active: number;
    suspended: number;
    minors: number;
    realAccounts: number;
    demoAccounts: number;
  };
  matches: {
    total: number;
    open: number;
    full: number;
    completed: number;
    cancelled: number;
    averageFillRate: number;
  };
  communities: {
    total: number;
    active: number;
  };
  reports: {
    total: number;
    pending: number;
    reviewed: number;
    dismissed: number;
  };
  areaDistribution: {
    id: string;
    name: string;
    slug: string;
    playerCount: number;
  }[];
  topGames: {
    id: string;
    name: string;
    category: string;
    playersCount: number;
    matchesCount: number;
    isActive: boolean;
  }[];
}

export interface AdminUserItem {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  role: string;
  ageGroup: string | null;
  accountStatus: 'active' | 'suspended' | 'deactivated';
  isDemoProfile: boolean;
  onboardingCompleted: boolean;
  areaName: string;
  createdAt: string;
}

export interface AdminGameItem {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  description: string;
  iconName: string;
  defaultMaxPlayers: number;
  requiresPhysicalLocation: boolean;
  supportsGamingId: boolean;
  isActive: boolean;
}

export interface AdminMeetingPlaceItem {
  id: string;
  name: string;
  areaId: string;
  areaName: string;
  placeType: 'turf' | 'ground' | 'court' | 'park' | 'community_centre';
  address: string;
  description: string;
  isActive: boolean;
  compatibleGames: { id: string; name: string }[];
}

export interface AdminReportItem {
  id: string;
  reason: string;
  details: string | null;
  status: 'pending' | 'reviewed' | 'dismissed';
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
  reporter: { id: string; displayName: string } | null;
  reportedProfile: {
    id: string;
    displayName: string;
    accountStatus: string;
  } | null;
  match: {
    id: string;
    gameName: string;
    matchDate: string;
    status: string;
  } | null;
  community: { id: string; name: string } | null;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiErrorPayload {
  success: false;
  error: string;
  details?: unknown;
}
