import { CartItem } from "@/domain/product";
import { DeliveryType } from "@/domain/order";

/**
 * Stripe service for handling payments
 * Note: Requires 'stripe' package to be installed
 * Run: npm install stripe
 */

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET;

// Lazy load Stripe to avoid errors if not installed yet
let stripeInstance: any = null;

function getStripe() {
  if (!STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is not configured');
  }
  
  if (!stripeInstance) {
    try {
      const Stripe = require('stripe');
      stripeInstance = new Stripe(STRIPE_SECRET_KEY, {
        apiVersion: '2023-10-16' as any,
      });
    } catch (error) {
      throw new Error('Stripe package not installed. Run: npm install stripe');
    }
  }
  
  return stripeInstance;
}

/**
 * Create a Stripe Checkout Session
 */
export async function createCheckoutSession(params: {
  cartItems: CartItem[];
  memberEmail: string;
  memberId: string;
  deliveryType: DeliveryType;
  successUrl: string;
  cancelUrl: string;
  linkedEventId?: string;
}) {
  const stripe = getStripe();

  // Convert cart items to Stripe line items
  const lineItems = params.cartItems.map(item => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.productTitle,
        description: item.variantName,
        images: item.image ? [item.image] : [],
      },
      unit_amount: item.price, // price in cents
    },
    quantity: item.quantity,
  }));

  // Add shipping if needed
  const shippingOptions = params.deliveryType === 'shipping' ? [
    {
      shipping_rate_data: {
        type: 'fixed_amount' as const,
        fixed_amount: {
          amount: 500, // $5 flat rate
          currency: 'usd',
        },
        display_name: 'Standard Shipping',
        delivery_estimate: {
          minimum: {
            unit: 'business_day' as const,
            value: 5,
          },
          maximum: {
            unit: 'business_day' as const,
            value: 7,
          },
        },
      },
    },
  ] : undefined;

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: lineItems,
    mode: 'payment',
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    customer_email: params.memberEmail,
    client_reference_id: params.memberId,
    metadata: {
      memberId: params.memberId,
      deliveryType: params.deliveryType,
      linkedEventId: params.linkedEventId || '',
    },
    ...(shippingOptions ? { shipping_options: shippingOptions } : {}),
    ...(params.deliveryType === 'shipping' ? { 
      shipping_address_collection: { allowed_countries: ['US', 'CA'] } 
    } : {}),
  });

  return session;
}

/**
 * Verify Stripe webhook signature
 */
export function verifyWebhookSignature(
  payload: string | Buffer,
  signature: string
): any {
  const stripe = getStripe();
  
  if (!STRIPE_WEBHOOK_SECRET) {
    throw new Error('STRIPE_WEBHOOK_SECRET is not configured');
  }

  try {
    const event = stripe.webhooks.constructEvent(
      payload,
      signature,
      STRIPE_WEBHOOK_SECRET
    );
    return event;
  } catch (err: any) {
    throw new Error(`Webhook signature verification failed: ${err.message}`);
  }
}

/**
 * Retrieve a checkout session
 */
export async function getCheckoutSession(sessionId: string) {
  const stripe = getStripe();
  return stripe.checkout.sessions.retrieve(sessionId);
}

/**
 * Create a refund
 */
export async function createRefund(paymentIntentId: string, amount?: number) {
  const stripe = getStripe();
  
  return stripe.refunds.create({
    payment_intent: paymentIntentId,
    ...(amount ? { amount } : {}),
  });
}

/**
 * Handle free products (no Stripe needed)
 */
export function isFreeOrder(cartItems: CartItem[]): boolean {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return total === 0;
}
