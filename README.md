# Stellar Pay — White Belt dApp

**Live Demo → [stellar-level1.vercel.app](https://stellar-level1.vercel.app)**

A beginner-friendly Stellar payment dApp that lets you connect your Freighter wallet
and send XLM on the **Stellar Testnet** in seconds.

---

## Why this matters

Getting started with a new blockchain can feel overwhelming. Stellar Pay removes that
friction: install one browser extension, switch to Testnet, fund a free account, and
you're making your first on-chain payment in under two minutes. It's an easy onboarding
tool that shows the full Stellar payment lifecycle — wallet connection, balance check,
transaction building, signing, and submission — in a single minimal UI. Perfect for
developers exploring the Stellar ecosystem.

---

## Setup & Local Run

### 1. Install the Freighter Wallet extension

Visit [freighter.app](https://freighter.app) and install the browser extension for
Chrome or Firefox. Create or import a wallet, then **switch to Testnet**:

> Freighter → Settings → Network → Select **Test SDF Network / TESTNET**

### 2. Fund your Testnet account (free)

Go to [friendbot.stellar.org](https://friendbot.stellar.org) and paste your Testnet
public key to receive 10,000 XLM test funds instantly.

### 3. Clone and run locally

```bash
git clone https://github.com/YOUR_USERNAME/stellar-level1.git
cd stellar-level1
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Screenshots

### 1. Wallet Connected & Balance Displayed
Freighter connected successfully — public key shown in the UI alongside the live XLM balance fetched from Horizon Testnet.

![Wallet connected and balance displayed](screenshots/wallet-connected.png)

### 2. Testnet Wallet Funded
Freighter showing 10,000 XLM after funding via Friendbot — confirming the account is active on Testnet.

![Freighter wallet funded with 10,000 XLM](screenshots/funded-wallet.png)

### 3. Successful Testnet Transaction
Payment submitted and confirmed — the app displays the transaction hash with a link to the explorer.

![Successful payment with transaction hash](screenshots/transaction-success.png)

### 4. Transaction Confirmed on Stellar Expert
The same transaction hash verified on [stellar.expert](https://stellar.expert/explorer/testnet), showing full on-chain details.

![Transaction confirmed on stellar.expert](screenshots/stellar-expert.png)

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Follow the prompts (select the project root, framework = Vite). Vercel detects Vite
automatically.

---

## Deploy to Netlify

```bash
npm run build
# Drag-and-drop the `dist/` folder at app.netlify.com/drop
```

Or connect your GitHub repo in the Netlify dashboard and set:
- Build command: `npm run build`
- Publish directory: `dist`

---

## Git & GitHub

```bash
git init
git add .
git commit -m "feat: Stellar Pay White Belt dApp"
git remote add origin https://github.com/YOUR_USERNAME/stellar-level1.git
git push -u origin master
```

---

## File Overview

| File | Purpose |
|------|---------|
| `src/App.jsx` | Root component; owns wallet + balance state, renders sections |
| `src/components/WalletSection.jsx` | Freighter connect/disconnect, missing-extension detection |
| `src/components/BalanceSection.jsx` | XLM balance fetch from Horizon + Refresh button |
| `src/components/PaymentForm.jsx` | Build, sign, and submit an XLM payment transaction |
| `src/App.css` | All app styles (dark theme, cards, alerts, form) |
| `src/index.css` | CSS variables + global reset |
| `vite.config.js` | Vite config with Node polyfills for stellar-sdk |

---

## Tech Stack

- **Vite + React** — fast dev tooling
- **@stellar/freighter-api** — wallet connection & transaction signing
- **@stellar/stellar-sdk** — account loading, transaction building, Horizon submission
- **Stellar Testnet / Horizon** — `https://horizon-testnet.stellar.org`

---

*Rise In "Stellar Journey to Mastery" — Level 1 White Belt submission.*
