import { readdirSync } from "node:fs";
import { expect, it } from "vitest";

// v0.4.0: plik „fingerprint.js” blokowały dodatki z listą EasyPrivacy (uBlock Origin i podobne),
// więc sejf nie wstawał u lekarza z blokerem reklam.
const BLOCKED = /fingerprint|track|analytic|telemetr|beacon|advert|(^|[/_-])ads?[._-]/i;

it("nazwy plików sejfu nie wyglądają na skrypty śledzące ani reklamy", () => {
  const files = readdirSync(new URL("../../src", import.meta.url), { recursive: true });
  expect(files.length).toBeGreaterThan(10);
  expect(files.filter((f) => BLOCKED.test(f))).toEqual([]);
});
