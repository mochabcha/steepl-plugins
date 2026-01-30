import type { CollectionConfig } from 'payload';

/**
 * Chats Collection
 * 
 * Stores 1-to-1 direct messages between users.
 * Supports real-time messaging with read receipts and typing indicators.
 * 
 * For real-time updates, use Payload's GraphQL subscriptions or
 * implement WebSocket polling on the frontend.
 */
const Chats: CollectionConfig = {
  slug: 'chats',
  labels: { singular: 'Chat Message', plural: 'Chat Messages' },
  access: {
    // Users can only read their own messages
    read: ({ req }) => {
      if (!req.user) return false;
      return {
        or: [
          { sender: { equals: req.user.id } },
          { recipient: { equals: req.user.id } },
        ],
      } as any;
    },
    // Authenticated users can send messages
    create: ({ req }) => !!req.user,
    // Users can only update their own messages
    update: ({ req }) => {
      if (!req.user) return false;
      return { sender: { equals: req.user.id } };
    },
    // Users can only delete their own messages
    delete: ({ req }) => {
      if (!req.user) return false;
      return { sender: { equals: req.user.id } };
    },
  },
  timestamps: true,
  admin: {
    useAsTitle: 'message',
    defaultColumns: ['sender', 'recipient', 'createdAt', 'isRead'],
    listSearchableFields: ['message'],
    group: 'Content',
  },
  fields: [
    // Sender
    {
      name: 'sender',
      type: 'relationship',
      relationTo: 'members',
      required: true,
      label: 'Sender',
      admin: {
        description: 'User sending the message.',
      },
    },
    
    // Recipient
    {
      name: 'recipient',
      type: 'relationship',
      relationTo: 'members',
      required: true,
      label: 'Recipient',
      admin: {
        description: 'User receiving the message.',
      },
    },
    
    // Message content
    {
      name: 'message',
      type: 'textarea',
      required: true,
      label: 'Message',
      maxLength: 5000,
      admin: {
        description: 'Message content (plain text).',
      },
    },
    
    // Message type (for future extensibility)
    {
      name: 'messageType',
      type: 'select',
      defaultValue: 'text',
      options: [
        { label: 'Text', value: 'text' },
        { label: 'Image', value: 'image' },
        { label: 'File', value: 'file' },
        { label: 'System', value: 'system' },
      ],
      admin: {
        description: 'Type of message.',
      },
    },
    
    // Attachment (for images/files)
    {
      name: 'attachment',
      type: 'upload',
      relationTo: 'media',
      label: 'Attachment',
      admin: {
        description: 'Optional file or image attachment.',
        condition: (data) => data?.messageType === 'image' || data?.messageType === 'file',
      },
    },
    
    // Read status
    {
      name: 'isRead',
      type: 'checkbox',
      label: 'Is Read',
      defaultValue: false,
      admin: {
        description: 'Whether the recipient has read this message.',
      },
    },
    {
      name: 'readAt',
      type: 'date',
      label: 'Read At',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        description: 'When the message was read.',
        condition: (data) => data?.isRead === true,
      },
    },
    
    // Conversation ID (for grouping messages)
    {
      name: 'conversationId',
      type: 'text',
      label: 'Conversation ID',
      admin: {
        description: 'Auto-generated ID for grouping messages between two users.',
        readOnly: true,
      },
    },
    
    // Delivery status
    {
      name: 'deliveryStatus',
      type: 'select',
      defaultValue: 'sent',
      options: [
        { label: 'Sending', value: 'sending' },
        { label: 'Sent', value: 'sent' },
        { label: 'Delivered', value: 'delivered' },
        { label: 'Failed', value: 'failed' },
      ],
      admin: {
        description: 'Message delivery status.',
      },
    },
    
    // Metadata
    {
      name: 'isEdited',
      type: 'checkbox',
      label: 'Is Edited',
      defaultValue: false,
      admin: {
        description: 'Whether this message has been edited.',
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
    {
      name: 'isDeleted',
      type: 'checkbox',
      label: 'Is Deleted',
      defaultValue: false,
      admin: {
        description: 'Soft delete - message hidden but preserved.',
      },
    },
    
    // Reply to message (threading)
    {
      name: 'replyTo',
      type: 'relationship',
      relationTo: 'chats',
      label: 'Reply To',
      admin: {
        description: 'Optional: message this is replying to.',
      },
    },
  ],
  hooks: {
    // Auto-generate conversation ID
    beforeChange: [
      async ({ data, req, operation }) => {
        if (operation === 'create') {
          // Generate conversation ID (sorted user IDs for consistency)
          const senderId = typeof data.sender === 'string' ? data.sender : data.sender?.id;
          const recipientId = typeof data.recipient === 'string' ? data.recipient : data.recipient?.id;
          
          if (senderId && recipientId) {
            const ids = [senderId, recipientId].sort();
            data.conversationId = `${ids[0]}_${ids[1]}`;
          }
          
          // Set delivery status
          data.deliveryStatus = 'sent';
        }
        
        return data;
      },
    ],
    
    // Send email notification to recipient
    afterChange: [
      async ({ doc, req, operation }) => {
        if (operation === 'create') {
          try {
            const recipientId = typeof doc.recipient === 'string' ? doc.recipient : doc.recipient.id;
            const recipient = await req.payload.findByID({
              collection: 'members',
              id: recipientId,
            });
            
            const senderId = typeof doc.sender === 'string' ? doc.sender : doc.sender.id;
            const sender = await req.payload.findByID({
              collection: 'members',
              id: senderId,
            });
            
            // Send email notification if user has it enabled
            if (recipient?.notifications?.emailOnMessage && recipient.email) {
              const senderName = sender?.name || sender?.email || 'Someone';
              
              await req.payload.sendEmail({
                to: recipient.email,
                subject: `New message from ${senderName}`,
                html: `
                  <p>Hi ${recipient.name || recipient.email},</p>
                  <p>You have a new message from ${senderName}:</p>
                  <blockquote>${doc.message.substring(0, 200)}${doc.message.length > 200 ? '...' : ''}</blockquote>
                  <p><a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/chat">View message</a></p>
                `,
              });
            }
          } catch (e) {
            console.error('Error sending chat notification:', e);
          }
        }
      },
    ],
  },
};

export default Chats;
