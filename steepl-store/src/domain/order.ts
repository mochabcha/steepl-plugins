export type OrderStatus = 'unfulfilled' | 'fulfilling' | 'fulfilled' | 'cancelled';
export type DeliveryType = 'pickup' | 'shipping' | 'digital';

export interface OrderLineItem {
  variantId: string;
  productId: string;
  productTitle: string;
  variantName: string;
  quantity: number;
  price: number; // price at time of purchase (in cents)
  subtotal: number; // quantity * price
}

export interface ShippingAddress {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface Order {
  id: string;
  orderNumber: string; // human-readable order number
  memberId: string;
  memberEmail: string;
  memberName: string;
  
  lineItems: OrderLineItem[];
  
  subtotal: number; // in cents
  tax?: number; // in cents
  shipping?: number; // in cents
  total: number; // in cents
  
  deliveryType: DeliveryType;
  shippingAddress?: ShippingAddress;
  
  status: OrderStatus;
  
  // Payment
  stripeCheckoutSessionId?: string;
  stripePaymentIntentId?: string;
  paidAt?: string;
  
  // Fulfillment
  fulfilledAt?: string;
  fulfillmentNotes?: string;
  trackingNumber?: string;
  
  // Digital downloads
  downloadToken?: string; // secure token for download access
  downloadExpiresAt?: string;
  
  // Event registration
  linkedEventId?: string;
  registrationConfirmed?: boolean;
  qrCode?: string; // for event check-in
  
  notes?: string;
  
  createdAt: string;
  updatedAt: string;
}
