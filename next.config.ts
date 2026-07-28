import { withSentryConfig } from "@sentry/nextjs";
import { withBotId } from "botid/next/config";
import type { NextConfig } from "next";

const basePath = process.env.IS_DEMO === "1" ? "/demo" : "";

const nextConfig: NextConfig = {
  ...(basePath
    ? {
        basePath,
        assetPrefix: "/demo-assets",
        redirects: async () => [
          {
            source: "/",
            destination: basePath,
            permanent: false,
            basePath: false,
          },
        ],
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  cacheComponents: true,
  devIndicators: false,
  poweredByHeader: false,
  reactCompiler: true,
  logging: {
    fetches: {
      fullUrl: false,
    },
    incomingRequests: false,
  },
  images: {
    remotePatterns: [
      {
        hostname: "avatar.vercel.sh",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
  experimental: {
    prefetchInlining: true,
    cachedNavigations: true,
    appNewScrollHandler: true,
    inlineCss: true,
    turbopackFileSystemCacheForDev: true,
  },
};

export default withSentryConfig(withBotId(nextConfig), {
  org: process.env.SENTRY_ORG ?? "ficepai",
  project: process.env.SENTRY_PROJECT ?? "sentry-ficep-ai",
  // The Sentry org lives in the EU region. Without this the CLI uploads to
  // sentry.io and the source map upload fails silently.
  sentryUrl: process.env.SENTRY_URL ?? "https://de.sentry.io",
  // Only upload source maps when a token is available; otherwise the build
  // must still succeed (local, CI, and every build before Sentry is set up).
  silent: !process.env.CI,
  sourcemaps: {
    disable: !process.env.SENTRY_AUTH_TOKEN,
    deleteSourcemapsAfterUpload: true,
  },
  // Routes Sentry through our own origin so corporate ad blockers, which an
  // internal tool will meet, cannot drop the events. This is emitted as a
  // rewrite rather than a route, and middleware runs before rewrites, so
  // /monitoring is excluded from the proxy matcher to keep it reachable.
  tunnelRoute: "/monitoring",
});
