/**
 * Updates Service
 * 
 * Business logic for updates, comments, and reactions
 * Enforces visibility rules and permissions
 */

import 'server-only';

import type {
  Update,
  Comment,
  Reaction,
  UpdatesQueryOptions,
  CommentsQueryOptions,
  CreateUpdateInput,
  CreateCommentInput,
  AddReactionInput,
  ReactionType,
  UpdatePermissions,
} from '@/domain/update';
import {
  isUpdateVisibleToViewer,
  canViewerEditUpdate,
  canViewerDeleteUpdate,
  validateUpdateText,
  getDefaultAudience,
} from '@/domain/update';
import { getRepositories } from '@/repositories/factory';

// ============================================================================
// Types
// ============================================================================

interface ViewerContext {
  userId: string | null;
  ministryMemberships?: string[];
  eventAttendances?: string[];
  following?: string[];
  roles?: string[];
}

interface UpdateWithAuthor extends Update {
  author?: {
    id: string;
    name: string;
    avatar?: string;
  };
}

interface CommentWithAuthor extends Comment {
  author?: {
    id: string;
    name: string;
    avatar?: string;
  };
  replies?: CommentWithAuthor[];
}

// ============================================================================
// Updates
// ============================================================================

/**
 * Create a new update
 */
export async function createUpdate(
  authorId: string,
  input: CreateUpdateInput,
  viewerContext: ViewerContext
): Promise<Update> {
  // Validate permissions
  if (!viewerContext.userId || viewerContext.userId !== authorId) {
    throw new Error('Unauthorized: Cannot create update for another user');
  }
  
  // Validate text
  const validation = validateUpdateText(input.text);
  if (!validation.valid) {
    throw new Error(validation.error);
  }
  
  // Ensure profileId is set to author
  if (!input.relations.profileId) {
    input.relations.profileId = authorId;
  }
  
  // Check ministry/event permissions
  if (input.relations.ministryId) {
    const isManager = viewerContext.ministryMemberships?.includes(input.relations.ministryId);
    if (!isManager && !viewerContext.roles?.includes('admin')) {
      throw new Error('Unauthorized: Cannot post to this ministry');
    }
  }
  
  if (input.relations.eventId) {
    const canPost = viewerContext.eventAttendances?.includes(input.relations.eventId);
    if (!canPost && !viewerContext.roles?.includes('admin')) {
      throw new Error('Unauthorized: Cannot post to this event');
    }
  }
  
  const repos = getRepositories();
  return await repos.updates.createUpdate(authorId, input);
}

/**
 * Get a single update with visibility check
 */
export async function getUpdate(
  id: string,
  viewerContext: ViewerContext
): Promise<Update | null> {
  const repos = getRepositories();
  const update = await repos.updates.getUpdate(id);
  
  if (!update) return null;
  
  // Check visibility
  const visible = isUpdateVisibleToViewer(update, viewerContext.userId, {
    ministryMemberships: viewerContext.ministryMemberships,
    eventAttendances: viewerContext.eventAttendances,
    following: viewerContext.following,
  });
  
  if (!visible) return null;
  
  // Compute permissions
  update.permissions = computeUpdatePermissions(update, viewerContext);
  
  return update;
}

/**
 * List updates with visibility filtering
 */
export async function listUpdates(
  options: UpdatesQueryOptions,
  viewerContext: ViewerContext
): Promise<{
  updates: Update[];
  hasMore: boolean;
  nextCursor?: string;
}> {
  const repos = getRepositories();
  const result = await repos.updates.listUpdates(options);
  
  // Filter by visibility
  const visibleUpdates = result.updates.filter(update =>
    isUpdateVisibleToViewer(update, viewerContext.userId, {
      ministryMemberships: viewerContext.ministryMemberships,
      eventAttendances: viewerContext.eventAttendances,
      following: viewerContext.following,
    })
  );
  
  // Compute permissions for each update
  visibleUpdates.forEach(update => {
    update.permissions = computeUpdatePermissions(update, viewerContext);
  });
  
  return {
    updates: visibleUpdates,
    hasMore: result.hasMore,
    nextCursor: result.nextCursor,
  };
}

/**
 * Update an existing update
 */
