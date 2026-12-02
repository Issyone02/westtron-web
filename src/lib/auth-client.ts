"use client";

import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // On the browser, always use the page's own origin so a preview page
  // talks to the preview API and production talks to production.
  // No cross-origin call, no CORS preflight.
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
});