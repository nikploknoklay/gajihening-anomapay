# BNB Privacy Hackathon — 7-Day Preparation (team punkhood10000 / bounty hunter)

HackQuest prompt: "I am preparing for BNB Privacy Hackathon. Help me understand
the rules, required developer resources, project ideas, and a 7-day preparation
plan based on my HackQuest builder journey."
Prepared 2026-12-26. Submission deadline: **15 Jan 2027 23:59 UTC (16 Jan 07:59 WITA)**.
Internal submission target: **14 Jan 2027** (>=24 hours before the deadline).

## 1. Rules in brief
- Online BNB Chain hackathon, $65,000 base prize pool, 9 partner tracks:
  $10,000 x5 (NEAR Intents, Zama, Shielded Labs x NoirWallet, AnomaPay, Nym),
  $5,000 x2 (Flap, Four.meme), $2,500 x2 (Privacy Pools, Hinkal).
- Individuals/teams allowed; registration is free; already registered (team
  punkhood10000, profile bounty hunter, GajiHening project status Incomplete).
- Required submission: codebase/repository link, website/demo, an X post
  introducing the product, and a pitch/demo video. Sponsor technology
  integration must be real, not a mockup. The AnomaPay track explicitly
  accepts LLM-assisted projects.
- Judging per track: real usefulness, depth of sponsor privacy integration,
  technical quality/security, UX, clarity of demo/documentation.
- Judging ends 22 Jan 2027; finalist demos + announcements after that.

## 2. Required developer resources
- Node >= 22, Vite + TypeScript (already installed & build passes).
- Official SDK `@anomaorg/anoma-app-sdk` 2.0.1 (verified locally 2026-12-26:
  initSdk, keyring, Pay Address generate/validate/decode work).
- Official docs: docs.anoma.net/getting-started, docs.anoma.net/build-simple-app.
- **Heliax credentials** for the Anoma Pay backend/indexer/Envio — the main
  blocker for end-to-end private sending; request draft ready at
  `docs/HELIAX-CREDENTIAL-REQUEST.md`, sent to hello@heliax.dev on 26 Dec 2026 00:44 WITA, awaiting reply.
- Public GitHub (English repo, no wallet addresses, no real names),
  static demo hosting, X account @punkhood10000 for the required post,
  demo video recording tools.
- Three.js for the privacy-flow visualization (already in the project).

## 3. Project idea: GajiHening vs alternatives
- **GajiHening (AnomaPay $10k) — primary choice.** Private payroll/bounty
  payouts for Indonesian freelancers: batch CSV, Pay Address validation,
  duplicate detection, recurring schedule, manifest, deposit->shielded
  pool->transfer->withdraw visualization, bilingual UI. MVP already built &
  verified locally.
  Differentiator vs competitors (SignalX Private Pay, SilentGrant): batch payroll.
- Four.meme/Flap ($5k): fits web/3D skills, half the prize, requires token
  launch platform integration.
- Zama FHE ($10k): ambitious confidential payroll, steep learning curve.
- Nym / Shielded Labs ZEC: avoid, requires mixnet/Zcash experience.
Decision: stay with AnomaPay; pivot only if Heliax credentials are flatly
refused and another track proves feasible end-to-end without credentials.

## 4. Concrete 7-day plan
- **Day 1 (26 Dec):** verify SDK + local demo (DONE), finalize preparation
  documents, prepare the Heliax credential request draft.
- **Day 2 (27 Dec):** send the credential request (after the user approves
  the channel), polish the batch payout UI + sample CSV, add payroll tests
  (manifest, schedule).
- **Day 3 (28 Dec):** public GitHub repo + final README, deploy the static
  demo, check the demo from its public URL.
- **Day 4 (29 Dec):** if credentials arrive: wire mint->transfer->burn in
  the adapter, test small amounts on testnet/sandbox only. If not: deepen
  the visualization + privacy education page (AnomaPay track value).
- **Day 5 (30 Dec):** record the demo/pitch video, write the bilingual
  script, prepare the X post draft.
- **Day 6 (31 Dec):** fill in the complete HackQuest project page
  (description, track, repo/demo/video links), internal review against the
  judging criteria.
- **Day 7 (1 Jan):** fix buffer + early submission if everything is
  complete; if not, schedule completion before 14 Jan with weekly checks.
Note: these 7 days are the intensive preparation phase; the remaining time
until 14 Jan is for credential integration, polish, and a safe submission.