export async function updateUpdate(
  id: string,
  updates: Partial<Pick<Update, 'text' | 'media' | 'link' | 'audience'>>,
  viewerContext: ViewerContext
): Promise<Update> {
  if (!viewerContext.userId) {
    throw new Error('Unauthorized: Must be logged in');
  }
  
  const repos = getRepositories();
  const existing = await repos.updates.getUpdate(id);
  
  if (!existing) {
    throw new Error('Update not found');
  }
  
  // Check edit permission
  const canEdit = canViewerEditUpdate(existing, viewerContext.userId, {
    isMinistryManager: existing.relations.ministryId 
      ? viewerContext.ministryMemberships?.includes(existing.relations.ministryId)
      : false,
    isEventManager: existing.relations.eventId
      ? viewerContext.eventAttendances?.includes(existing.relations.eventId)
      : false,
  });
  
  if (!canEdit) {
    throw new Error('Unauthorized: Cannot edit this update');
  }
  
  // Validate text if provided
  if (updates.text) {
    const validation = validateUpdateText(updates.text);
    if (!validation.valid) {
      throw new Error(validation.error);
    }
  }
  
  return await repos.updates.updateUpdate(id, updates);
}

/**
 * Delete an update
 */
export async function deleteUpdate(
  id: string,
  viewerContext: ViewerContext
): Promise<void> {
  if (!viewerContext.userId) {
    throw new Error('Unauthorized: Must be logged in');
  }
  
  const repos = getRepositories();
  const existing = await repos.updates.getUpdate(id);
  
  if (!existing) {
    throw new Error('Update not found');
  }
  
  // Check delete permission
  const canDelete = canViewerDeleteUpdate(existing, viewerContext.userId, {
    isMinistryManager: existing.relations.ministryId
      ? viewerContext.ministryMemberships?.includes(existing.relations.ministryId)
      : false,
    isEventManager: existing.relations.eventId
      ? viewerContext.eventAttendances?.includes(existing.relations.eventId)
      : false,
    isAdmin: viewerContext.roles?.includes('admin'),
  });
  
  if (!canDelete) {
    throw new Error('Unauthorized: Cannot delete this update');
  }
  
  await repos.updates.deleteUpdate(id);
}

// ============================================================================
// Reactions
// ============================================================================

/**
 * Add or switch reaction on an update
 */
export async function addReaction(
  input: AddReactionInput,
  viewerContext: ViewerContext
): Promise<Reaction> {
  if (!viewerContext.userId) {
    throw new Error('Unauthorized: Must be logged in to react');
  }
  
  // Check if update exists and is visible
  const update = await getUpdate(input.updateId, viewerContext);
  if (!update) {
    throw new Error('Update not found or not visible');
  }
  
  const repos = getRepositories();
  return await repos.updates.addReaction(viewerContext.userId, input);
}

/**
 * Remove reaction from an update
 */
export async function removeReaction(
  updateId: string,
  viewerContext: ViewerContext
): Promise<void> {
  if (!viewerContext.userId) {
    throw new Error('Unauthorized: Must be logged in');
  }
  
  const repos = getRepositories();
  await repos.updates.removeReaction(viewerContext.userId, updateId);
}

/**
 * Get viewer's reaction for an update
 */
export async function getUserReaction(
  updateId: string,
  viewerContext: ViewerContext
): Promise<Reaction | null> {
  if (!viewerContext.userId) return null;
  
  const repos = getRepositories();
  return await repos.updates.getUserReaction(viewerContext.userId, updateId);
}

// ============================================================================
// Comments
// ============================================================================

/**
 * Create a comment on an update
 */
export async function createComment(
  input: CreateCommentInput,
  viewerContext: ViewerContext
): Promise<Comment> {
  if (!viewerContext.userId) {
    throw new Error('Unauthorized: Must be logged in to comment');
  }
  
  // Check if update exists and is visible
  const update = await getUpdate(input.updateId, viewerContext);
  if (!update) {
    throw new Error('Update not found or not visible');
  }
  
  // Validate text
  if (!input.text || input.text.trim().length === 0) {
    throw new Error('Comment text cannot be empty');
  }
  
  if (input.text.length > 2000) {
    throw new Error('Comment text cannot exceed 2000 characters');
  }
  
  const repos = getRepositories();
  return await repos.updates.createComment(viewerContext.userId, input);
}

/**
 * List comments for an update
 */
export async function listComments(
  options: CommentsQueryOptions,
  viewerContext: ViewerContext
): Promise<{
  comments: Comment[];
  hasMore: boolean;
  nextCursor?: string;
}> {
  // Check if update exists and is visible
  const update = await getUpdate(options.updateId, viewerContext);
  if (!update) {
    return { comments: [], hasMore: false };
  }
  
  const repos = getRepositories();
  return await repos.updates.listComments(options);
}

/**
 * Update a comment
 */
