// Konfiguracja sejfu zaszyta w kodzie. Zmiana = nowy release.

export const VERSION = "0.4.0";

// Origin sejfu: https://preanest-sejf.github.io (organizacja GitHub preanest-sejf),
// RP ID WebAuthn = "preanest-sejf.github.io" (w kodzie location.hostname).

// Originy panelu Preanest, którym sejf odpowiada na postMessage (rozstrzygnięcie 11). Wyłącznie
// https://; nowy host panelu (np. domena kliniki) = nowy release. Blok między znacznikami podmienia
// przy serwowaniu scripts/serve.mjs --dev-config (dev i E2E); build z tagów go nie zmienia.
export const ALLOWED_PARENT_ORIGINS = Object.freeze([
  // <parent-origins>
  "https://preanest.pl", // panel produkcyjny Preanest
  // </parent-origins>
]);
