# Inkorgsro

AI som besvarar info@ åt svenska småföretag. På svenska. I din ton.

This is the public-facing landing page for the Inkorgsro venture. The product itself is an AI-driven email triage service that drafts Swedish replies in the customer's tone.

## Stack
- Next.js 16 (App Router) + React 19
- Plain CSS, no Tailwind
- Lead capture via `/api/lead` → persisted as issues in the private `inkorgsro-leads` repo

## Local dev
```bash
npm install
npm run dev
```

## Lead inbox
```bash
gh issue list -R Danrozen87/inkorgsro-leads --label lead
```
