import { captureRequestError } from "@sentry/nextjs";
import { registerOTel } from "@vercel/otel";
import { isSentryEnabled } from "@/lib/sentry";

export async function register() {
  // Sentry ships its own OpenTelemetry SDK and registers a global tracer
  // provider. Registering @vercel/otel alongside it means two providers
  // compete and roughly half the spans disappear, so exactly one runs:
  // Sentry when it is configured, @vercel/otel otherwise. Without this
  // fallback the app would have no telemetry at all until the DSN exists.
  if (isSentryEnabled) {
    if (process.env.NEXT_RUNTIME === "nodejs") {
      await import("./sentry.server.config");
    }

    if (process.env.NEXT_RUNTIME === "edge") {
      await import("./sentry.edge.config");
    }

    return;
  }

  registerOTel({ serviceName: "ficepai" });
}

// Without this export, errors thrown in server components and route handlers
// are never reported. It is a no-op while Sentry is uninitialised.
export const onRequestError = captureRequestError;
