import assert from "node:assert/strict";
import { test } from "node:test";

import { isInvalidPhoneError, normalizePhone } from "./phone";

test("accepts a local Algerian mobile and removes supported separators", () => {
  assert.equal(normalizePhone("0555 12 34 56"), "0555123456");
  assert.equal(normalizePhone("05.55.12.34.56"), "0555123456");
  assert.equal(normalizePhone("(0555)-12-34-56"), "0555123456");
});

test("normalizes supported country-code prefixes", () => {
  assert.equal(normalizePhone("+213 555 12 34 56"), "0555123456");
  assert.equal(normalizePhone("00213 555 12 34 56"), "0555123456");
  assert.equal(normalizePhone("213 555 12 34 56"), "0555123456");
});

test("converts Arabic-Indic digits before validating", () => {
  assert.equal(normalizePhone("٠٥٥٥١٢٣٤٥٦"), "0555123456");
});

test("rejects landlines, wrong lengths, and unsupported characters", () => {
  assert.equal(normalizePhone("0215123456"), null);
  assert.equal(normalizePhone("055512345"), null);
  assert.equal(normalizePhone("05551234567"), null);
  assert.equal(normalizePhone("0555/12/34/56"), null);
});

test("rejects eight identical subscriber digits", () => {
  assert.equal(normalizePhone("0555555555"), null);
  assert.equal(normalizePhone("0600000000"), null);
});

test("rejects straight ascending and descending subscriber sequences", () => {
  assert.equal(normalizePhone("0501234567"), null);
  assert.equal(normalizePhone("0612345678"), null);
  assert.equal(normalizePhone("0787654321"), null);
  assert.equal(normalizePhone("0598765432"), null);
});

test("does not reject ordinary mobile numbers", () => {
  assert.equal(normalizePhone("0655123456"), "0655123456");
  assert.equal(normalizePhone("0776541289"), "0776541289");
});

test("recognizes the database invalid_phone error", () => {
  assert.equal(isInvalidPhoneError(new Error("invalid_phone")), true);
  assert.equal(isInvalidPhoneError(new Error("Stock insuffisant")), false);
  assert.equal(isInvalidPhoneError("invalid_phone"), false);
});
