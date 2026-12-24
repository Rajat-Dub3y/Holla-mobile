import { apiRequest } from '@/services/api-client';

export function createCheckoutSession() {
  return apiRequest<{ checkoutUrl: string }>(
    '/api/stripe/create-checkout-session',
    { authenticated: true, method: 'POST' },
  );
}

export function cancelSubscription() {
  return apiRequest<{ canceled: boolean; accessUntil: string }>(
    '/api/stripe/cancel',
    { authenticated: true, method: 'POST' },
  );
}

