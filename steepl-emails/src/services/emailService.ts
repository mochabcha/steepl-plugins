import { Order } from "@/domain/order";

/**
 * Email service for transactional emails
 * Uses the existing Payload email configuration (Postmark)
 */

/**
 * Format price in cents to USD
 */
function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

/**
 * Send order confirmation email
 */
export async function sendOrderConfirmationEmail(order: Order) {
  const subject = `Order Confirmation - ${order.orderNumber}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #4A5568; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f7fafc; }
          .order-details { background: white; padding: 15px; margin: 15px 0; border-radius: 5px; }
          .line-item { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
          .total { font-weight: bold; font-size: 18px; margin-top: 15px; }
          .footer { text-align: center; padding: 20px; color: #718096; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Thank You for Your Order!</h1>
          </div>
          
          <div class="content">
            <p>Hi ${order.memberName},</p>
            <p>Your order has been confirmed. Here are the details:</p>
            
            <div class="order-details">
              <h2>Order #${order.orderNumber}</h2>
              <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
              <p><strong>Delivery Type:</strong> ${order.deliveryType}</p>
              
              <h3>Items:</h3>
              ${order.lineItems.map(item => `
                <div class="line-item">
                  <div>
                    <strong>${item.productTitle}</strong><br>
                    <small>${item.variantName} × ${item.quantity}</small>
                  </div>
                  <div>${formatPrice(item.subtotal)}</div>
                </div>
              `).join('')}
              
              <div class="line-item">
                <div>Subtotal</div>
                <div>${formatPrice(order.subtotal)}</div>
              </div>
              
              ${order.shipping ? `
                <div class="line-item">
                  <div>Shipping</div>
                  <div>${formatPrice(order.shipping)}</div>
                </div>
              ` : ''}
              
              ${order.tax ? `
                <div class="line-item">
                  <div>Tax</div>
                  <div>${formatPrice(order.tax)}</div>
                </div>
              ` : ''}
              
              <div class="line-item total">
                <div>Total</div>
                <div>${formatPrice(order.total)}</div>
              </div>
            </div>
            
            ${order.deliveryType === 'pickup' ? `
              <p><strong>Next Steps:</strong> You will receive an email when your order is ready for pickup.</p>
            ` : ''}
            
            ${order.deliveryType === 'digital' ? `
              <p><strong>Next Steps:</strong> Your download link will be sent to you shortly.</p>
            ` : ''}
            
            ${order.deliveryType === 'shipping' && order.shippingAddress ? `
              <div class="order-details">
                <h3>Shipping Address:</h3>
                <p>
                  ${order.shippingAddress.name}<br>
                  ${order.shippingAddress.line1}<br>
                  ${order.shippingAddress.line2 ? `${order.shippingAddress.line2}<br>` : ''}
                  ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.postalCode}<br>
                  ${order.shippingAddress.country}
                </p>
              </div>
            ` : ''}
            
            ${order.linkedEventId ? `
              <p><strong>Event Registration:</strong> This order includes event registration. You will receive a separate email with your event ticket and QR code.</p>
            ` : ''}
          </div>
          
          <div class="footer">
            <p>Questions? Contact us at ${process.env.POSTMARK_FROM_EMAIL || 'support@church.com'}</p>
          </div>
        </div>
      </body>
    </html>
  `;

  // Send via Payload's email adapter
  await sendEmail({
    to: order.memberEmail,
    subject,
    html,
  });
}

/**
 * Send fulfillment notification email
 */
