import { useEffect, useSyncExternalStore } from 'react';

/**
 * Небольшой кэш запросов с подпиской: данные грузятся один раз,
 * а компоненты подписываются на готовность.
 */

export interface ApiError {
  status: number;
  message: string;
  errors?: string[];
}

type Entry =
  | { status: 'idle' }
  | { status: 'pending' }
  | { status: 'ok'; data: unknown }
  | { status: 'error'; error: ApiError };

const IDLE: Entry = { status: 'idle' };
const PENDING: Entry = { status: 'pending' };
const cache = new Map<string, Entry>();
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

async function request<T>(path: string): Promise<T> {
  const response = await fetch(path, { headers: { Accept: 'application/json' } });
  const text = await response.text();
  let payload: unknown = null;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = null;
  }
  if (!response.ok) {
    const body = (payload ?? {}) as { error?: unknown; errors?: unknown };
    const error: ApiError = {
      status: response.status,
      message: typeof body.error === 'string' ? body.error : `Сервер ответил кодом ${response.status}`,
      errors: Array.isArray(body.errors) ? body.errors.map(String) : undefined,
    };
    throw error;
  }
  return payload as T;
}

/** Начинает загрузку, если её ещё нет. Безопасно вызывать много раз. */
export function ensure(path: string): void {
  const entry = cache.get(path);
  if (entry && entry.status !== 'error') return;
  cache.set(path, PENDING);
  emit();
  request<unknown>(path).then(
    (data) => {
      cache.set(path, { status: 'ok', data });
      emit();
    },
    (error: ApiError) => {
      cache.set(path, { status: 'error', error });
      emit();
    },
  );
}

export function invalidate(): void {
  cache.clear();
  emit();
}

export interface Query<T> {
  data: T | undefined;
  error: ApiError | undefined;
  pending: boolean;
  reload: () => void;
}

export function useApi<T>(path: string | null): Query<T> {
  const snapshot = useSyncExternalStore(subscribe, () => (path ? (cache.get(path) ?? IDLE) : IDLE), () => IDLE);

  useEffect(() => {
    if (path) ensure(path);
  }, [path]);

  return {
    data: snapshot.status === 'ok' ? (snapshot.data as T) : undefined,
    error: snapshot.status === 'error' ? snapshot.error : undefined,
    pending: path !== null && snapshot.status !== 'ok' && snapshot.status !== 'error',
    reload: () => {
      if (!path) return;
      cache.delete(path);
      ensure(path);
    },
  };
}
