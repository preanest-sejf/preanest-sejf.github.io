// Wektory krzyżowe (spec B, „Wektory krzyżowe"): odczyt i gotowe argumenty protokołu.
// Używany przez Vitest i przez testy Playwright (proces Node).
import { readFileSync } from "node:fs";
import { fromB64url } from "../../src/b64.js";

const load = (name) => JSON.parse(readFileSync(new URL(`../vectors/${name}`, import.meta.url), "utf8"));

export const PREANEST = load("preanest_v1.json");
export const loadSejf = () => load("sejf_v1.json");
export const b = (text) => fromB64url(text);

const P256 = { name: "ECDH", namedCurve: "P-256" };

export async function preanestClinicPair() {
  return {
    privateKey: await crypto.subtle.importKey("pkcs8", b(PREANEST.clinic.private_key_pkcs8_der), P256, false, ["deriveBits"]),
    publicKey: await crypto.subtle.importKey("spki", b(PREANEST.clinic.public_key_spki_der), P256, true, []),
  };
}

export function preanestInterview() {
  return {
    interview_id: PREANEST.interview_id,
    interview_key_id: PREANEST.interview_key_id,
    clinic_key_id: PREANEST.clinic_key_id,
    clinic_wrap: PREANEST.clinic_wrap.blob,
  };
}

// Argumenty `open`: wszystkie pola z wektora, potem przypadki negatywne (kolejność = preanestExpectedValues).
export function preanestOpenRequest() {
  const sealed = PREANEST.sealed.map((s) => ({ kind: "sealed", interview_id: PREANEST.interview_id, field: s.field, blob: s.blob }));
  const stc = PREANEST.stc.map((s) => ({ kind: "stc", clinic_id: PREANEST.clinic_id, field: s.field, blob: s.blob }));
  const negative = PREANEST.negative.map((n) =>
    n.kind === "sealed"
      ? { kind: "sealed", interview_id: n.interview_id, field: n.field, blob: n.blob }
      : { kind: "stc", clinic_id: n.clinic_id, field: n.field, blob: n.blob },
  );
  return { interviews: [preanestInterview()], items: [...sealed, ...stc, ...negative] };
}

export function preanestExpectedValues() {
  return [
    ...PREANEST.sealed.map((s) => ({ ok: true, value: s.value })),
    ...PREANEST.stc.map((s) => ({ ok: true, value: s.value })),
    ...PREANEST.negative.map((n) => ({ ok: false, error: n.error })),
  ];
}

export function preanestLeaseArgs(overrides = {}) {
  return {
    ...preanestInterview(),
    study_code: "BOB-0001",
    kind: "addendum",
    session_seq: null,
    agent_run_id: null,
    lease_public_key_der: PREANEST.rsa_lease_key.public_key_spki_der,
    ...overrides,
  };
}
