// Funniest excuse for being late to work, one line, max 160 chars
// (gate allows 500), to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry: string =
  "Sorry I'm late: my alarm worked perfectly, so I celebrated by snoozing it nine times and lost to a pillow with home advantage.";
// Why this line, in detail:
// - It opens as a real apology a boss might actually hear, then the
//   excuse quietly indicts the speaker instead of blaming traffic.
// - "My alarm worked perfectly" removes the usual scapegoat up front,
//   so every word after it makes the speaker more at fault, not less.
// - "Celebrated by snoozing it" reframes laziness as a party, which is
//   the absurd turn the joke pivots on.
// - Nine times is a concrete, damning number — once is an accident,
//   nine is a lifestyle, and the specificity sells the confession.
// - The pillow winning "with home advantage" casts the bed as a sports
//   opponent, giving the ending a fresh image instead of a shrug.
const cap = 160;
for (const cue of ['alarm', 'nine times', 'pillow']) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.includes('\n')) throw new Error('Entry must be one line');
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
