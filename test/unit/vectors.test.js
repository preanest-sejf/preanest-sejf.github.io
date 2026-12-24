import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { fingerprint } from "../../src/fingerprint.js";
import { PREANEST, b } from "../helpers/vectors.js";

const DIR = new URL("../vectors/", import.meta.url);
const sums = readFileSync(new URL("SHA256SUMS", DIR), "utf8").trim().split("\n").map((line) => line.split("  "));

it("SHA256SUMS: każdy wektor ma zapisaną sumę", () => {
  for (const [sum, name] of sums) {
    expect(createHash("sha256").update(readFileSync(new URL(name, DIR))).digest("hex"), name).toBe(sum);
  }
});

it("preanest_v1.json to kopia 1:1 z Preanest (suma z SHA256SUMS Preanest)", () => {
  expect(Object.fromEntries(sums.map(([s, n]) => [n, s]))["preanest_v1.json"]).toBe(
    "758f265a3f165c785689f7e098a2553ffed4f256de70d0fbac15fb7ed127b1bd",
  );
});

// Kopia sejf_v1.json żyje w Preanest (test S-1). `npm run vectors` przepisuje i plik, i SHA256SUMS,
// więc bez literału przypadkowa regeneracja przeszłaby zielono, a kopie by się rozjechały.
it("sejf_v1.json nie został zregenerowany (suma przypięta literałem, jak kopia w Preanest)", () => {
  expect(Object.fromEntries(sums.map(([s, n]) => [n, s]))["sejf_v1.json"]).toBe(
    "7b7f5ef814cdde8e9c2a85b7189279000d3018f0bc86d5c6e8c90f45af86e335",
  );
});

it("F7: odciski liczone w sejfie = odciski z Preanest (preanest.crypto.fingerprint)", async () => {
  expect(await fingerprint(b(PREANEST.clinic.public_key_spki_der))).toBe(PREANEST.clinic.fingerprint);
  expect(await fingerprint(b(PREANEST.rsa_lease_key.public_key_spki_der))).toBe(PREANEST.rsa_lease_key.fingerprint);
});
