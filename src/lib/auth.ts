export const AUTH_COOKIE = "yahya_journey_auth";

/** SHA-256 hex digest (Web Crypto — works in both proxy and route handlers). */
export async function hashToken(value: string): Promise<string> {
  const data = new TextEncoder().encode(`yahyas-journey:${value}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
