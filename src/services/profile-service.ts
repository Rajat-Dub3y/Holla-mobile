import { apiRequest } from '@/services/api-client';
import { MeResponse } from '@/types/api';

export function getMe() {
  return apiRequest<MeResponse>('/api/user/me', { authenticated: true });
}

