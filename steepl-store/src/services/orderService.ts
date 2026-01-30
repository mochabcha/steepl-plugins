import { getRepositories } from "@/repositories/factory";
import { Order, OrderLineItem, OrderStatus, DeliveryType } from "@/domain/order";
import { CartItem } from "@/domain/product";
import { Member } from "@/domain/member";
import { decreaseInventory } from "./productService";
import crypto from "crypto";

/**
 * Generate a unique order number
 */
function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ORD-${timestamp}-${random}`;
}

/**
 * Generate a secure download token
 */
function generateDownloadToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Create an order from cart items
 */
export async function createOrder(params: {
  member: Member;
  cartItems: CartItem[];
  deliveryType: DeliveryType;
  shippingAddress?: any;
  stripeCheckoutSessionId?: string;
  linkedEventId?: string;
}): Promise<Order> {
  const { orders } = getRepositories();
  const now = new Date().toISOString();

  // Convert cart items to order line items
  const lineItems: OrderLineItem[] = params.cartItems.map(item => ({
    variantId: item.variantId,
    productId: item.productId,
    productTitle: item.productTitle,
    variantName: item.variantName,
    quantity: item.quantity,
    price: item.price,
    subtotal: item.price * item.quantity,
  }));

  // Calculate totals
  const subtotal = lineItems.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = params.deliveryType === 'shipping' ? 500 : 0; // $5 flat rate
  const tax = 0; // TODO: Calculate tax based on location
  const total = subtotal + shipping + tax;

  // Check if this is a digital download
  const hasDigitalProducts = params.cartItems.some(item => 
    // We'd need to check product.digitalDownload flag here
    false // placeholder
  );

  const order: Order = {
    id: crypto.randomUUID(),
    orderNumber: generateOrderNumber(),
    memberId: params.member.id,
    memberEmail: params.member.email,
    memberName: params.member.name,
    lineItems,
    subtotal,
    tax,
    shipping,
    total,
    deliveryType: params.deliveryType,
    shippingAddress: params.shippingAddress,
    status: 'unfulfilled',
    stripeCheckoutSessionId: params.stripeCheckoutSessionId,
    linkedEventId: params.linkedEventId,
    downloadToken: hasDigitalProducts ? generateDownloadToken() : undefined,
    downloadExpiresAt: hasDigitalProducts 
      ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days
      : undefined,
    createdAt: now,
    updatedAt: now,
  };

  // Decrease inventory for each item
  for (const item of lineItems) {
    await decreaseInventory(item.productId, item.variantId, item.quantity);
  }

  // Create the order
  await orders.create(order);

  return order;
}

/**
 * Get order by ID
 */
export async function getOrderById(orderId: string) {
  const { orders } = getRepositories();
  return orders.getById(orderId);
}

/**
 * Get order by order number
 */
export async function getOrderByNumber(orderNumber: string) {
  const { orders } = getRepositories();
  return orders.getByOrderNumber(orderNumber);
}

/**
 * Get orders for a member
 */
export async function getMemberOrders(memberId: string) {
  const { orders } = getRepositories();
  return orders.getByMemberId(memberId);
}

/**
 * Get orders by status
 */
export async function getOrdersByStatus(status: OrderStatus) {
  const { orders } = getRepositories();
  return orders.getByStatus(status);
}

/**
 * Update order status
 */
export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  const { orders } = getRepositories();
  
  const order = await orders.updateStatus(orderId, status);
  
  if (order && status === 'fulfilled') {
    // Send fulfillment email
    await sendFulfillmentEmail(order);
  }
  
  return order;
}

/**
 * Mark order as paid (called from Stripe webhook)
 */
export async function markOrderAsPaid(
  stripeCheckoutSessionId: string,
  stripePaymentIntentId: string
) {
  const { orders } = getRepositories();
  
  const allOrders = await orders.list();
  const order = allOrders.find(o => o.stripeCheckoutSessionId === stripeCheckoutSessionId);
  
  if (!order) {
    throw new Error('Order not found for checkout session');
  }

  await orders.update(order.id, {
    stripePaymentIntentId,
    paidAt: new Date().toISOString(),
  });

  // Send order confirmation email
  await sendOrderConfirmationEmail(order);

  return order;
}

/**
 * Get orders for an event (for registration tracking)
 */
export async function getEventOrders(eventId: string) {
  const { orders } = getRepositories();
  return orders.getByEventId(eventId);
}

/**
 * Verify download access
 */
export async function verifyDownloadAccess(orderId: string, token: string, memberId: string) {
  const { orders } = getRepositories();
  
  const order = await orders.getById(orderId);
  
  if (!order) return false;
  if (order.memberId !== memberId) return false;
  if (order.downloadToken !== token) return false;
  if (order.downloadExpiresAt && new Date(order.downloadExpiresAt) < new Date()) {
    return false;
  }
  
  return true;
}

/**
 * Send order confirmation email
 */
async function sendOrderConfirmationEmail(order: Order) {
  // TODO: Implement email sending via emailService
  console.log('Sending order confirmation email for order:', order.orderNumber);
}

/**
 * Send fulfillment email
 */
async function sendFulfillmentEmail(order: Order) {
  // TODO: Implement email sending via emailService
  console.log('Sending fulfillment email for order:', order.orderNumber);
}

/**
 * Generate QR code for event check-in
 */
export async function generateEventQRCode(orderId: string) {
  const { orders } = getRepositories();
  
  const order = await orders.getById(orderId);
  if (!order || !order.linkedEventId) {
    throw new Error('Order not found or not linked to event');
  }

  // Generate QR code data (would use a QR library in production)
  const qrData = `EVENT:${order.linkedEventId}:ORDER:${order.orderNumber}`;
  
  await orders.update(orderId, { qrCode: qrData });
  
  return qrData;
}
