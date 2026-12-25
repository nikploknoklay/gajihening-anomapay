# HackQuest submission checklist — GajiHening

Deadline: **15 Jan 2027 23:59 UTC** (16 Jan 07:59 WITA). Internal submit
target: **1 Jan 2027**, buffer to 14 Jan. Status as of 26 Dec 2026.

## Four required links

- [ ] **1. Project codebase** — package ready (README, MIT LICENSE,
  .gitignore, Pages workflow, clean tree, no real names/wallets).
  Blocked on: builder creates empty public repo `gajihening-anomapay`
  under @nikploknoklay (1 step, see below), agent pushes the package.
- [ ] **2. App website (hosted demo)** — build verified, relative base,
  GitHub Pages workflow included (`docs/HOSTING.md`). Blocked on repo;
  then Settings → Pages → Source: GitHub Actions.
  Expected URL: https://nikploknoklay.github.io/gajihening-anomapay/
- [ ] **3. X post introducing the product** — draft ready
  (`docs/X-POST-DRAFT.md`). Post from @punkhood10000 only after links
  1–2 are live; verify official Anoma handle first.
- [ ] **4. Video pitch** — 60–90 s English script ready
  (`docs/VIDEO-PITCH-SCRIPT.md`). Record after hosted demo is live.

## Track & project page

- [x] Registered on HackQuest, team punkhood10000, profile complete,
  GitHub connected.
- [ ] Select AnomaPay track on the project page; paste description from
  README (problem, solution, honest limits).
- [ ] Real SDK integration demonstrable: keyring + Pay Address
  generate/validate/decode ✅ verified; mint/transfer/burn pending
  Heliax credentials (requested 26 Dec, awaiting reply).
- [ ] Final dry run: all four links open publicly, demo loads, no private
  data anywhere, then submit.

## Builder's one step (repo)

Create an **empty public** repository named **`gajihening-anomapay`** at
https://github.com/new — no README, no .gitignore, no license (the package
already contains them), then say "done" and the agent pushes everything
and enables Pages.
