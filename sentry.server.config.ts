import { init } from "@sentry/nextjs";
import { isSentryEnabled, sentryBaseOptions } from "@/lib/sentry";

if (isSentryEnabled) {
  init(sentryBaseOptions);
}
