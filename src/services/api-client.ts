import { auth } from '@/config/firebase';
import { env } from '@/config/env';

type RequestOptions = Omit<RequestInit, 'headers'> & {
  authenticated?: boolean;
  headers?: HeadersInit;
};

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { authenticated, ...requestOptions } = options;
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

  const response = await fetch(`${env.apiUrl}${path}`, {
    ...requestOptions,
    headers,
  });

  const contentType = response.headers.get('content-type');
  const payload =
    contentType?.includes('application/json') ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === 'object' && payload !== null
        ? ('message' in payload && payload.message
            ? String(payload.message)
            : 'error' in payload
              ? String(payload.error)
              : `Request failed with status ${response.status}`)
        : `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return payload as T;
}

