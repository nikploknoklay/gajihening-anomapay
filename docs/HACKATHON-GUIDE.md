# BNB Privacy Hackathon — Preparation Guide

> Reference prompt: *"I am preparing for BNB Privacy Hackathon. Help me
> understand the rules, required developer resources, project ideas, and a
> 7-day preparation plan based on my HackQuest builder journey."*
>
> Team: **punkhood10000** · Builder: **bounty hunter** (HackQuest profile
> complete, GitHub @nikploknoklay connected) · Project: **GajiHening**
> (AnomaPay track)

## 1. Rules

- **Event:** BNB Chain Privacy Hackathon on HackQuest, online,
  15 Dec 2026 – 15 Jan 2027. **Submission deadline: 15 Jan 2027 23:59 UTC**
  (16 Jan 2027 07:59 WITA). Internal target: submit by **14 Jan 2027**.
- **Prize pool:** $65,000 base across 9 partner tracks:
  $10,000 × 5 (NEAR Intents, Zama, Shielded Labs × NoirWallet, AnomaPay,
  Nym), $5,000 × 2 (Flap, Four.meme), $2,500 × 2 (Privacy Pools, Hinkal).
- **Every submission must include four links:** project codebase (public
  repo), app website (hosted demo), X post introducing the product, and a
  video pitch — plus any track-specific requirements.
- **Real sponsor-tech integration required.** A mockup or slideware entry
  does not qualify; the demo must actually use the track's technology.
- **AnomaPay track ("Onchain Privacy Made Easy", $10,000):** build an app
  that makes onchain privacy easy; LLM-assisted and educational projects
  are explicitly accepted; suggested ideas include private payouts for
  businesses/communities — exactly GajiHening's lane.
- Judging ends 22 Jan 2027 23:59 UTC; finalist demos/winners after that
  (exact date TBA).
- Our fences: no mainnet funds, no wallet connect/sign/deposit in the demo
  by default, no real names or wallet addresses in public artifacts —
  builder identity is **bounty hunter / punkhood10000** everywhere.

## 2. Required developer resources

| Resource | Status for our team |
|---|---|
| HackQuest account + team | ✅ Registered, team punkhood10000, profile complete (bio, location, GitHub, X, readme, experience), GitHub @nikploknoklay connected for Developer Activity |
| Node.js ≥ 22, npm | ✅ Verified locally (Node 24) |
| AnomaPay SDK `@anomaorg/anoma-app-sdk` 2.0.1 | ✅ Installed, verified: initSdk, keyring, Pay Address generate/validate/decode |
| Anoma docs | https://docs.anoma.net/build-simple-app |
| Anoma Pay backend/indexer/Envio credentials (Heliax) | ⏳ Request emailed to hello@heliax.dev 26 Dec 2026 00:44 WITA, awaiting reply — the one external blocker for end-to-end shielded sends |
| Three.js (flow visualization) | ✅ In the demo |
| Public GitHub repo | ⏳ Package ready; builder creates the empty public repo, agent fills it |
| Free demo hosting | GitHub Pages (workflow included) / Vercel / Netlify — see `docs/HOSTING.md` |
| X account for launch post | @punkhood10000, draft in `docs/X-POST-DRAFT.md` |
| Video pitch 60–90 s | Script in `docs/VIDEO-PITCH-SCRIPT.md` |

## 3. Project ideas (and why GajiHening)

- **Chosen: GajiHening — private batch payroll & bounty payouts for
  Indonesian freelancers (AnomaPay, $10k).** CSV/manual batch builder,
  Pay Address validation, public-vs-shielded preview, Three.js flow
  visualization, payout manifest export, bilingual EN/ID UI. Differentiator
  vs visible competitors (SignalX Private Pay, SilentGrant): *batch*
  payroll with recurring schedules for a concrete local audience.
- Alternatives considered: Four.meme / Flap private token launches ($5k,
  smaller pool, launchpad mechanics less aligned with our skills); Zama FHE
  confidential payroll ($10k, ambitious, higher technical risk); Nym /
  Shielded Labs ZEC (network/Zcash infra, poor fit). AnomaPay has the best
  risk/reward: official SDK already verified in our demo, educational
  projects accepted.
- Honest scope: keyring + Pay Address layer is real and local today;
  mint → shielded transfer → burn plugs in when Heliax credentials arrive.
  We never fake the shielded send.

## 4. Seven-day preparation plan (based on our HackQuest journey)

Journey so far: registered 26 Dec, profile completed + GitHub connected,
demo MVP built and SDK-verified, Heliax credential request sent — all on
day 0. The plan front-loads everything that does not depend on Heliax.

| Day | Date (WITA) | Work | Done when |
|---|---|---|---|
| 1 | 26 Dec | Verify SDK demo; polish UI; expand tests; repo package; hosting options; X/video drafts; submission checklist | Build + tests green, docs complete ✅ (this guide) |
| 2 | 27 Dec | Create public repo (builder 1 step), push package, enable GitHub Pages; follow up Heliax if no reply | Repo + demo URL live |
| 3 | 28 Dec | Wire mint/transfer/burn behind adapter if credentials arrived; otherwise deepen local features (manifest import, address book) | Shielded flow or fallback demo rehearsed |
| 4 | 29 Dec | Record 60–90 s video pitch; finalize X post with demo link | Video file + post draft final |
| 5 | 30 Dec | Fill HackQuest project page (description, track, links); publish X post | 4 submission links exist |
| 6 | 31 Dec | Dry-run submission review: links open, demo loads, README accurate, no private data | Checklist all green |
| 7 | 1 Jan | **Submit early** on HackQuest; remaining days to 14 Jan = buffer for Heliax integration + polish, update submission if improved | Submitted ≥ 13 days before deadline |

Buffer rule: anything blocked by Heliax never blocks submission — the
honest-limits README and local SDK demo are submittable as-is; credentials
only upgrade the entry.
