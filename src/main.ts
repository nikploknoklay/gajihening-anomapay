import { parseCsv, checkRow, batchTotal, nextRuns, buildManifest, type PayoutRow, type Cadence } from "./payroll";
import { generatePayAddress, validatePayAddress } from "./anomapay";
import { startScene } from "./scene";

const rows: PayoutRow[] = [];
const $ = (id: string) => document.getElementById(id)!;

const i18n: Record<string, Record<string, string>> = {
  en: {},
  id: {
    tagline: "Gaji & hadiah bounty privat di BNB Chain, lewat transfer ter-shield AnomaPay.",
    vizTitle: "Cara kerja alur ter-shield",
    publicSees: "Transfer ERC-20 publik membocorkan",
    shieldedSees: "Transfer ter-shield AnomaPay membocorkan",
    myAddress: "Pay Address saya (terima secara privat)",
    myAddressHelp: "Buat keyring AnomaPay lokal di browser. Kunci tidak pernah keluar dari tab ini.",
    gen: "Buat Pay Address",
    copy: "Salin",
    sample: "Unduh contoh CSV",
    clear: "Kosongkan batch",
    empty: "Belum ada penerima — tambah di atas atau impor CSV.",
    batch: "Batch pembayaran",
    add: "Tambah penerima",
    total: "Total",
    recipients: "penerima",
    cadence: "Jadwal",
    export: "Ekspor manifest pembayaran (JSON)",
    backendNote: "Pengiriman butuh kredensial backend/indexer Anoma Pay dari Heliax; demo ini merencanakan & memvalidasi pembayaran secara lokal dan tidak memindahkan dana mainnet.",
  },
};
let lang = "en";
$("langToggle").addEventListener("click", () => {
  lang = lang === "en" ? "id" : "en";
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n!;
    if (!el.dataset.en) el.dataset.en = el.textContent ?? "";
    el.textContent = lang === "id" ? (i18n.id[key] ?? el.dataset.en) : el.dataset.en;
  });
  $("langToggle").textContent = lang === "id" ? "English" : "Bahasa Indonesia";
});

startScene($("scene") as HTMLCanvasElement);

$("genAddress").addEventListener("click", async () => {
  const status = $("sdkStatus");
  status.textContent = "Loading AnomaPay SDK (WASM)…";
  try {
    $("myPayAddress").textContent = await generatePayAddress();
    ($("copyAddress") as HTMLButtonElement).disabled = false;
    status.textContent = "Generated locally with @anomaorg/anoma-app-sdk. Keyring not persisted.";
  } catch (err) {
    status.textContent = `SDK unavailable in this environment: ${String(err)}`;
  }
});

async function render() {
  const tbody = $("rows");
  tbody.innerHTML = "";
  const seen = new Set<string>();
  for (const [i, row] of rows.entries()) {
    const check = checkRow(row, seen);
    seen.add(row.payAddress);
    let status = check.ok ? "ready" : check.problems.join(", ");
    if (check.ok) {
      try {
        status = (await validatePayAddress(row.payAddress)) ? "Pay Address valid ✓" : "Pay Address invalid ✗";
      } catch { status = "structural check ok (SDK validation unavailable)"; }
    }
    const tr = document.createElement("tr");
    tr.innerHTML = `<td></td><td class="addr"></td><td></td><td></td><td></td>
      <td><button type="button">×</button></td>`;
    tr.children[0].textContent = row.name;
    tr.children[1].textContent = row.payAddress;
    tr.children[2].textContent = String(row.amount);
    tr.children[3].textContent = row.note;
    const pill = document.createElement("span");
    pill.className = "pill " + (status.includes("✓") || status === "ready" ? "ok" : "warn");
    pill.textContent = status;
    tr.children[4].appendChild(pill);
    tr.querySelector("button")!.addEventListener("click", () => { rows.splice(i, 1); void render(); });
    tbody.appendChild(tr);
  }
  ($("emptyState") as HTMLElement).hidden = rows.length > 0;
  $("total").textContent = batchTotal(rows).toLocaleString();
  $("count").textContent = String(rows.length);
  const cadence = ($("cadence") as HTMLSelectElement).value as Cadence;
  $("nextRuns").textContent = "Next runs: " +
    nextRuns(cadence, new Date()).map((d) => d.toLocaleDateString()).join(" · ");
}

$("addRow").addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.target as HTMLFormElement);
  rows.push({
    name: String(fd.get("name") ?? ""),
    payAddress: String(fd.get("payAddress") ?? "").trim(),
    amount: Number(fd.get("amount")),
    note: String(fd.get("note") ?? ""),
  });
  (e.target as HTMLFormElement).reset();
  void render();
});

$("csvFile").addEventListener("change", async (e) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  rows.push(...parseCsv(await file.text()));
  void render();
});

$("cadence").addEventListener("change", () => void render());

$("copyAddress").addEventListener("click", async () => {
  const addr = $("myPayAddress").textContent ?? "";
  if (!addr || addr === "—") return;
  try {
    await navigator.clipboard.writeText(addr);
    $("sdkStatus").textContent = lang === "id" ? "Pay Address tersalin." : "Pay Address copied.";
  } catch { $("sdkStatus").textContent = "Copy failed — select the address manually."; }
});

$("sampleCsv").addEventListener("click", () => {
  const csv = "name,payAddress,amount,note\n" +
    "Freelancer A,REPLACE-WITH-REAL-ANOMAPAY-PAY-ADDRESS-000000000001,250,December salary\n" +
    "Bounty winner,REPLACE-WITH-REAL-ANOMAPAY-PAY-ADDRESS-000000000002,100,Bug bounty\n";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "gajihening-sample.csv";
  a.click();
  URL.revokeObjectURL(a.href);
});

$("clearRows").addEventListener("click", () => { rows.length = 0; void render(); });

$("exportManifest").addEventListener("click", () => {
  const cadence = ($("cadence") as HTMLSelectElement).value as Cadence;
  const blob = new Blob([JSON.stringify(buildManifest(rows, cadence), null, 2)],
    { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "gajihening-payout-manifest.json";
  a.click();
  URL.revokeObjectURL(a.href);
});

// Seed demo rows (placeholder addresses, clearly not real recipients).
rows.push(
  { name: "Freelancer A (demo)", payAddress: "DEMO-PAY-ADDRESS-REPLACE-WITH-REAL-ANOMAPAY-PAY-ADDRESS-0001", amount: 250, note: "December salary" },
  { name: "Bounty winner (demo)", payAddress: "DEMO-PAY-ADDRESS-REPLACE-WITH-REAL-ANOMAPAY-PAY-ADDRESS-0002", amount: 100, note: "Bug bounty" },
);
void render();
