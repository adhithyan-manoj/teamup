import { Router, type Request } from 'express';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import {
  blockUser,
  getBlockedUsers,
  getConversationMessages,
  getNotifications,
  getOrCreateDirectConversation,
  getOrCreateMatchConversation,
  getUserConversations,
  markAllNotificationsRead,
  markNotificationRead,
  reportUser,
  sendMessage,
  unblockUser,
} from '../services/communication.service.js';
import {
  blockUserSchema,
  conversationPaginationSchema,
  createDirectConversationSchema,
  reportUserSchema,
  sendMessageSchema,
  unblockUserSchema,
} from '../validators/communication.validator.js';

export const communicationRouter = Router();

function getParam(param: string | string[] | undefined): string {
  if (Array.isArray(param)) return param[0];
  return param || '';
}

// All communication endpoints require authenticated user
communicationRouter.use(requireAuth);

// 1. Get user conversations list
communicationRouter.get('/conversations', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const conversations = await getUserConversations(authReq.clerkUserId!);
    res.json({ success: true, data: conversations });
  } catch (err) {
    next(err);
  }
});

// 2. Start or get direct conversation
communicationRouter.post('/conversations/direct', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const { recipientProfileId } = createDirectConversationSchema.parse(req.body);
    const conversation = await getOrCreateDirectConversation(
      authReq.clerkUserId!,
      recipientProfileId
    );
    res.json({ success: true, data: conversation });
  } catch (err) {
    next(err);
  }
});

// 3. Get or initialize match group chat
communicationRouter.get('/conversations/match/:matchId', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const matchId = getParam(req.params.matchId);
    const conversation = await getOrCreateMatchConversation(
      authReq.clerkUserId!,
      matchId
    );
    res.json({ success: true, data: conversation });
  } catch (err) {
    next(err);
  }
});

// 4. Get messages in conversation (with pagination & marks read)
communicationRouter.get('/conversations/:id/messages', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const conversationId = getParam(req.params.id);
    const { page, limit } = conversationPaginationSchema.parse(req.query);
    const result = await getConversationMessages(
      authReq.clerkUserId!,
      conversationId,
      page,
      limit
    );
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 5. Send message in conversation
communicationRouter.post('/conversations/:id/messages', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const conversationId = getParam(req.params.id);
    const { content } = sendMessageSchema.parse(req.body);
    const message = await sendMessage(authReq.clerkUserId!, conversationId, content);
    res.status(201).json({ success: true, data: message });
  } catch (err) {
    next(err);
  }
});

// 6. Get notifications
communicationRouter.get('/notifications', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const unreadOnly = req.query.unreadOnly === 'true';
    const result = await getNotifications(authReq.clerkUserId!, unreadOnly);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 7. Mark single notification as read
communicationRouter.patch('/notifications/:id/read', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const notificationId = getParam(req.params.id);
    const result = await markNotificationRead(authReq.clerkUserId!, notificationId);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 8. Mark all notifications as read
communicationRouter.patch('/notifications/read-all', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const result = await markAllNotificationsRead(authReq.clerkUserId!);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 9. Block user
communicationRouter.post('/users/block', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const { blockedProfileId } = blockUserSchema.parse(req.body);
    const result = await blockUser(authReq.clerkUserId!, blockedProfileId);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 10. Unblock user
communicationRouter.post('/users/unblock', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const { blockedProfileId } = unblockUserSchema.parse(req.body);
    const result = await unblockUser(authReq.clerkUserId!, blockedProfileId);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});

// 11. Get blocked users list
communicationRouter.get('/users/blocked', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const list = await getBlockedUsers(authReq.clerkUserId!);
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

// 12. Submit user / match report
communicationRouter.post('/reports', async (req: Request, res, next) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const input = reportUserSchema.parse(req.body);
    const result = await reportUser(authReq.clerkUserId!, input);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});
