import { writeJSON, readJSON } from './jsonstore';

interface EmailLog {
  id: string;
  to: string;
  subject: string;
  body: string;
  type: string;
  sentAt: string;
  orderId?: string;
}

async function logEmail(email: EmailLog) {
  try {
    const logs = await readJSON('email_logs.json') as EmailLog[];
    logs.push(email);
    await writeJSON('email_logs.json', logs);
    console.log(`[EMAIL MOCK] Sent ${email.type} to ${email.to}: ${email.subject}`);
  } catch (error) {
    console.error('Failed to log email', error);
  }
}

export async function sendOrderConfirmation(orderId: string, email: string, totalCents: number) {
  await logEmail({
    id: `email-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    to: email,
    subject: `Order Confirmation #${orderId.substring(0, 8)}`,
    body: `Thank you for your order! Your order #${orderId} has been confirmed. Total: $${(totalCents / 100).toFixed(2)}. Track your order at /track/${orderId}`,
    type: 'order_confirmation',
    sentAt: new Date().toISOString(),
    orderId
  });
}

export async function sendShippingUpdate(orderId: string, email: string, trackingNumber: string, carrier: string) {
  await logEmail({
    id: `email-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    to: email,
    subject: `Your Order Has Shipped! #${orderId.substring(0, 8)}`,
    body: `Great news! Your order #${orderId} has been shipped via ${carrier}. Tracking number: ${trackingNumber}. Track at /track/${orderId}`,
    type: 'shipping_update',
    sentAt: new Date().toISOString(),
    orderId
  });
}

export async function sendReviewRequest(orderId: string, email: string, productIds: string[]) {
  await logEmail({
    id: `email-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    to: email,
    subject: 'How was your CozyFlame experience?',
    body: `We hope you're loving your recent order! Please take a moment to leave a review. Your feedback helps us improve. Order #${orderId}`,
    type: 'review_request',
    sentAt: new Date().toISOString(),
    orderId
  });
}

export async function sendAbandonedCartReminder(email: string, cartItems: any[], cartTotal: number) {
  await logEmail({
    id: `email-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    to: email,
    subject: 'You Left Something Behind! 🔥',
    body: `Don't miss out! You have ${cartItems.length} item(s) waiting in your cart (Total: $${(cartTotal / 100).toFixed(2)}). Complete your order now and use code COMEBACK10 for 10% off!`,
    type: 'abandoned_cart',
    sentAt: new Date().toISOString()
  });
}
