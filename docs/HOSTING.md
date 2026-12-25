# Hosting the GajiHening demo (free options)

The demo is a static Vite build (`dist/`), relative base (`base: "./"`), so
it works under a sub-path or a root domain. No server, no env vars, no
wallet connection.

## Option A — GitHub Pages (recommended, zero new accounts)

Uses the same GitHub account as the repo (@nikploknoklay). Workflow already
included: `.github/workflows/deploy-pages.yml` (install → test → build →
deploy on every push to `main`).

Steps after the repo exists and code is pushed:
1. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or Actions tab → "Deploy demo to GitHub Pages" → Run workflow).
3. Demo URL: `https://nikploknoklay.github.io/gajihening-anomapay/`
   (repo name decides the path; relative base makes it work either way).

## Option B — Vercel (free Hobby)

Needs a Vercel account (sign in with GitHub). Import the repo, framework
preset **Vite**, build `npm run build`, output `dist`. Deploys on push.
URL: `https://<project>.vercel.app`.

## Option C — Netlify (free)

Needs a Netlify account (sign in with GitHub). "Add new site → Import an
existing project", build `npm run build`, publish directory `dist`.
URL: `https://<site>.netlify.app`.

## Decision

GitHub Pages: no new account, no card, same identity as the codebase link,
and the workflow is already in the repo package. Vercel/Netlify only if a
root-domain URL is wanted later. Deploy happens after the builder creates
the empty public repo — nothing to deploy to before that.
