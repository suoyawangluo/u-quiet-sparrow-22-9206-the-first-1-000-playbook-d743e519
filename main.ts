import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Day 1, start now: pick one trade in one city (say plumbers). Your agent lists 120 firms on Google Maps with no website/booking, then builds live demo pages for the best 30: name, click-to-call, services, area, booking form. Cost $0: free hosting, the agent you have.

Days 2-3: you call/walk in; agent writes scripts and follow-ups. Show the demo: "Live today for $260, paid by card link before handover; domain extra at cost." Message the other 90 where allowed. Expect rejection: 120 contacts -> ~12 replies -> ~6 talks.

Days 3-7: close 4 x $260 = $1,040; card fees (~2.9%+30c each, ~$31) leave ~$1,009, landing in days, not net-30. Agent finishes each site from its demo in <1 hour; you verify facts, add hours, map and a review-request text. No fake reviews or ranking promises.

Only 2 closed by Day 5? Agent demos a second trade; repeat calls. The demo is the pitch: nobody pays for vapour.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
