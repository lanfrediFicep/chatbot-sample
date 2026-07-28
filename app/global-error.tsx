"use client";

import { captureException } from "@sentry/nextjs";
import { useEffect } from "react";
import { APP_NAME } from "@/lib/brand";
// global-error replaces the root layout, so it inherits nothing — the
// stylesheet has to be pulled in here or the Tailwind classes below do nothing.
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    captureException(error);
  }, [error]);

  return (
    <html lang="it">
      <body className="antialiased">
        <main className="flex h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
          <h1 className="font-semibold text-2xl tracking-tight">
            Qualcosa è andato storto
          </h1>
          <p className="max-w-md text-muted-foreground text-sm">
            Si è verificato un errore imprevisto in {APP_NAME}. La segnalazione
            è stata registrata.
          </p>
          {error.digest && (
            <p className="font-mono text-muted-foreground/60 text-xs">
              {error.digest}
            </p>
          )}
          <button
            className="mt-2 rounded-lg bg-foreground px-4 py-2 font-medium text-background text-sm"
            onClick={() => reset()}
            type="button"
          >
            Riprova
          </button>
        </main>
      </body>
    </html>
  );
}
