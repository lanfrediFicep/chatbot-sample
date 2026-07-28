import { captureRouterTransitionStart, init } from "@sentry/nextjs";
import { initBotId } from "botid/client/core";
import { isSentryEnabled, sentryBaseOptions } from "@/lib/sentry";

initBotId({
  protect: [
    {
      path: "/api/chat",
      method: "POST",
    },
  ],
});

if (isSentryEnabled) {
  init(sentryBaseOptions);
}

// Instruments client-side navigations. No-op while Sentry is uninitialised.
export const onRouterTransitionStart = captureRouterTransitionStart;
