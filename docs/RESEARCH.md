# Research notes — AnomaPay track (2026-12-26)

## Track requirements
- BNB Privacy Hackathon, AnomaPay track "Onchain Privacy Made Easy", $10,000.
  Use AnomaPay / Anoma App SDK to make onchain privacy easier. Technical
  depth is a plus, not required; LLM-assisted and non-code entries welcome.
  Suggested: new payment experiences, private payouts for businesses /
  creators / communities, educational tools.
  Source: BNB Chain blog + Anoma track announcement (search-verified).
- Submission by 15 Jan 2027 23:59 UTC: codebase link, app website,
  X post introducing the product, video pitch.

## AnomaPay (official docs, docs.anoma.net)
- Shielded ERC-20 transfers on EVM chains; live on BSC among others;
  USDC/USDT etc. App at anomapay.app.
- SDK: `@anomaorg/anoma-app-sdk` (published 2.0.1), Node >= 22, WASM init,
  keyring (4 key pairs, passkey or random), Pay Address (shareable string
  encoding public keys), validate/decode Pay Address.
- Flows: mint (Permit2 deposit to forwarder), transfer (shielded→shielded),
  burn (withdraw to EVM wallet), submitted to proving backend.
- Blocker: backend/indexer/Envio endpoint access requires Heliax-issued
  credentials (build-simple-app prerequisites). Without them, end-to-end
  sends cannot complete — do not fake; request credentials early.

## Competitors already visible
- SignalX Private Pay (GitHub): Pay Address + payment links/QR + education.
- SilentGrant (HackQuest): student grant eligibility + private payouts.
- Differentiation for GajiHening: batch payroll/bounty for Indonesian
  freelancers, CSV import, recurring cadence, bilingual UI, Three.js
  shielded-flow visualization, public-vs-shielded preview, manifest export.

## Next steps to submission
1. Request Heliax credentials (backend/indexer/Envio) — needs user decision
   on contact channel/email; use punkhoodrh@gmail.com, name bounty hunter.
2. Wire mint/transfer/burn behind adapter; tiny test amount only with
   explicit user approval; never mainnet by default.
3. Public GitHub repo (English, no wallet addresses, no real name).
4. Host demo (static hosting), record demo video, X post @punkhood10000.
5. Fill HackQuest project page; submit >= 24h before deadline.
