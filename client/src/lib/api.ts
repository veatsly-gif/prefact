/**
 * Thin fetch wrapper. Session cookies are used by the API, so we always
 * send credentials. Request/response shape is typed per-call.
 */

const DEFAULT_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || window.location.origin;

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

interface ApiRequestInit extends Omit<RequestInit, 'body'> {
  body?: unknown;
}

export async function api<T>(
  path: string,
  init: ApiRequestInit = {},
): Promise<T> {
  const { body, headers, ...rest } = init;

  const response = await fetch(`${DEFAULT_BASE_URL}${path}`, {
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    ...rest,
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get('content-type') ?? '';
  const payload = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      (typeof payload === 'object' && payload && 'message' in payload
        ? String((payload as { message: unknown }).message)
        : undefined) ?? response.statusText;
    throw new ApiError(response.status, message);
  }

  return payload as T;
}
