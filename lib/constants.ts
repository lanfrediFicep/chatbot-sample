import { generateDummyPassword } from "./db/utils";

export const isProductionEnvironment = process.env.NODE_ENV === "production";
export const isDevelopmentEnvironment = process.env.NODE_ENV === "development";
export const isTestEnvironment = Boolean(
  process.env.PLAYWRIGHT_TEST_BASE_URL ||
    process.env.PLAYWRIGHT ||
    process.env.CI_PLAYWRIGHT
);

export const guestRegex = /^guest-\d+$/;

export const DUMMY_PASSWORD = generateDummyPassword();

// These are sent verbatim to the model when clicked (see suggested-actions.tsx),
// so each one must stand on its own as a complete question.
export const suggestions = [
  "Come funziona la procedura di richiesta ricambi?",
  "Cosa prevede il regolamento aziendale per le trasferte?",
  "Quali informazioni servono per aprire una segnalazione di assistenza?",
  "Spiegami la differenza tra una linea di foratura e una di punzonatura",
];
