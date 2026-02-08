/** Cookie names used for auth in middleware (server-side redirects) */
export const AUTH_TOKEN_KEY = "auth_token";
export const AUTH_ROLE_KEY = "auth_role";

export type UserRole = "patient" | "doctor" | "pharmacy" | "admin";

/** Set auth cookies after login (call from client) */
export function setAuthCookies(token: string, role: UserRole): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_TOKEN_KEY}=${encodeURIComponent(token)};path=/;max-age=86400;SameSite=Lax`;
  document.cookie = `${AUTH_ROLE_KEY}=${role};path=/;max-age=86400;SameSite=Lax`;
}

/** Clear auth cookies on logout */
export function clearAuthCookies(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_TOKEN_KEY}=;path=/;max-age=0`;
  document.cookie = `${AUTH_ROLE_KEY}=;path=/;max-age=0`;
}
