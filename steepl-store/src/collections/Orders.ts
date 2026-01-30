import type { CollectionConfig } from 'payload';

const Orders: CollectionConfig = {
  slug: 'orders',
  labels: { singular: 'Order', plural: 'Orders' },
  access: {
    read: ({ req }) => {
      if (!req.user) return false;
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      // Admins and editors can see all orders
      if (roles.some((role) => ['admin', 'editor'].includes(role))) {
        return true;
      }
      // Members can only see their own orders
      return {
        memberId: {
          equals: req.user.id,
        },
      };
    },
    create: ({ req }) => {
      // Orders are created via API, not directly in admin
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor'].includes(role));
    },
    update: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.some((role) => ['admin', 'editor'].includes(role));
    },
    delete: ({ req }) => {
      const roles: string[] = Array.isArray(req.user?.roles) ? req.user.roles : [];
      return roles.includes('admin');
    },
  },
  admin: {
    useAsTitle: 'orderNumber',
    defaultColumns: ['orderNumber', 'memberName', 'total', 'status', 'deliveryType', 'createdAt'],
  },
  fields: [
    {
      name: 'orderNumber',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Human-readable order number',
      },
    },
    {
      name: 'memberId',
      type: 'relationship',
      relationTo: 'members',
      required: true,
    },
    {
      name: 'memberEmail',
      type: 'email',
      required: true,
    },
    {
      name: 'memberName',
      type: 'text',
      required: true,
    },
    {
      name: 'lineItems',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'variantId',
          type: 'text',
          required: true,
        },
        {
          name: 'productId',
          type: 'text',
          required: true,
        },
        {
          name: 'productTitle',
          type: 'text',
          required: true,
        },
        {
          name: 'variantName',
          type: 'text',
          required: true,
        },
        {
          name: 'quantity',
          type: 'number',
          required: true,
          min: 1,
        },
        {
          name: 'price',
          type: 'number',
          required: true,
          admin: {
            description: 'Price at time of purchase (in cents)',
          },
        },
        {
          name: 'subtotal',
          type: 'number',
          required: true,
          admin: {
            description: 'quantity * price',
          },
        },
      ],
    },
    {
      name: 'subtotal',
      type: 'number',
      required: true,
      admin: {
        description: 'Order subtotal in cents',
      },
    },
    {
      name: 'tax',
      type: 'number',
      admin: {
        description: 'Tax amount in cents',
      },
    },
    {
      name: 'shipping',
      type: 'number',
      admin: {
        description: 'Shipping cost in cents',
      },
    },
    {
      name: 'total',
      type: 'number',
      required: true,
      admin: {
        description: 'Total amount in cents',
      },
    },
    {
      name: 'deliveryType',
      type: 'select',
      options: ['pickup', 'shipping', 'digital'],
      required: true,
    },
    {
      name: 'shippingAddress',
      type: 'group',
      fields: [
        { name: 'name', type: 'text' },
        { name: 'line1', type: 'text' },
        { name: 'line2', type: 'text' },
        { name: 'city', type: 'text' },
        { name: 'state', type: 'text' },
        { name: 'postalCode', type: 'text' },
        { name: 'country', type: 'text' },
        { name: 'phone', type: 'text' },
      ],
      admin: {
        condition: (data) => data.deliveryType === 'shipping',
      },
    },
    {
      name: 'status',
      type: 'select',
      options: ['unfulfilled', 'fulfilling', 'fulfilled', 'cancelled'],
      defaultValue: 'unfulfilled',
      required: true,
    },
    {
      name: 'stripeCheckoutSessionId',
      type: 'text',
      admin: {
        description: 'Stripe Checkout Session ID',
      },
    },
    {
      name: 'stripePaymentIntentId',
      type: 'text',
      admin: {
        description: 'Stripe Payment Intent ID',
      },
    },
    {
      name: 'paidAt',
      type: 'date',
    },
    {
      name: 'fulfilledAt',
      type: 'date',
    },
    {
      name: 'fulfillmentNotes',
      type: 'textarea',
    },
    {
      name: 'trackingNumber',
      type: 'text',
    },
    {
      name: 'downloadToken',
      type: 'text',
      admin: {
        description: 'Secure token for digital download access',
      },
    },
    {
      name: 'downloadExpiresAt',
      type: 'date',
    },
    {
      name: 'linkedEventId',
      type: 'relationship',
      relationTo: 'events',
      admin: {
        description: 'Linked event for registration',
      },
    },
    {
      name: 'registrationConfirmed',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'qrCode',
      type: 'text',
      admin: {
        description: 'QR code data for event check-in',
      },
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
};

export default Orders;
