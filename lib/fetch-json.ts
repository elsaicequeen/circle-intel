/**
 * Client-side fetch helper: parses JSON and throws a readable Error
 * when the response is non-2xx or carries an `{ error }` payload.
 */
export async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  const json = await res.json().catch(() => null);
  if (!res.ok || json?.error) {
    throw new Error(json?.error ?? `Request failed (${res.status})`);
  }
  return json as T;
}
