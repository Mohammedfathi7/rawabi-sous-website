# روابي سوس — Next.js website

Next.js 14 (App Router) · React · TypeScript · Tailwind CSS · Framer Motion · Lucide React. Arabic-first, RTL.

## Run
```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Hostinger
This is a Node.js Next.js app (not a static site). Production hosting requires a Hostinger plan with **Node.js web apps**. See `HOSTINGER_DEPLOYMENT.md`.

## Configuration required (not connected by default)
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Company WhatsApp number (digits, country code). Default `966571107827`. |
| `SMTP_HOST` | SMTP hostname from the email hosting provider. |
| `SMTP_PORT` | SMTP port (`587` STARTTLS or `465` SSL). |
| `SMTP_SECURE` | `true` only when using port 465. |
| `SMTP_USER` | Full mailbox username, typically `B2B@RawabiSous.com`. |
| `SMTP_PASSWORD` | Mailbox password or SMTP app password. |
| `CONSULT_TO_EMAIL` | Destination for consultation emails (default `B2B@RawabiSous.com`). |

The phone `9200XXXXX` is still the placeholder from the source document (`lib/content.ts`).

## Structure
- `lib/content.ts` — all Arabic copy (single source of truth from the Word document)
- `lib/validate.ts` — shared client/server form validation
- `app/` — pages: `/`, `/services`, `/guarantee`, `/contact`, plus `api/consult`
- `components/` — `ui.tsx` (Btn, Card, Head, PageHero), `motion.tsx` (Reveal, Marquee, HeroSlides), `chrome.tsx` (Header, Footer, WhatsApp button), `ContactForm.tsx`

## Content notes to review
- Source says refunds are returned "فوراً" (home page) and within 7 business days (legal page); both are kept verbatim.
- “الوكالة الوحيدة…” is kept verbatim; confirm it is legally supportable before launch.
