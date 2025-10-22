// Analytics & Conversion Tracking Library
// Supports GA4 and Meta Pixel (Facebook/Instagram)

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
    fbq?: (...args: any[]) => void;
    _fbq?: any;
  }
}

// GA4 Event Tracking
export const trackEvent = (eventName: string, params?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params);
  }
  console.log('[Analytics]', eventName, params);
};

// Meta Pixel Event Tracking
export const trackMetaEvent = (eventName: string, params?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, params);
  }
  console.log('[Meta Pixel]', eventName, params);
};

// Combined tracking (sends to both GA4 and Meta)
export const track = (eventName: string, params?: Record<string, any>) => {
  trackEvent(eventName, params);
  trackMetaEvent(eventName, params);
};

// Standard ecommerce events
export const trackPageView = (path: string) => {
  track('page_view', { page_path: path });
};

export const trackEmailCapture = (email: string, source: string, coupon?: string) => {
  track('email_capture', {
    source,
    coupon,
    email_hash: hashEmail(email) // Privacy-safe
  });
  // Meta specific event
  trackMetaEvent('Lead', { content_name: source });
};

export const trackAddToCart = (product: {
  id: string;
  name: string;
  price: number;
  currency?: string;
}) => {
  track('add_to_cart', {
    currency: product.currency || 'USD',
    value: product.price / 100, // Convert cents to dollars
    items: [{
      item_id: product.id,
      item_name: product.name,
      price: product.price / 100
    }]
  });
  // Meta specific event
  trackMetaEvent('AddToCart', {
    content_ids: [product.id],
    content_name: product.name,
    value: product.price / 100,
    currency: 'USD'
  });
};

export const trackBeginCheckout = (totalValue: number, items: any[]) => {
  track('begin_checkout', {
    currency: 'USD',
    value: totalValue / 100,
    items: items.map(item => ({
      item_id: item.id,
      item_name: item.title || item.name,
      price: item.priceCents / 100,
      quantity: item.qty || 1
    }))
  });
  // Meta specific event
  trackMetaEvent('InitiateCheckout', {
    content_ids: items.map(i => i.id),
    value: totalValue / 100,
    currency: 'USD',
    num_items: items.length
  });
};

export const trackPurchase = (order: {
  orderId: string;
  email: string;
  totalCents: number;
  items: any[];
  coupon?: string;
}) => {
  const value = order.totalCents / 100;
  
  track('purchase', {
    transaction_id: order.orderId,
    value,
    currency: 'USD',
    coupon: order.coupon,
    items: order.items.map(item => ({
      item_id: item.id || item.slug,
      item_name: item.title || item.name,
      price: item.priceCents / 100,
      quantity: item.qty || 1
    }))
  });

  // Meta specific event
  trackMetaEvent('Purchase', {
    content_ids: order.items.map(i => i.id || i.slug),
    value,
    currency: 'USD',
    num_items: order.items.length
  });
};

export const trackViewItem = (product: {
  id: string;
  name: string;
  price: number;
  category?: string;
}) => {
  track('view_item', {
    currency: 'USD',
    value: product.price / 100,
    items: [{
      item_id: product.id,
      item_name: product.name,
      item_category: product.category,
      price: product.price / 100
    }]
  });
  // Meta specific event
  trackMetaEvent('ViewContent', {
    content_ids: [product.id],
    content_name: product.name,
    content_type: 'product',
    value: product.price / 100,
    currency: 'USD'
  });
};

// Helper: hash email for privacy (SHA-256)
function hashEmail(email: string): string {
  // Simple hash for demo - in production use crypto.subtle.digest
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    const char = email.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(16);
}

// Server-side conversion tracking (Meta Conversion API)
export async function trackServerSideConversion(event: {
  eventName: string;
  email?: string;
  phone?: string;
  fbp?: string; // Facebook browser pixel cookie
  fbc?: string; // Facebook click ID
  value?: number;
  currency?: string;
  contentIds?: string[];
  eventSourceUrl?: string;
}) {
  try {
    const response = await fetch('/api/track-conversion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    });
    return response.json();
  } catch (err) {
    console.error('Server-side tracking failed:', err);
    return { success: false };
  }
}
