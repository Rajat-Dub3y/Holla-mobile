import { auth } from '@/config/firebase';
import { env } from '@/config/env';

type RequestOptions = Omit<RequestInit, 'headers'> & {
  authenticated?: boolean;
  headers?: HeadersInit;
  timeoutMs?: number;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }

  get code() {
    if (typeof this.body === 'object' && this.body !== null && 'error' in this.body) {
      return String(this.body.error);
    }
    return null;
  }
}

async function parseResponse(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    const text = await response.text();
    return text || null;
  }

  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { authenticated, timeoutMs = 30_000, ...requestOptions } = options;
  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');

  if (requestOptions.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (authenticated) {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('Authentication required');
    }
    const idToken = await user.getIdToken();
    headers.set('Authorization', `Bearer ${idToken}`);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  let response: Response;
  try {
    response = await fetch(`${env.apiUrl}${path}`, {
      ...requestOptions,
      headers,
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timed out');
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }

  const payload = await parseResponse(response);

  if (!response.ok) {
    const message = typeof payload === 'object' && payload !== null
      ? ('message' in payload && payload.message
          ? String(payload.message)
          : 'error' in payload
            ? String(payload.error)
            : `Request failed with status ${response.status}`)
      : typeof payload === 'string' && payload
        ? payload
        : `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status, payload);
  }

  return payload as T;
}