export async function updateComment(
  id: string,
  text: string,
  viewerContext: ViewerContext
): Promise<Comment> {
  if (!viewerContext.userId) {
    throw new Error('Unauthorized: Must be logged in');
  }
  
  const repos = getRepositories();
  const existing = await repos.updates.getComment(id);
  
  if (!existing) {
    throw new Error('Comment not found');
  }
  
  // Only author can edit their comment
  if (existing.authorId !== viewerContext.userId) {
    throw new Error('Unauthorized: Can only edit your own comments');
  }
  
  // Validate text
  if (!text || text.trim().length === 0) {
    throw new Error('Comment text cannot be empty');
  }
  
  if (text.length > 2000) {
    throw new Error('Comment text cannot exceed 2000 characters');
  }
  
  return await repos.updates.updateComment(id, text);
}

/**
 * Delete a comment
 */
export async function deleteComment(
  id: string,
  viewerContext: ViewerContext
): Promise<void> {
  if (!viewerContext.userId) {
    throw new Error('Unauthorized: Must be logged in');
  }
  
  const repos = getRepositories();
  const existing = await repos.updates.getComment(id);
  
  if (!existing) {
    throw new Error('Comment not found');
  }
  
  // Get the update to check permissions
  const update = await repos.updates.getUpdate(existing.updateId);
  if (!update) {
    throw new Error('Associated update not found');
  }
  
  // Author can delete, or update author, or managers
  const canDelete =
    existing.authorId === viewerContext.userId ||
    update.authorId === viewerContext.userId ||
    (update.relations.ministryId && viewerContext.ministryMemberships?.includes(update.relations.ministryId)) ||
    (update.relations.eventId && viewerContext.eventAttendances?.includes(update.relations.eventId)) ||
    viewerContext.roles?.includes('admin');
  
  if (!canDelete) {
    throw new Error('Unauthorized: Cannot delete this comment');
  }
  
  await repos.updates.deleteComment(id);
}

/**
 * Vote on a comment
 */
export async function voteComment(
  commentId: string,
  direction: 'up' | 'down',
  viewerContext: ViewerContext
): Promise<Comment> {
  if (!viewerContext.userId) {
    throw new Error('Unauthorized: Must be logged in to vote');
  }
  
  const repos = getRepositories();
  const comment = await repos.updates.getComment(commentId);
  
  if (!comment) {
    throw new Error('Comment not found');
  }
  
  // Check if update is visible
  const update = await getUpdate(comment.updateId, viewerContext);
  if (!update) {
    throw new Error('Associated update not found or not visible');
  }
  
  return await repos.updates.voteComment(commentId, viewerContext.userId, direction);
}

/**
 * Remove vote from a comment
 */
export async function removeCommentVote(
  commentId: string,
  viewerContext: ViewerContext
): Promise<Comment> {
  if (!viewerContext.userId) {
    throw new Error('Unauthorized: Must be logged in');
  }
  
  const repos = getRepositories();
  return await repos.updates.removeVote(commentId, viewerContext.userId);
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Compute permissions for an update based on viewer context
 */
function computeUpdatePermissions(
  update: Update,
  viewerContext: ViewerContext
): UpdatePermissions {
  const canEdit = canViewerEditUpdate(update, viewerContext.userId, {
    isMinistryManager: update.relations.ministryId
      ? viewerContext.ministryMemberships?.includes(update.relations.ministryId) ?? false
      : false,
    isEventManager: update.relations.eventId
      ? viewerContext.eventAttendances?.includes(update.relations.eventId) ?? false
      : false,
  });
  
  const canDelete = canViewerDeleteUpdate(update, viewerContext.userId, {
    isMinistryManager: update.relations.ministryId
      ? viewerContext.ministryMemberships?.includes(update.relations.ministryId) ?? false
      : false,
    isEventManager: update.relations.eventId
      ? viewerContext.eventAttendances?.includes(update.relations.eventId) ?? false
      : false,
    isAdmin: viewerContext.roles?.includes('admin') ?? false,
  });
  
  return {
    canEdit,
    canDelete,
    canReact: !!viewerContext.userId,
    canComment: !!viewerContext.userId,
  };
}

/**
 * Get viewer context from session/user
 * This would typically integrate with your auth system
 */
export async function getViewerContext(userId: string | null): Promise<ViewerContext> {
  if (!userId) {
    return {
      userId: null,
      ministryMemberships: [],
      eventAttendances: [],
      following: [],
      roles: [],
    };
  }
  
  // TODO: Fetch actual memberships, attendances, following, roles from database
  // For now, return basic context
  return {
    userId,
    ministryMemberships: [],
    eventAttendances: [],
    following: [],
    roles: [],
  };
}
