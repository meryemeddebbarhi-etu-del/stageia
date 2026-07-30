/**
 * notification.service.js
 * ------------------------------------------------------------------
 * Business logic for in-app notifications.
 *
 * `notifyUser` is exported for OTHER services to call directly (e.g.
 * a future call from task.service.js when a task is assigned, or
 * meeting.service.js when a meeting is scheduled) - it is the
 * programmatic entry point, while the controller/routes below only
 * expose the user-facing "my notifications" and the ADMIN broadcast.
 * ------------------------------------------------------------------
 */
const notificationRepository = require('../repositories/notification.repository');
const userRepository = require('../repositories/user.repository');
const { getPaginationParams, buildPaginationMeta } = require('../utils/pagination.util');
const ApiError = require('../utils/ApiError');
const { NOTIFICATION_TYPE } = require('../constants/notificationType');

/**
 * Programmatic entry point used by other services to notify a single
 * user. Never throws on a missing user - notifications are best
 * effort and should never break the calling business operation.
 */
async function notifyUser(userId, { title, message, type = NOTIFICATION_TYPE.INFO, link }) {
  return notificationRepository.create({ userId, title, message, type, link });
}

/**
 * ADMIN-only: sends the same notification to every user matching a
 * role filter (or every user, if no role is given).
 */
async function broadcastNotification(payload) {
  const recipientIds = await userRepository.findAllIds({ role: payload.role });
  if (recipientIds.length === 0) return { recipientCount: 0 };

  await notificationRepository.createMany(
    recipientIds.map((userId) => ({
      userId,
      title: payload.title,
      message: payload.message,
      type: payload.type || NOTIFICATION_TYPE.SYSTEM,
      link: payload.link,
    }))
  );

  return { recipientCount: recipientIds.length };
}

async function listMyNotifications(query, requestingUser) {
  const { page, limit, skip, take } = getPaginationParams(query);
  const filters = { isRead: query.isRead === 'true' ? true : query.isRead === 'false' ? false : undefined, type: query.type };

  const [items, total, unreadCount] = await Promise.all([
    notificationRepository.findAllForUser(requestingUser.id, filters, { skip, take }),
    notificationRepository.count(requestingUser.id, filters),
    notificationRepository.countUnread(requestingUser.id),
  ]);

  return { items, meta: { ...buildPaginationMeta(total, page, limit), unreadCount } };
}

async function markAsRead(id, requestingUser) {
  const notification = await notificationRepository.findById(id);
  if (!notification) throw ApiError.notFound('Notification not found.');
  if (notification.userId !== requestingUser.id) {
    throw ApiError.forbidden('You can only mark your own notifications as read.');
  }
  return notificationRepository.markAsRead(id);
}

async function markAllAsRead(requestingUser) {
  const result = await notificationRepository.markAllAsRead(requestingUser.id);
  return { updatedCount: result.count };
}

module.exports = { notifyUser, broadcastNotification, listMyNotifications, markAsRead, markAllAsRead };
