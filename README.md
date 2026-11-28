# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/panji913/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/panji913/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Black Friday deals that are actually deals. A static Black Friday & Cyber Monday 2026 deal finder with 15 real deals at Amazon, Best Buy, Target and Walmart — every price checked on the store's own page on 28 Nov 2026, 10:26 WIB, with a computed "genuinely a deal" verdict on each one.

## What it does

- **15 verified deals** across TVs, audio, gaming, Apple & computing, smart home, home & kitchen, and toys — from a $19.99 Fire TV Stick 4K to a $799.99 98" Hisense TV ($1,700 off).
- **Search + filters** by keyword, category, store and discount, with sorting by biggest % off, biggest $ saved, or lowest price — plus a "Real deals only (30%+ off)" toggle.
- **A verdict that cannot flatter a thin cut**: the REAL DEAL / GOOD DEAL / THIN DISCOUNT badge is computed from the two prices, never typed in. The Switch 2 bundle ($50 off) and the MacBook Neo ($50 off) wear THIN DISCOUNT, not a "huge saving" label.
- **A page per deal** with the full verification note, sale end date, and a direct link to the store — no affiliate or redirect links anywhere.
- **Verdict tiers** (computed from the prices): 30%+ off = REAL DEAL, 15–29% = GOOD DEAL, under 15% = THIN DISCOUNT.
- **How we verify**: a page explaining the three checks (store's own page, a second source, computed verdict) and what the finder refuses to do.
- **Offline by design**: plain static files, no network fetches, no tracking. Works on desktop and phone.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Hand in the entry (writes `app/`, `screenshots/` and `dossier.json` to `/output`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Deals (checked 28 Nov 2026, 10:26 WIB)

| Deal | Store | Sale | Was | Off |
| --- | --- | --- | --- | --- |
| Hisense 98" QD5 4K Fire TV | Best Buy | $799.99 | $2,499.99 | 68% |
| LG 65" C6 OLED evo 4K TV | Best Buy | $1,399.99 | $2,699.99 | 48% |
| Sony WH-1000XM5 headphones | Best Buy | $169.99 | $398.00 | 57% |
| Apple AirPods Pro 3 | Amazon | $149.00 | $249.00 | 40% |
| Nintendo Switch 2 + Mario Kart World | Walmart | $499.00 | $549.99 | 9% |
| Meta Quest 3S 128GB | Walmart | $297.00 | $349.99 | 15% |
| PS5 DualSense controller | Walmart | $54.00 | $74.99 | 28% |
| Samsung Galaxy S26 Ultra 256GB | Amazon | $949.99 | $1,399.99 | 32% |
| Apple iPad (A16) 11" Wi-Fi | Target | $379.99 | $449.99 | 16% |
| Apple MacBook Neo 256GB | Target | $649.99 | $699.99 | 7% |
| Apple Watch Series 12 | Target | $299.99 | $399.99 | 25% |
| Amazon Fire TV Stick 4K | Amazon | $19.99 | $59.99 | 67% |
| Dyson V9 Motorbar cordless vacuum | Target | $269.99 | $599.99 | 55% |
| KitchenAid 5.5-Qt Bowl-Lift mixer | Target | $299.99 | $499.99 | 40% |
| LEGO Technic Koenigsegg Jesko | Walmart | $24.99 | $49.99 | 50% |

Prices can change or sell out — confirm the price on the store's page before you buy. Best Buy doorbusters end Sat 28 Nov; Walmart's and Target's sales end Sun 29 Nov; Amazon's runs to Cyber Monday 30 Nov.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7q825rck&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
