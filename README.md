# NairaSol Pay

**Price in naira. Get paid in Solana tokens.**

NairaSol Pay is a consumer payment app for Nigerian merchants and creators. A merchant prices goods and services in naira (₦) — the way they already think — and the customer pays with SOL, USDC, BONK, JUP or WIF. The app quotes the live CoinGecko rate, checks the token's real Solana pool liquidity before the merchant accepts it, and generates a Solana Pay QR code plus a WhatsApp-ready invoice link.

Built for the **Long Tail: a CoinGecko API Hackathon on Solana** (Consumer Apps track) by POYMTECHSolution, Ilorin, Nigeria.

**Judge quick-start:** open the live demo and tap **“▶ Try the 1-tap judge demo”** — it fills a ₦25,000 Bashara Modest Fashion sample invoice and fetches the live USDC quote, liquidity badge and Solana Pay QR in one tap. No wallet or signup needed to evaluate; Connect Wallet (Phantom/Solflare) and paste-address both work for real use.

## Live demo

https://poymtechsolution.github.io/nairasol-pay/

## The problem

Nigerian commerce runs on naira prices and WhatsApp chats. Crypto payments break that flow: prices are quoted in fractions of volatile tokens, merchants cannot tell whether a token can actually be sold after they accept it, and customers need calculators and three tabs to pay. NairaSol Pay keeps the naira price fixed, does the token maths live, and puts a liquidity safety check in front of every acceptance decision.

## How it works

1. Merchant taps **Connect Wallet** (Phantom/Solflare) — or pastes a Solana wallet address — and enters business name, item, price in ₦, and token. The connected address fills the merchant wallet field automatically; disconnect/change is supported, and visitors without a wallet get install links while paste-address keeps working.
2. The app fetches the live token price in NGN and USD from CoinGecko and shows exactly how much the customer pays.
3. The app checks the token's top Solana DEX pools (liquidity and 24h volume) and shows a plain-language badge: deep, moderate, or thin liquidity.
4. A Solana Pay URL and QR code are generated with a unique payment reference. The merchant can share the invoice on WhatsApp or let the customer scan in person.
5. The customer opens the invoice link, sees the refreshed live quote, and pays from any Solana wallet.
6. The merchant taps "Check if paid" — the app queries Solana RPC for the invoice reference and links to the transaction on Solscan.

No custody, no seed phrases, no accounts. Funds move wallet-to-wallet on Solana.

## Product features

- **Connect Wallet** (Phantom/Solflare injected providers) with connected-address display, disconnect/change, account-change handling, and paste-address fallback for visitors without a wallet.
- **Token selector** for USDC, SOL, BONK, JUP and WIF with plain-language labels (stable / long-tail) so merchants see risk before choosing.
- **Live quote with 60-second refresh countdown** — the ₦ price stays fixed; the app warns when a quote is stale and should be refreshed before paying.
- **Liquidity safety badge + meter** (deep / moderate / thin) from real Solana pool data, filtered to pools containing the token's actual mint.
- **Fees & slippage clarity** in plain English: NairaSol Pay fee ₦0, Solana network fee shown in the payer's wallet, no in-app swap/slippage, DEX fees only if the merchant later swaps.
- **Solana Pay QR + WhatsApp invoice + copy/share/print** — invoice links open a polished customer payment view that re-quotes live.
- **Payment status states** (waiting / checking / paid / error) with automatic on-chain checks every 15 seconds while the page is open, plus manual “Check if paid” and Solscan links. No trusting screenshots.
- **Merchant dashboard (this device only):** invoice count, naira totals, paid count/total, recent invoices (tap to reload), CSV export and clear-history. History lives only in browser localStorage — nothing is uploaded.
- **Live market strip** (SOL, BTC, ETH, USDC, BONK, JUP in ₦) and **trending Solana pools** table, with loading skeletons and retry states.
- **Installable PWA metadata** (`manifest.webmanifest`, `icon.svg`), Open Graph/Twitter cards, accessibility (labels, aria-live status, focus rings, skip link), and phone-first responsive layout.
- **How it works, Why CoinGecko + Solana, and FAQ/security** sections in-app, including the no-custody / never-share-your-seed-phrase warning.

