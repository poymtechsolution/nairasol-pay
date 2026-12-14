# NairaSol Pay

**Price in naira. Get paid in Solana tokens.**

NairaSol Pay is a consumer payment app for Nigerian merchants and creators. A merchant prices goods and services in naira (₦) — the way they already think — and the customer pays with SOL, USDC, BONK, JUP or WIF. The app quotes the live CoinGecko rate, checks the token's real Solana pool liquidity before the merchant accepts it, and generates a Solana Pay QR code plus a WhatsApp-ready invoice link.

Built for the **Long Tail: a CoinGecko API Hackathon on Solana** (Consumer Apps track) by POYMTECHSolution, Ilorin, Nigeria.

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

- Merchant dashboard with invoice history and naira totals
- USDC settlement guidance and off-ramp education for merchants
- More tokens and tokenized assets, priced in ₦
- Yoruba and Hausa language options for wider Nigerian adoption
- Telegram mini-app version for crypto communities

## Safety

NairaSol Pay never holds funds, keys or seed phrases. It is not financial advice; token prices move and quotes should be re-checked before paying. Merchants should prefer deep-liquidity tokens (USDC, SOL) for everyday sales.

## License

MIT
