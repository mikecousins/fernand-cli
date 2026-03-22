import { BASE_URL, getApiKey } from "./config.js";

interface RequestOptions {
  params?: Record<string, string | number | undefined>;
  body?: unknown;
}

export async function request<T>(
  method: string,
  path: string,
  options?: RequestOptions
): Promise<T> {
  const url = new URL(path, BASE_URL);

  if (options?.params) {
    for (const [key, value] of Object.entries(options.params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  const headers: Record<string, string> = {
    "X-Api-Key": getApiKey(),
  };

  const init: RequestInit = { method, headers };

  if (options?.body) {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(options.body);
  }

  const response = await fetch(url.toString(), init);

  if (!response.ok) {
    const retryAfter = response.headers.get("Retry-After");
    let errorBody: unknown;
    try {
      errorBody = await response.json();
    } catch {
      errorBody = await response.text();
    }

    const error: Record<string, unknown> = {
      error: `HTTP ${response.status} ${response.statusText}`,
      status: response.status,
      details: errorBody,
    };
    if (retryAfter) {
      error.retry_after = retryAfter;
    }

    console.error(JSON.stringify(error, null, 2));
    process.exit(1);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
