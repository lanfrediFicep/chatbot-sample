/**
 * Single source of truth for FicepAI branding.
 *
 * TODO: the colours below are placeholders — a neutral industrial blue picked
 * so the generated icon and OG image look deliberate rather than accidental.
 * app/globals.css is intentionally left monochrome until Ficep supplies its
 * official palette; inventing a second set of values there would only create
 * two things to undo. Once the real values arrive, set them here and in the
 * `--primary` / `--ring` tokens of app/globals.css together.
 */

export const APP_NAME = "FicepAI";
export const APP_VERSION = "2.0.0";
export const APP_TAGLINE = "Assistente interno Ficep S.p.A.";
export const APP_DESCRIPTION =
  "Assistente AI interno di Ficep S.p.A. per documentazione tecnica, assistenza e dati commerciali.";

export const BRAND_COLOR_LIGHT = "hsl(0 0% 100%)";
export const BRAND_COLOR_DARK = "hsl(222deg 22% 8%)";

/** Used by the generated OG/icon images (next/og). */
export const BRAND_ACCENT = "#1d4ed8";
export const BRAND_SURFACE_DARK = "#0b1220";

export const GREETING_TITLE = "Come posso aiutarti?";
export const GREETING_SUBTITLE =
  "Chiedi di macchine, ricambi, interventi o documentazione interna.";
