import { apiRequest } from '@/services/api-client';
import {
  CreateThreadResponse,
  ThreadDetailResponse,
  ThreadListResponse,
} from '@/types/api';

export function getThreads() {
  return apiRequest<ThreadListResponse>('/api/threads', { authenticated: true });
}

export function createThread(matchLabel: string, whoOpened: 'her' | 'him') {
  return apiRequest<CreateThreadResponse>('/api/threads', {
    authenticated: true,
    method: 'POST',
    body: JSON.stringify({ matchLabel, whoOpened }),
  });
}

export function getThread(threadId: string) {
  return apiRequest<ThreadDetailResponse>(`/api/threads/${threadId}`, {
    authenticated: true,
  });
}

export function sendDraft(threadId: string, content: string) {
  return apiRequest<{ hisMessage: unknown; encouragementNote: unknown }>(
    `/api/threads/${threadId}/send`,
    {
      authenticated: true,
      method: 'POST',
      body: JSON.stringify({ content }),
    },
  );
}

export function analyzeIncomingMessage(
  threadId: string,
  content: string,
) {
  return apiRequest<{ herMessage: unknown; coachAnnotation: unknown }>(
    `/api/threads/${threadId}/messages`,
    {
      authenticated: true,
      method: 'POST',
      body: JSON.stringify({ type: 'text', content }),
    },
  );
}

export function analyzeScreenshot(
  threadId: string,
  imageBase64: string,
  mimeType: string,
) {
  return apiRequest<{ herMessage: unknown; coachAnnotation: unknown }>(
    `/api/threads/${threadId}/messages`,
    {
      authenticated: true,
      method: 'POST',
      body: JSON.stringify({ type: 'screenshot', imageBase64, mimeType }),
    },
  );
}

