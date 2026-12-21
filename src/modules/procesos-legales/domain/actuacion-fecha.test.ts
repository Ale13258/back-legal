import assert from "node:assert/strict";
import test from "node:test";

function dateToYmdUtc(value: Date): string {
  const y = value.getUTCFullYear();
  const m = String(value.getUTCMonth() + 1).padStart(2, "0");
  const d = String(value.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseYmdToUtcDate(ymd: string): Date {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd.trim());
  if (!m) throw new Error("fecha inválida");
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error("fecha inválida");
  }
  return date;
}

test("parseYmdToUtcDate round-trip preserves calendar day", () => {
  const ymd = "2026-02-05";
  assert.equal(dateToYmdUtc(parseYmdToUtcDate(ymd)), ymd);
});

test("parseYmdToUtcDate rejects invalid calendar dates", () => {
  assert.throws(() => parseYmdToUtcDate("2026-02-31"), /fecha inválida/);
});
