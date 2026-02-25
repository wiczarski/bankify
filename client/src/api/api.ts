// src/api/api.ts
const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

type JsonRecord = Record<string, unknown>;

async function sendClientError(err: unknown): Promise<void> {
  try {
    const errStr = err instanceof Error ? err.message : String(err);

    await fetch(`${API_BASE_URL}/api/error`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({err: errStr}),
    });
  } catch {
    // ...
  }
}

async function apiGet<T>(
  path: string,
  token?: string
): Promise<{status: number; data: T | null}> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token ? {Authorization: `Bearer ${token}`} : {}),
      },
    });

    const data = (await res.json()) as T;
    return {status: res.status, data};
  } catch (e) {
    await sendClientError(e);
    return {status: 0, data: null};
  }
}

async function apiPost<TResponse, TBody extends JsonRecord>(
  path: string,
  body: TBody,
  token?: string
): Promise<{status: number; data: TResponse | null}> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? {Authorization: `Bearer ${token}`} : {}),
      },
      body: JSON.stringify(body),
    });

    const data = (await res.json()) as TResponse;
    return {status: res.status, data};
  } catch (e) {
    await sendClientError(e);
    return {status: 0, data: null};
  }
}

// TODO - backend unconsistency
type LoadFormulasResponse = {user: unknown; token: string};

export async function loadFormulas(): Promise<{
  user: unknown | null;
  token: string | null;
}> {
  const res = await apiGet<LoadFormulasResponse>("/users");

  if (res.status === 200 && res.data) {
    return {user: res.data.user ?? null, token: res.data.token ?? null};
  }

  return {user: null, token: null};
}

type CreateUserResponse = {msg?: string};

export async function createUser(data: JsonRecord): Promise<string> {
  const res = await apiPost<CreateUserResponse, JsonRecord>("/user", data);

  const msg = res.data?.msg ?? "Unknown response";
  return `(${res.status}) ${msg}!`;
}
