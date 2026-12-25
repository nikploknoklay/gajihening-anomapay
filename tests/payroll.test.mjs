// Tests import the real src/payroll.ts (Node >= 22 strips types natively),
// so there is no mirrored copy to drift out of sync.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCsv, checkRow, batchTotal, nextRuns, buildManifest } from "../src/payroll.ts";

const ADDR = "a".repeat(48);

test("csv parse with header", () => {
  const rows = parseCsv(`name,payAddress,amount,note\nA,${ADDR},250,salary\nB,${"b".repeat(48)},100,bounty`);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].name, "A");
  assert.equal(batchTotal(rows), 350);
});

test("csv parse without header, quoted commas, blank lines", () => {
  const rows = parseCsv(`\n"A, Sari",${ADDR},75.5,"salary, December"\n\n`);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].name, "A, Sari");
  assert.equal(rows[0].amount, 75.5);
  assert.equal(rows[0].note, "salary, December");
});

test("csv parse skips short lines and empty input", () => {
  assert.deepEqual(parseCsv(""), []);
  assert.deepEqual(parseCsv("onlyname,onlyaddr"), []);
});

test("checkRow accepts a valid row", () => {
  const check = checkRow({ name: "A", payAddress: ADDR, amount: 10, note: "" }, new Set());
  assert.deepEqual(check, { ok: true, problems: [] });
});

test("checkRow flags missing name, short address, bad amount", () => {
  const check = checkRow({ name: "", payAddress: "short", amount: 0, note: "" }, new Set());
  assert.equal(check.ok, false);
  assert.equal(check.problems.length, 3);
  const nan = checkRow({ name: "A", payAddress: ADDR, amount: NaN, note: "" }, new Set());
  assert.match(nan.problems.join(" "), /amount/);
});

test("checkRow flags duplicate pay address", () => {
  const seen = new Set([ADDR]);
  const check = checkRow({ name: "B", payAddress: ADDR, amount: 5, note: "" }, seen);
  assert.equal(check.ok, false);
  assert.match(check.problems.join(" "), /duplicate/);
});

test("batchTotal ignores non-finite amounts", () => {
  assert.equal(batchTotal([{ amount: 10 }, { amount: NaN }, { amount: 2.5 }]), 12.5);
  assert.equal(batchTotal([]), 0);
});

test("nextRuns once / weekly / monthly", () => {
  const from = new Date("2026-12-26T00:00:00Z");
  assert.deepEqual(nextRuns("once", from), [from]);
  const weekly = nextRuns("weekly", from);
  assert.equal(weekly.length, 3);
  assert.equal(weekly[0].toISOString().slice(0, 10), "2027-01-02");
  const monthly = nextRuns("monthly", from);
  assert.equal(monthly[0].toISOString().slice(0, 10), "2027-01-26");
});

test("buildManifest shape and total", () => {
  const rows = [{ name: "A", payAddress: ADDR, amount: 250, note: "salary" }];
  const m = buildManifest(rows, "monthly", new Date("2026-12-26T00:00:00Z"));
  assert.equal(m.app, "GajiHening");
  assert.equal(m.network, "BNB Smart Chain");
  assert.equal(m.rail, "AnomaPay shielded transfer");
  assert.equal(m.cadence, "monthly");
  assert.equal(m.totalAmount, 250);
  assert.equal(m.recipients.length, 1);
  assert.equal(m.createdAt, "2026-12-26T00:00:00.000Z");
});
