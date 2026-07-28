/**
 * Shared Sentry wiring.
 *
 * Everything is gated on the DSN being present. Without it Sentry stays
 * completely inert, so this integration can ship and be merged before the
 * credentials exist — local dev and CI emit nothing, and production starts
 * reporting the moment NEXT_PUBLIC_SENTRY_DSN is set.
 */

import { APP_VERSION } from "./brand";

export const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN;

export const isSentryEnabled = Boolean(SENTRY_DSN);

export const sentryBaseOptions = {
  dsn: SENTRY_DSN,
  release: `ficepai@${APP_VERSION}`,
  environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV,
  // Full sampling in preview/development, trimmed in production.
  tracesSampleRate: process.env.VERCEL_ENV === "production" ? 0.2 : 1,
  // The template already surfaces errors to the user; Sentry only records.
  sendDefaultPii: false,
};
