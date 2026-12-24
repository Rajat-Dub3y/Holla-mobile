import { apiRequest } from '@/services/api-client';
import { ProfileInsight } from '@/types/learning';

export function getProfileInsights() {
  return apiRequest<{ insights: ProfileInsight[] }>('/api/profile/insights', {
    authenticated: true,
  });
}

