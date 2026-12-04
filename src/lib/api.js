import { authClient } from "./auth-client";

const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
let cached = { token: null, exp: 0 };

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

export const clearToken = () => (cached = { token: null, exp: 0 });

/** Gets a short-lived JWT from BetterAuth's JWT plugin and caches it until it nearly expires. */
async function getToken() {
  if (cached.token && cached.exp - 30_000 > Date.now()) return cached.token;
  const res = await authClient.token();
  const token = res?.data?.token;
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    cached = { token, exp: payload.exp * 1000 };
  } catch {
    cached = { token, exp: Date.now() + 5 * 60_000 };
  }
  return token;
}

/** api("/tuitions"), api("/tuitions", { method: "POST", body, auth: true }) */
export async function api(path, { method = "GET", body, form, auth = false } = {}) {
  const headers = {};
  if (auth) {
    const token = await getToken();
    if (!token) throw new ApiError("Please sign in to continue.", 401);
    headers.Authorization = `Bearer ${token}`;
  }
  let payload;
  if (form) payload = form;
  else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }
  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, { method, headers, body: payload, cache: "no-store" });
  } catch {
    throw new ApiError("Cannot reach the server. Check your connection and try again.", 0);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(data?.message || "Something went wrong.", res.status, data);
  return data;
}
