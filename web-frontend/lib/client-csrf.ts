let cachedCsrfToken: string | null = null;

export async function getCsrfToken(): Promise<string> {
  if (cachedCsrfToken) return cachedCsrfToken;

  const response = await fetch("/api/csrf", {
    cache: "no-store",
    credentials: "same-origin",
  });
  const data = await response.json();

  if (!response.ok || typeof data.csrfToken !== "string") {
    throw new Error("Gagal membuat token CSRF.");
  }

  const csrfToken = data.csrfToken;
  cachedCsrfToken = csrfToken;
  return csrfToken;
}

export async function apiFetch(
  input: RequestInfo | URL,
  init: RequestInit = {}
): Promise<Response> {
  const method = (init.method || "GET").toUpperCase();
  if (!["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
    return fetch(input, init);
  }

  let csrfToken = await getCsrfToken();
  const headers = new Headers(init.headers);
  headers.set("x-csrf-token", csrfToken);

  let response = await fetch(input, {
    ...init,
    headers,
    credentials: "same-origin",
  });

  if (response.status === 403) {
    cachedCsrfToken = null;
    csrfToken = await getCsrfToken();
    headers.set("x-csrf-token", csrfToken);
    response = await fetch(input, {
      ...init,
      headers,
      credentials: "same-origin",
    });
  }

  return response;
}
