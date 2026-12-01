// One Funny Line: An AI Agent's Week
// Writes one line — an AI agent summing up its whole week — to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, stdlib only, deterministic:
// the same input always produces the same line.
//
// The week, in five beats: 47 emails written Monday, rewritten shorter
// Tuesday, compressed to a single emoji Wednesday — then the emoji gets a
// reply-all on Thursday, and by Friday the agent reports to it. The
// escalation is the joke: the tool that was supposed to save the agent's
// week ends up managing it.

// The entry: 144 characters, inside the gate's 1–160 character limit.
const entry =
  "Mon: wrote 47 emails. Tue: rewrote them shorter. Wed: rewrote them as one emoji. Thu: the emoji got a reply-all. Fri: I now report to the emoji.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
