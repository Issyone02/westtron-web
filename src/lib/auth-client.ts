"use client";

import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // Prefer the configured URL, but fall back to the REAL origin at runtime.
  // This prevents a placeholder env var from producing a dead hostname.
  baseURL:
    process.env.NEXT_PUBLIC_APP_URL ||
    (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000"),
});