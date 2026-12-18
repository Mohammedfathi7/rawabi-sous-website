# Hostinger deployment — روابي سوس

This site is a **Next.js 14 App Router** application with a **server-side** consultation API (`/api/consult`) that sends email through Nodemailer. It must run as a **Node.js web app**, not as a static/PHP site.

This document prepares the project for Hostinger. It does **not** mean the site is already deployed.

## Required Hostinger plan

Managed **Node.js web apps** are available on:

- Business Web Hosting (also listed as Business / Unlimited)
- Cloud Startup
- Cloud Professional
- Cloud Enterprise
- Cloud Enterprise Plus

**Not sufficient:** Premium / shared plans without Node.js web apps, WordPress-only hosting, Hostinger Website Builder, or uploading the project into `public_html` as static files.

If the hPanel **Websites → Add Website** screen does not offer **Node.js web app** / **Web App**, upgrade the plan before continuing.

VPS plans can run Next.js, but that is a manual Node + reverse-proxy setup, not the managed flow documented here.

Official references:

- [How to add a Node.js web app](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)
- [Next.js on Hostinger](https://docs.hostinger.com/node.js/overview-1/next)
- [Creating a Node.js app](https://docs.hostinger.com/node.js/creating-an-app)

## Required Node.js version

- **Node.js 20 or newer** (Hostinger currently supports 18, 20, 22, 24)
- This project declares `"engines": { "node": ">=20" }` in `package.json`
- In hPanel, select **Node.js 20** (LTS) or **22** (current Hostinger default LTS)

Next.js 14.2 works on Node 20. Do not pick a version older than 18; Hostinger Next.js server mode requires Node 20+.

## Why this cannot be a static website

`/api/consult` is a Node.js Route Handler (`export const runtime = "nodejs"`). It:

1. Validates the form payload
2. Optionally appends a record to disk
3. Sends email with Nodemailer using SMTP environment variables

Static export (`output: "export"`) would remove that API. Hostinger’s Next.js preset always builds in **server mode** with standalone output; do not convert this project to static files.

## Production commands (local)

```bash
npm install
npm run build
npm start
```

- **Build:** `npm run build` → `next build`
- **Start:** `npm start` → `next start`

`next.config.mjs` sets `output: "standalone"` (object export, not a function). Hostinger also injects standalone output before its own build.

## Hostinger deployment method

**Method:** managed **Node.js Web App** with application type **`next`**, deployed from Git (recommended) or a zip upload.

Hostinger installs dependencies, runs the build, then starts Next’s **standalone** server for you. The **Entry file** field is ignored for Next.js.

### Recommended: GitHub or GitLab

1. Create a Git repository for this project (GitHub or GitLab).
2. Confirm `.env`, `.env.local`, and other secret files are **not** in the repo. Use `.env.example` only.
3. In hPanel: **Websites → Add Website → Node.js web app**.
4. Choose **Import Git repository** and connect GitHub or GitLab.
5. Select this repository and the production branch.
6. Review auto-detected settings and set:

| Field | Value |
|---|---|
| Application type | `next` |
| Node.js version | `20` (or `22`) |
| Build script | `build` |
| Output directory | `.next` |
| Entry file | leave empty |
| Root directory | repository root (this folder) |

7. Add environment variables (see below) **before** the first production build if you rely on `NEXT_PUBLIC_*` values.
8. Click **Deploy**.
9. After a successful build, open the temporary Hostinger URL and confirm the site loads.

Do not upload the site into `public_html` as HTML. Do not choose a static frontend app type.

### Alternative: zip upload

If you cannot use Git:

1. From the project root, create a zip that includes source files (`app`, `components`, `lib`, `public` if present, `package.json`, `package-lock.json`, `next.config.mjs`, Tailwind/PostCSS/TypeScript configs).
2. Exclude `node_modules`, `.next`, `.env`, `.env.local`, and `data/*.jsonl`.
3. In hPanel: **Websites → Add Website → Node.js web app → Upload**.
4. Use the same build settings as the Git flow.

### Files Hostinger needs from the repo

Required:

- `package.json` / `package-lock.json`
- `next.config.mjs` (plain object export)
- `app/` (pages + `app/api/consult/route.ts`)
- `components/`, `lib/`
- `tailwind.config.ts` (or `.js`), `postcss.config.js`, `tsconfig.json`
- `app/globals.css` and other app assets

Do **not** upload:

- `node_modules/`
- `.next/`
- `.env` / `.env.local` (secrets go in hPanel)
- `data/*.jsonl` (generated consultation records)

## Environment variables

Set these in Hostinger, **not** in committed files.

### Where to configure them

- **During first deploy:** Review build settings → **Set environment variables**
- **After deploy:** Website Dashboard → **Environment variables** (sidebar)

You can add keys one by one or use **Import .env**. Saving changes **redeploys** the app.

Do not put SMTP secrets in the Git repository. Do not prefix SMTP keys with `NEXT_PUBLIC_` (that would expose them to the browser).

### Required production values

```env
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=B2B@rosos.org
SMTP_PASSWORD=
CONSULT_TO_EMAIL=B2B@rosos.org
```

Leave `SMTP_PASSWORD` empty in Git. Enter the real mailbox password only in hPanel.

Optional:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=966571107827
NEXT_PUBLIC_GTM_ID=GTM-NLKWCH3L
CONSULT_STORE_PATH=
```

| Variable | Client-visible? | Notes |
|---|---|---|
| `SMTP_HOST` | No | Hostinger mail: `smtp.hostinger.com` |
| `SMTP_PORT` | No | `465` with SSL |
| `SMTP_SECURE` | No | Must be the string `true` for port 465 |
| `SMTP_USER` | No | Full mailbox address |
| `SMTP_PASSWORD` | No | Mailbox password; never commit |
| `CONSULT_TO_EMAIL` | No | Inbox that receives consultation requests |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Yes | Digits only; baked in at **build** time |
| `NEXT_PUBLIC_GTM_ID` | Yes | `GTM-NLKWCH3L`. Installed once in `<head>`. Baked in at **build** time, so changing it in hPanel requires a redeploy. Consent Mode still denies analytics and ads until the visitor chooses. |
| `CONSULT_STORE_PATH` | No | Optional file path for JSONL copies of submissions |

If `SMTP_HOST`, `SMTP_USER`, or `SMTP_PASSWORD` is missing, `/api/consult` returns **503** (`not_configured`). If SMTP is set but sending fails, it returns **502** (`send_failed`).

## Domain and HTTPS

1. Deploy the Node.js app first (temporary Hostinger domain is fine).
2. In the Websites list or the app dashboard, click **Connect domain**.
3. Enter the production domain (for example `rosos.org` or `www.rosos.org`).
4. Point DNS to Hostinger:
   - Hostinger nameservers, or
   - A records to the hosting IP shown in hPanel
5. Point both apex and `www` if you use both.
6. Wait for DNS (often minutes, up to 24 hours).
7. Hostinger installs a free SSL certificate automatically after the domain points here.
8. If HTTPS is not active: Website Dashboard → **Security → SSL → Install SSL**, then enable **Force HTTPS**.
9. If Cloudflare is in front, set Cloudflare SSL mode to **Full**.

Node.js apps are created as a **new website**. An existing WordPress/PHP site on the same domain cannot be “converted in place”; remove or reassign that website first if the domain is already attached to PHP hosting.

## Test the consultation form after deploy

1. Confirm the homepage, `/services`, `/guarantee`, and `/contact` load over HTTPS with Arabic RTL.
2. Open `/contact` and submit a real test with a valid mobile number.
3. Check the Network tab: `POST /api/consult` should return **200** `{ "ok": true }`.
4. Confirm an email arrives at `CONSULT_TO_EMAIL` from `SMTP_USER`.
5. Check Hostinger **Runtime logs** if the request fails.
6. Optional: if `CONSULT_STORE_PATH` or the default `data/consult-submissions.jsonl` is writable, a JSONL line is appended. Email is still the primary channel.

Suggested payload shape (same as the form):

```json
{
  "business": "شركة تجريبية",
  "contact": "اسم المسؤول",
  "contactRepresentativeName": "",
  "mobile": "+9665XXXXXXXX",
  "service": "<one of the form option values>"
}
```

## Common errors

### Node.js web app option is missing

The current Hostinger plan does not include Node.js web apps. Upgrade to Business or Cloud.

### Build: “Next.js build produced no standalone server”

- `next.config.mjs` must export a **plain object**, not a function.
- Application type must be `next`.
- Output directory must be `.next`.
- Node version must be 20+.

### 403 after deploy

Hostinger regenerates routing on deploy. Redeploy the app instead of editing `public_html` by hand. Files under `hbuilds/` and `public_html` are overwritten on each deploy.

### Site is static HTML / API 404

The site was uploaded as files into `public_html` or created as a static frontend app. Recreate it as a **Node.js web app** with type `next`.

### Consultation form returns 503

SMTP variables are missing or empty in hPanel. Add them and save (this triggers a redeploy).

### Consultation form returns 502

SMTP credentials, port, or `SMTP_SECURE` are wrong, or Hostinger is blocking outbound SMTP.

- Port **465** requires `SMTP_SECURE=true`
- Port **587** requires `SMTP_SECURE=false` (STARTTLS)
- User must be the full email address
- Confirm the mailbox exists in Hostinger Email

### Email not received but API returns 200

Check spam, confirm `CONSULT_TO_EMAIL`, and verify the mailbox in Hostinger Webmail.

### WhatsApp number is wrong on the live site

`NEXT_PUBLIC_WHATSAPP_NUMBER` is read at **build** time. Set it in hPanel, then **redeploy**.

### Local `npm start` works, Hostinger does not

- Confirm application type `next` and output `.next`
- Do not hardcode port `3000`; Hostinger binds the port for the standalone server
- Check runtime logs for missing modules or env vars

### Secrets in Git

If `.env` with `SMTP_PASSWORD` was ever pushed, rotate the mailbox password in Hostinger Email, then store the new password only in hPanel environment variables.

## What this preparation does not do

- It does not deploy the website for you.
- It does not change pages, Arabic copy, RTL, animations, slogan, company information, or commercial registration number `7055304104`.
- It does not convert the app to static export.
