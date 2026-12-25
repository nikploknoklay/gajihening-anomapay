# GajiHening — Private Payroll & Bounty Payouts on AnomaPay

**Team:** punkhood10000 · **Builder:** bounty hunter
**Track:** AnomaPay — Onchain Privacy Made Easy (BNB Privacy Hackathon, deadline 15 Jan 2027 23:59 UTC)

GajiHening ("quiet salary" in Indonesian) lets Indonesian DAOs, agencies, and
bounty programs pay freelancers on BNB Chain without publishing every salary
to the world. A payer builds a payout batch (CSV import or manual rows),
validates each recipient's AnomaPay Pay Address, previews exactly what the
public chain would see versus what stays shielded, and exports a payout
manifest ready for the AnomaPay shielded transfer flow.

## Why

On a public chain, paying a freelancer reveals their income, your payroll
budget, and who works for you — forever. AnomaPay's shielded pool breaks
that link: deposits (mint), private transfers, and withdrawals (burn) keep
amounts and counterparties confidential while settling on BNB Smart Chain.

## Features (MVP)

- **Batch payout builder** — add recipients manually or import CSV
  (`name,payAddress,amount,note`); per-row validation, totals, duplicate
  Pay Address detection.
- **Pay Address tools** — generate a receiving Pay Address and validate /
  decode a pasted one using the official `@anomaorg/anoma-app-sdk`
  (keyring + Pay Address layer, runs locally in the browser).
- **Public vs shielded preview** — side-by-side view of what an observer
  sees on BSC for a plain ERC-20 transfer versus an AnomaPay shielded
  transfer, with a Three.js visualization of the shielded flow
  (deposit → shielded pool → private transfer → withdraw).
- **Payout manifest export** — JSON manifest of the batch (recipients,
  amounts, notes, schedule) that maps 1:1 to AnomaPay transfer parameters.
- **Recurring schedule planner** — monthly/weekly payout cadence with next
  run dates, for salary-style payouts.
- **Bilingual UI** — English / Bahasa Indonesia toggle, built for
  Indonesian freelancers and communities.

## Honest limits

Anoma's documentation states that access to the Anoma Pay backend, indexer,
and Envio endpoints requires credentials issued by Heliax
(https://docs.anoma.net/build-simple-app). Without those credentials,
deposits, shielded balances, and sends cannot complete end-to-end, so this
MVP deliberately does **not** fake them:

- Real, local: keyring creation, Pay Address generation/validation/decoding
  via the published SDK, batch planning, manifest export, visualization.
- Pending credentials: mint (Permit2 deposit), shielded balance fetch,
  private send submission, burn (withdraw). The adapter in
  `src/anomapay.ts` isolates exactly these calls so they plug in once
  backend/indexer/Envio credentials are granted.

No mainnet funds move in this demo. Nothing here connects a wallet, signs,
or deposits by default.

## Run locally

Requires Node.js >= 22.

```bash
npm install
npm run dev     # http://127.0.0.1:5173
npm run build
npm test
```

## Architecture

- Vite + TypeScript, no UI framework (small, auditable surface).
- `src/payroll.ts` — pure batch logic (CSV parse, validation, totals,
  schedule, manifest) with unit tests.
- `src/anomapay.ts` — lazy-loaded official SDK adapter (WASM init,
  keyring, Pay Address) + documented backend boundary.
- `src/scene.ts` — Three.js shielded-flow visualization.
- `src/main.ts` — UI wiring, i18n.

## Roadmap to submission

1. Request Heliax backend/indexer/Envio credentials; wire mint → transfer →
   burn on BSC with a tiny test amount only after explicit approval.
2. Public GitHub repo, hosted demo, demo video, X introduction post.
3. Submit on HackQuest at least 24h before 15 Jan 2027 23:59 UTC.

## Verification status (2026-12-26)

Verified locally with the official SDK (user-approved run):
- `npm install` OK; `npm test` 9/9 pass (tests import the real
  `src/payroll.ts`); `npm run build` OK (incl. SDK WASM, relative base for
  GitHub Pages).
- `node scripts/verify-sdk.mjs`: initSdk, keyring creation, Pay Address
  generation, `isValidPayAddress` true/false, `decodePayAddress` — PASS.
  (Node needs a file:// fetch shim for the WASM; browser demo uses default init.)
- `npm run preview`: demo serves HTTP 200 with WASM asset.
- Logs in `docs/evidence/`. Guide + 7-day plan: `docs/HACKATHON-GUIDE.md`.
  Heliax credential request emailed 26 Dec 2026, awaiting reply
  (`docs/HELIAX-CREDENTIAL-REQUEST.md`). Hosting: `docs/HOSTING.md`.
  Submission checklist: `docs/SUBMISSION-CHECKLIST.md`.
- Still pending: Heliax backend/indexer/Envio credentials for end-to-end
  shielded sends; public repo, hosted demo, video, X post, HackQuest submit.
