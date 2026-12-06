// Entry for make.fun: "ETH Tomorrow: Sharpest Price Call Wins $3"
// Writes one short ETH forecast (price call + thesis + invalidation level)
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "ETH $1,480 by tomorrow: it bounced 11% off the $1,263 low as BTC reclaimed $45,000, and shorts are still covering into thin weekend liquidity \u2014 momentum carries it to the $1,450\u20131,500 supply zone first. Wrong if ETH closes the day back below $1,350.";

// Gate: the forecast must be 1-600 characters and not whitespace-only.
if (LINE.length < 1 || LINE.length > 600 || LINE.trim().length === 0) {
  throw new Error(`forecast must be 1-600 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
