import type { CollectionConfig } from 'payload';

/**
 * Comments Collection
 * 
 * Supports threaded comments with infinite depth, @mentions, reactions,
 * upvotes/downvotes, reporting, and permalinks.
 * 
 * Comments can be attached to any content type (pages, posts, sermons, events)
 * or to specific blocks within those pages.
 */
const Comments: CollectionConfig = {
  slug: 'comments',
  labels: { singular: 'Comment', plural: 'Comments' },
  access: {
    read: () => true, // Public read
    create: ({ req }) => !!req.user, // Authenticated users can comment
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  timestamps: true,
  admin: {
    useAsTitle: 'content',
    defaultColumns: ['author', 'contentType', 'createdAt', 'status'],
    listSearchableFields: ['content'],
    group: 'Content',
  },
  fields: [
    // Content relation - what is being commented on
    {
      name: 'contentType',
      type: 'select',
      required: true,
      label: 'Content Type',
      options: [
        { label: 'Page', value: 'pages' },
        { label: 'Blog Post', value: 'blog' },
        { label: 'Sermon', value: 'sermons' },
        { label: 'Event', value: 'events' },
        { label: 'Block', value: 'block' },
      ],
      admin: {
        description: 'Type of content this comment belongs to.',
      },
    },
    {
      name: 'contentId',
      type: 'text',
      required: true,
      label: 'Content ID',
      admin: {
        description: 'ID of the page/post/sermon/event being commented on.',
      },
    },
    {
      name: 'blockId',
      type: 'text',
      label: 'Block ID',
      admin: {
        description: 'Optional: specific block within the page being commented on.',
        condition: (data) => data?.contentType === 'block',
      },
    },
    
    // Threading support
    {
      name: 'parentId',
      type: 'relationship',
      relationTo: 'comments',
      label: 'Parent Comment',
      admin: {
        description: 'For threaded replies - leave empty for top-level comments.',
      },
    },
    {
      name: 'threadDepth',
      type: 'number',
      label: 'Thread Depth',
      defaultValue: 0,
      admin: {
        description: 'Depth in the comment thread (0 = top level).',
        readOnly: true,
      },
    },
    
    // Author
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'members',
      required: true,
      label: 'Author',
      admin: {
        description: 'User who posted this comment.',
      },
    },
    
    // Comment content with Lexical rich text
    {
      name: 'content',
      type: 'richText',
      required: true,
      label: 'Comment',
      admin: {
        description: 'Comment content with rich text support.',
      },
    },
    
    // Mentions - users mentioned in this comment
    {
      name: 'mentions',
      type: 'array',
      label: 'Mentions',
      admin: {
        description: 'Users @mentioned in this comment.',
      },
      fields: [
        {
          name: 'user',
          type: 'relationship',
          relationTo: 'members',
          required: true,
        },
        {
          name: 'position',
          type: 'number',
          label: 'Position in Text',
          admin: {
            description: 'Character position where mention occurs.',
          },
        },
      ],
    },
    
    // Reactions (emoji reactions)
    {
      name: 'reactions',
      type: 'array',
      label: 'Reactions',
      admin: {
        description: 'Emoji reactions to this comment.',
      },
      fields: [
        {
          name: 'emoji',
          type: 'text',
          required: true,
          label: 'Emoji',
          admin: {
            description: 'Emoji character (e.g., 👍, ❤️, 😂).',
          },
        },
        {
          name: 'users',
          type: 'relationship',
          relationTo: 'members',
          hasMany: true,
          label: 'Users',
          admin: {
            description: 'Users who reacted with this emoji.',
          },
        },
        {
          name: 'count',
          type: 'number',
          defaultValue: 0,
          label: 'Count',
          admin: {
            readOnly: true,
          },
        },
      ],
    },
    
    // Voting
    {
      name: 'votes',
      type: 'group',
      label: 'Votes',
      fields: [
        {
          name: 'upvotes',
          type: 'relationship',
          relationTo: 'members',
          hasMany: true,
          label: 'Upvotes',
          admin: {
            description: 'Users who upvoted this comment.',
          },
        },
        {
          name: 'downvotes',
          type: 'relationship',
          relationTo: 'members',
          hasMany: true,
          label: 'Downvotes',
          admin: {
            description: 'Users who downvoted this comment.',
          },
        },
        {
          name: 'score',
          type: 'number',
          defaultValue: 0,
          label: 'Score',
          admin: {
            description: 'Net score (upvotes - downvotes).',
            readOnly: true,
          },
        },
      ],
    },
    
    // Reporting
    {
      name: 'reports',
      type: 'array',
      label: 'Reports',
      admin: {
        description: 'User reports for inappropriate content.',
      },
      fields: [
        {
          name: 'reporter',
          type: 'relationship',
          relationTo: 'members',
          required: true,
          label: 'Reporter',
        },
        {
          name: 'reason',
          type: 'select',
          required: true,
          options: [
            { label: 'Spam', value: 'spam' },
            { label: 'Harassment', value: 'harassment' },
            { label: 'Hate Speech', value: 'hate_speech' },
            { label: 'Misinformation', value: 'misinformation' },
            { label: 'Other', value: 'other' },
          ],
        },
        {
          name: 'details',
          type: 'textarea',
          label: 'Details',
        },
        {
          name: 'reportedAt',
          type: 'date',
          defaultValue: () => new Date().toISOString(),
          admin: {
            date: {
              pickerAppearance: 'dayAndTime',
            },
          },
        },
      ],
    },
    
    // Moderation
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'published',
      options: [
        { label: 'Published', value: 'published' },
        { label: 'Pending Review', value: 'pending' },
        { label: 'Hidden', value: 'hidden' },
        { label: 'Deleted', value: 'deleted' },
      ],
      admin: {
        description: 'Comment moderation status.',
      },
    },
    {
      name: 'moderationNote',
      type: 'textarea',
      label: 'Moderation Note',
      admin: {
        description: 'Internal note for moderators.',
        condition: (data) => data?.status !== 'published',
      },
    },
    
    // Metadata
    {
      name: 'isEdited',
      type: 'checkbox',
      label: 'Is Edited',
      defaultValue: false,
      admin: {
        description: 'Whether this comment has been edited.',
        readOnly: true,
      },
    },
    {
      name: 'editedAt',
      type: 'date',
      label: 'Edited At',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        condition: (data) => data?.isEdited === true,
      },
    },
    
    // Permalink support
    {
      name: 'permalink',
      type: 'text',
      label: 'Permalink',
      admin: {
        description: 'Auto-generated permalink for sharing this comment.',
        readOnly: true,
      },
    },
  ],
  hooks: {
    // Auto-generate permalink on create
    beforeChange: [
      async ({ data, req, operation }) => {
        if (operation === 'create') {
          // Generate permalink
          const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
          data.permalink = `${baseUrl}/comments/${data.id || 'pending'}`;
          
          // Calculate thread depth
          if (data.parentId) {
            try {
              const parent = await req.payload.findByID({
                collection: 'comments',
                id: typeof data.parentId === 'string' ? data.parentId : data.parentId.id,
              });
              data.threadDepth = (parent.threadDepth || 0) + 1;
            } catch (e) {
              data.threadDepth = 0;
            }
          }
        }
        
        // Update vote score
        if (data.votes) {
          const upvoteCount = Array.isArray(data.votes.upvotes) ? data.votes.upvotes.length : 0;
          const downvoteCount = Array.isArray(data.votes.downvotes) ? data.votes.downvotes.length : 0;
          data.votes.score = upvoteCount - downvoteCount;
        }
        
        // Update reaction counts
        if (data.reactions && Array.isArray(data.reactions)) {
          data.reactions = data.reactions.map((reaction: any) => ({
            ...reaction,
            count: Array.isArray(reaction.users) ? reaction.users.length : 0,
          }));
        }
        
        return data;
      },
    ],
    
    // Send notifications on mentions
    afterChange: [
      async ({ doc, req, operation }) => {
        if (operation === 'create' && doc.mentions && Array.isArray(doc.mentions)) {
          // Send email notifications to mentioned users
          for (const mention of doc.mentions) {
            try {
              const userId = typeof mention.user === 'string' ? mention.user : mention.user.id;
              const user = await req.payload.findByID({
                collection: 'members',
                id: userId,
              });
              
              if (user?.notifications?.emailOnMention && user.email) {
                // Send email notification
                await req.payload.sendEmail({
                  to: user.email,
                  subject: `You were mentioned in a comment`,
                  html: `
                    <p>Hi ${user.name || user.email},</p>
                    <p>You were mentioned in a comment.</p>
                    <p><a href="${doc.permalink}">View comment</a></p>
                  `,
                });
              }
            } catch (e) {
              console.error('Error sending mention notification:', e);
            }
          }
        }

        // Notify parent comment author of replies
        if (operation === 'create' && doc.parentId) {
          try {
            const parentId = typeof doc.parentId === 'string' ? doc.parentId : doc.parentId.id;
            const parent = await req.payload.findByID({
              collection: 'comments',
              id: parentId,
            });
            
            const authorId = typeof parent.author === 'string' ? parent.author : parent.author.id;
            const author = await req.payload.findByID({
              collection: 'members',
              id: authorId,
            });
            
            if (author?.notifications?.emailOnReply && author.email) {
              await req.payload.sendEmail({
                to: author.email,
                subject: `New reply to your comment`,
                html: `
                  <p>Hi ${author.name || author.email},</p>
                  <p>Someone replied to your comment.</p>
                  <p><a href="${doc.permalink}">View reply</a></p>
                `,
              });
            }
          } catch (e) {
            console.error('Error sending reply notification:', e);
          }
        }
      },
    ],
  },
};

export default Comments;
