import { env } from '@/config/env';

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function apiCall<T>(
  method: string,
  path: string,
  body?: unknown,
): Promise<T> {
  const url = `${env.apiBase}${path}`;
  const options: RequestInit = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };

  if (body !== undefined) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new ApiError(`API error ${response.status}`, response.status);
  }

  return response.json() as Promise<T>;
}

export const apiClient = {
  get<T>(path: string): Promise<T> {
    return apiCall<T>('GET', path);
  },

  post<T>(path: string, body: unknown): Promise<T> {
    return apiCall<T>('POST', path, body);
  },
};