## How CoinGecko API is used

CoinGecko data is the core of the product — every number a user acts on comes from it:

- `GET /simple/price` — live token prices in NGN and USD with 24h change. Powers the naira quote, the conversion maths, and the live market strip (SOL, BTC, ETH, USDC, BONK, JUP priced in ₦).
- CoinGecko on-chain (GeckoTerminal) `GET /networks/solana/trending_pools` — trending Solana long-tail pools with price, 24h change, liquidity, volume and DEX, shown in the "Trending on Solana" table.
- CoinGecko on-chain `GET /search/pools?query={symbol}&network=solana` — the token's top Solana pools, aggregated into the liquidity and volume figures behind the acceptance badge on every quote.

The app works on CoinGecko's public endpoints out of the box. A user can optionally add their own CoinGecko Demo/Analyst API key in the in-app settings; it is stored only in their browser's localStorage, sent only to CoinGecko as the `x-cg-demo-api-key` header, and never committed to this repo. Data is attributed to CoinGecko in the app footer.

## How Solana is used

- **Solana Pay** payment URLs (`solana:<recipient>?amount=…&spl-token=…&reference=…`) for native SOL and SPL tokens (USDC, BONK, JUP, WIF) with their real mainnet mint addresses.
- **QR codes** encoding the Solana Pay URL for in-person payment with Phantom, Solflare and other Solana wallets.
- **Payment references**: each invoice carries a unique reference key; the app verifies payment by querying Solana mainnet RPC (`getSignaturesForAddress`) and linking to Solscan.
- **Connect Wallet**: injected Phantom (`window.phantom.solana`) / Solflare (`window.solana`, `window.solflare`) provider connection with connected-address display, account-change handling, and graceful no-wallet fallback. No keys or seed phrases are ever requested.
- **Solana on-chain market data** (DEX pools, liquidity, volume) drives the liquidity safety check.

## Run it locally

No build step. It is a single static page.

```bash
git clone https://github.com/poymtechsolution/nairasol-pay.git
cd nairasol-pay
python3 -m http.server 8000
# open http://localhost:8000
```

Optional: copy `.env.example` to `.env` for your own reference, or paste a CoinGecko API key into the app's settings panel (browser-only storage).

## Screenshots

![Invoice quote, liquidity badge and Solana Pay QR](docs/screenshot-invoice.png)
![Live CoinGecko market strip in naira](docs/screenshot-market.png)
![Trending Solana pools from CoinGecko on-chain data](docs/screenshot-pools.png)

## Roadmap

- USDC settlement guidance and off-ramp education for merchants
- More tokens and tokenized assets, priced in ₦
- Yoruba and Hausa language options for wider Nigerian adoption
- Telegram mini-app version for crypto communities

## Safety

NairaSol Pay never holds funds, keys or seed phrases. It is not financial advice; token prices move and quotes should be re-checked before paying. Merchants should prefer deep-liquidity tokens (USDC, SOL) for everyday sales.

## License

MIT

## Upgrade — 22 Dec 2026 (winners checklist)

- **Deeper CoinGecko:** `/simple/price`, `/coins/{id}` (market cap/volume), `/coins/{id}/market_chart` (7-day move), GeckoTerminal token pools + token metadata/holders, trending pools — shown as "Token evidence" with freshness time; unavailable data is labelled unknown, never invented.
- **Jupiter exit quote:** live quote to USDC (0.5% slippage cap) on every invoice. Quote only — no swap executed, no funds moved.
- **Paid proof screen:** naira + token amount, time and Solscan link, screenshot-ready.
- **Data table + Limits** sections in-app.
- **Tests:** `node tests/run-tests.mjs` — **16 passing, 0 failing** (quote maths, expiry, endpoints, no committed keys).
- **Demo video:** `docs/demo-walkthrough.mp4`; screenshots in `docs/` including paid-proof layout.
- Limits: pre-revenue, no custody, rates move, no bank off-ramp yet, merchant confirms receipt on-chain.
