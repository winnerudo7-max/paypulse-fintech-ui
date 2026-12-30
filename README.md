# PayPulse — Modern Fintech UI (PalmPay-Inspired Demo)

A responsive, modern fintech web application inspired by PalmPay, built for **educational and portfolio demonstration purposes**.

> **Disclaimer:** Unofficial demo/portfolio project. Not affiliated with PalmPay. All balances, transfers, savings projections, and bill previews run client-side with mock data—no real credentials or payment details are collected.

## Live Demo

- **GitHub Pages:** `https://<your-github-username>.github.io/palmpay-style-fintech-ui/`

## Features

- **Sticky Responsive Navbar:** Quick navigation (`Personal`, `Business`, `Bills & Data`, `Savings`, `FAQ`) with mobile drawer and `Get the App` modal.
- **Interactive Mobile Wallet Mockup:** Mock Naira (`₦`) balance with hide/show toggle, interactive quick actions (`Send`, `Airtime`, `Data`, `Bills`) that simulate payments and update transaction history in real time.
- **Core Services Grid:** Six rounded cards covering instant transfers, bills, savings goals, cashback rewards, virtual/physical cards, and merchant POS/business accounts.
- **Savings & Cashback Estimator:** Interactive sliders for deposit amount (`₦10,000`–`₦5,000,000`) and duration (`1`–`12` months) with Flexible Vault vs. Target Lock mode.
- **Quick Bill Preview:** Interactive tabs for Airtime, Data, Electricity, and Cable TV showing fee-free (`₦0.00`) previews and estimated cashback.
- **Security & Trust + FAQ Accordion:** Clean security highlights and animated FAQ section.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Animations:** Framer Motion

## Local Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle
npm run build

# Preview production bundle locally
npm run preview
```

## GitHub Pages Deployment

1. Push this repository to GitHub with `main` as the default branch.
2. In your GitHub repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to build `dist/` with `base: '/palmpay-style-fintech-ui/'` and deploy to GitHub Pages.
