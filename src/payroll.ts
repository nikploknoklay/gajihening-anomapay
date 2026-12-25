export interface PayoutRow {
  name: string;
  payAddress: string;
  amount: number;
  note: string;
}

export interface RowCheck {
  ok: boolean;
  problems: string[];
}

/** Parse CSV with header name,payAddress,amount,note (note optional). */
export function parseCsv(text: string): PayoutRow[] {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return [];
  const start = /^name\s*,/i.test(lines[0]) ? 1 : 0;
  const rows: PayoutRow[] = [];
  for (const line of lines.slice(start)) {
    const parts = splitCsvLine(line);
    if (parts.length < 3) continue;
    rows.push({
      name: parts[0].trim(),
      payAddress: parts[1].trim(),
      amount: Number(parts[2]),
      note: (parts[3] ?? "").trim(),
    });
  }
  return rows;
}

function splitCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') { cur += '"'; i++; }
      else quoted = !quoted;
    } else if (ch === "," && !quoted) {
      out.push(cur); cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out;
}

/**
 * Structural check only. Real Pay Address validation (checksum + decode)
 * happens through the official SDK in anomapay.ts when available.
 */
export function checkRow(row: PayoutRow, seen: Set<string>): RowCheck {
  const problems: string[] = [];
  if (!row.name) problems.push("missing name");
  if (!row.payAddress || row.payAddress.length < 40) problems.push("pay address too short");
  if (!Number.isFinite(row.amount) || row.amount <= 0) problems.push("amount must be > 0");
  if (seen.has(row.payAddress)) problems.push("duplicate pay address");
  return { ok: problems.length === 0, problems };
}

export function batchTotal(rows: PayoutRow[]): number {
  return rows.reduce((sum, r) => sum + (Number.isFinite(r.amount) ? r.amount : 0), 0);
}

export type Cadence = "once" | "weekly" | "monthly";

export function nextRuns(cadence: Cadence, from: Date, count = 3): Date[] {
  if (cadence === "once") return [from];
  const out: Date[] = [];
  const d = new Date(from);
  for (let i = 0; i < count; i++) {
    if (cadence === "weekly") d.setDate(d.getDate() + 7);
    else d.setMonth(d.getMonth() + 1);
    out.push(new Date(d));
  }
  return out;
}

export interface Manifest {
  app: "GajiHening";
  version: 1;
  network: "BNB Smart Chain";
  rail: "AnomaPay shielded transfer";
  cadence: Cadence;
  createdAt: string;
  totalAmount: number;
  recipients: PayoutRow[];
}

export function buildManifest(rows: PayoutRow[], cadence: Cadence, now = new Date()): Manifest {
  return {
    app: "GajiHening",
    version: 1,
    network: "BNB Smart Chain",
    rail: "AnomaPay shielded transfer",
    cadence,
    createdAt: now.toISOString(),
    totalAmount: batchTotal(rows),
    recipients: rows,
  };
}