export async function sendFulfillmentEmail(order: Order) {
  const subject = `Your Order is Ready - ${order.orderNumber}`;
  
  let html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #48BB78; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f7fafc; }
          .order-details { background: white; padding: 15px; margin: 15px 0; border-radius: 5px; }
          .footer { text-align: center; padding: 20px; color: #718096; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Your Order is Ready!</h1>
          </div>
          
          <div class="content">
            <p>Hi ${order.memberName},</p>
            <p>Great news! Your order #${order.orderNumber} has been fulfilled.</p>
  `;

  if (order.deliveryType === 'pickup') {
    html += `
      <div class="order-details">
        <h3>Pickup Instructions:</h3>
        <p>Your order is ready for pickup. Please come to the church office during regular hours.</p>
        ${order.fulfillmentNotes ? `<p><strong>Note:</strong> ${order.fulfillmentNotes}</p>` : ''}
      </div>
    `;
  } else if (order.deliveryType === 'shipping') {
    html += `
      <div class="order-details">
        <h3>Shipping Information:</h3>
        <p>Your order has been shipped!</p>
        ${order.trackingNumber ? `<p><strong>Tracking Number:</strong> ${order.trackingNumber}</p>` : ''}
        ${order.fulfillmentNotes ? `<p><strong>Note:</strong> ${order.fulfillmentNotes}</p>` : ''}
      </div>
    `;
  } else if (order.deliveryType === 'digital') {
    html += `
      <div class="order-details">
        <h3>Download Your Files:</h3>
        <p>Your digital products are ready for download.</p>
        <p><a href="${process.env.NEXT_PUBLIC_SITE_URL}/downloads/${order.id}?token=${order.downloadToken}" style="display: inline-block; background: #4299E1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 10px 0;">Download Now</a></p>
        <p><small>This link will expire on ${order.downloadExpiresAt ? new Date(order.downloadExpiresAt).toLocaleDateString() : 'N/A'}</small></p>
      </div>
    `;
  }

  html += `
          </div>
          
          <div class="footer">
            <p>Questions? Contact us at ${process.env.POSTMARK_FROM_EMAIL || 'support@church.com'}</p>
          </div>
        </div>
      </body>
    </html>
  `;

  await sendEmail({
    to: order.memberEmail,
    subject,
    html,
  });
}

/**
 * Send event registration email with QR code
 */
export async function sendEventRegistrationEmail(order: Order, eventTitle: string) {
  const subject = `Event Registration Confirmed - ${eventTitle}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #805AD5; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f7fafc; }
          .ticket { background: white; padding: 20px; margin: 15px 0; border-radius: 5px; border: 2px dashed #805AD5; text-align: center; }
          .qr-code { margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #718096; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>You're Registered!</h1>
          </div>
          
          <div class="content">
            <p>Hi ${order.memberName},</p>
            <p>Your registration for <strong>${eventTitle}</strong> is confirmed!</p>
            
            <div class="ticket">
              <h2>Your Event Ticket</h2>
              <p><strong>Order #:</strong> ${order.orderNumber}</p>
              ${order.qrCode ? `
                <div class="qr-code">
                  <p>Show this QR code at check-in:</p>
                  <p><strong>${order.qrCode}</strong></p>
                  <p><small>(QR code would be rendered as an image in production)</small></p>
                </div>
              ` : ''}
            </div>
            
            <p>We look forward to seeing you at the event!</p>
          </div>
          
          <div class="footer">
            <p>Questions? Contact us at ${process.env.POSTMARK_FROM_EMAIL || 'support@church.com'}</p>
          </div>
        </div>
      </body>
    </html>
  `;

  await sendEmail({
    to: order.memberEmail,
    subject,
    html,
  });
}

/**
 * Internal email sending function
 * Uses Payload's configured email adapter
 */
async function sendEmail(params: { to: string; subject: string; html: string }) {
  try {
    // In production, this would use Payload's email adapter
    // For now, we'll use a dynamic import to avoid build errors
    const { getPayload } = await import('payload');
    const configModule = await import('@/payload.config');
    const payload = await getPayload({ config: configModule.default });
    
    if (payload.email) {
      await payload.sendEmail({
        to: params.to,
        subject: params.subject,
        html: params.html,
      });
    } else {
      console.log('Email not configured. Would send:', params);
    }
  } catch (error) {
    console.error('Failed to send email:', error);
    // Don't throw - email failures shouldn't break the order flow
  }
}
