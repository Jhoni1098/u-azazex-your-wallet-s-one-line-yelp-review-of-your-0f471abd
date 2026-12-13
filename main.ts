// One-line Yelp review from a tired wallet rating its owner.
// Draft candidates considered:
// 1. Exhausted wallet here, owner does impulse buys at night...
// 2. Tired wallet, honest review: impulse buy habit is brutal...
// 3. Wouldn't recommend this human: 2am impulse buys...
// Sharpened: star-rating opener, wallet-only receipts, tired-but-loyal closer.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "★★★☆☆ Tired wallet, honest Yelp: owner taps me for 2am impulse buys, funds a meditation subscription never opened since March, then round-up savings quietly rescue us. Loyal, barely.";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
if (line.includes("\n") || line.includes("\r")) throw new Error("must be single line");
if (line.length > 199) throw new Error(`too long: ${line.length}`);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
const back = readFileSync(out, "utf8").trimEnd();
if (back !== line) throw new Error("read-back mismatch");
console.log(`wrote ${line.length} chars to ${out}`);
console.log(line);
