import * as fs from "node:fs";
import * as path from "node:path";

// Christmas Day Bitcoin call — final version.
// Anchored on the 7 December 2026 spot price near $47,300: a sharp
// capitulation to $40,800, a 17% rebound, and three named drivers
// (ETF flows, post-halving supply, December FOMC liquidity).
const entry =
  "Bitcoin trades near $47,300 on 7 December 2026, up 17% from Saturday's $40,800 low, its weakest since January 2024, yet still down 37% in a month. This is a capitulation bounce, not a new trend. Three drivers decide Christmas: (1) spot ETF flows: renewed inflows confirm dip-buying, persistent outflows cap rallies; (2) supply: post-halving issuance is only about 450 BTC a day and exchange balances are thin, so modest demand moves price fast; (3) macro liquidity: a dovish December FOMC lifts risk assets into thin holiday books. Sellers look exhausted, but volatility stays high. Call: Bitcoin at $52,000 on Christmas Day 2026, range $44,000-$58,000, confidence 55%. I am wrong if outflows persist and $40,800 breaks.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
