
import { authClient } from "./auth-client";

function getBaseUrl() {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, "");
  }

  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host !== "localhost" && host !== "127.0.0.1") {
      return "https://moholla-server.vercel.app";
    }
  }

  if (process.env.NODE_ENV === "production") {
    return "https://moholla-server.vercel.app";
  }

  return "http://localhost:5000";
}

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors || {};
  }
}

async function request(
  path,
  { method = "GET", body, auth = false } = {}
) {
  const base = getBaseUrl();
  const headers = {};

  if (body) {
    headers["Content-Type"] = "application/json";
  }

  if (auth) {
    let token = null;
    try {
      const res = await authClient.token();
      token = res?.data?.token;
    } catch (e) {
      console.warn("[Auth token fetch error]:", e);
    }

    if (!token) {
      throw new ApiError(
        "Your session has expired. Please sign in again.",
        401
      );
    }

    headers.Authorization = `Bearer ${token}`;
  }

  let res;

  try {
    res = await fetch(`${base}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    const isLocalBackendInProd =
      typeof window !== "undefined" &&
      window.location.protocol === "https:" &&
      base.includes("localhost");

    if (isLocalBackendInProd) {
      console.error(
        "[API Error] Your live Vercel site is trying to reach localhost. Please configure NEXT_PUBLIC_API_URL with your live backend URL."
      );
    }

    throw new ApiError(
      isLocalBackendInProd
        ? "Could not reach the backend server. Please configure NEXT_PUBLIC_API_URL on Vercel with your live backend server URL."
        : "Could not reach the server. Make sure the backend server is running.",
      0
    );
  }

  const json = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(
      json?.message || "Something went wrong. Please try again.",
      res.status,
      json?.errors
    );
  }

  return json;
}

export const api = {
  listEvents: ({ limit, search, type } = {}) => {
    const params = new URLSearchParams();

    if (limit) params.set("limit", limit);
    if (search) params.set("search", search);
    if (type) params.set("type", type);

    const query = params.toString();

    return request(`/events${query ? `?${query}` : ""}`);
  },

  getEvent: (id) => request(`/events/${id}`),

  createEvent: (body) =>
    request("/events", {
      method: "POST",
      body,
      auth: true,
    }),

  updateEvent: (id, body) =>
    request(`/events/${id}`, {
      method: "PUT",
      body,
      auth: true,
    }),

  deleteEvent: (id) =>
    request(`/events/${id}`, {
      method: "DELETE",
      auth: true,
    }),

  myEvents: () => request("/my-events", { auth: true }),

  joinEvent: (id) =>
    request(`/events/${id}/join`, {
      method: "POST",
      auth: true,
    }),

  leaveEvent: (id) =>
    request(`/events/${id}/join`, {
      method: "DELETE",
      auth: true,
    }),

  membership: (id) =>
    request(`/events/${id}/membership`, { auth: true }),

  joinedEvents: () => request("/joined", { auth: true }),
};
