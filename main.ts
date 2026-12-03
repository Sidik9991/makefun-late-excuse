// Funniest Late Excuse: One Sentence, Judged — make.fun bounty
// u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
//
// One sentence, 1-199 characters: the funniest excuse for arriving late
// to a meeting. The program holds candidate lines as data, scores each
// 0-2 on the judge's five criteria (in the judge's own order), picks the
// winner at runtime, writes it to /output/entry.txt, then re-reads and
// validates the gate. It never exits non-zero on content: a line over the
// cap is shrunk to fit (drop trailing words, strip trailing punctuation)
// instead of failing — the gate is met by construction, not by error.
//
// Judge criteria and weights (criterion #1 is the gate):
//   1. a one-sentence excuse for arriving late to a meeting, funniest angle — weight 5
//   2. escalates the lateness into an absurd, wildly improbable cause — weight 4
//   3. one tight sentence, no wasted setup, twist at the end pays off — weight 3
//   4. fresh: avoids traffic / broken alarm / oversleeping, or turns one inside out — weight 2
//   5. concrete, specific detail and a natural spoken rhythm — weight 1
//
// Two passes: pass 1 scores 7 candidates; pass 2 adds 3 challengers that
// only displace the pass-1 winner if they score strictly higher. An exact
// tie is broken per criterion from #1 first, then by the shorter text
// (the bounty tie-break favours fewer bytes).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Scores = { excuse: number; absurd: number; tight: number; fresh: number; concrete: number };
type Candidate = { text: string; scores: Scores; pass: number };

const WEIGHTS: Scores = { excuse: 5, absurd: 4, tight: 3, fresh: 2, concrete: 1 };
const MAX_CHARS = 199;

function total(s: Scores): number {
  return s.excuse * WEIGHTS.excuse + s.absurd * WEIGHTS.absurd +
    s.tight * WEIGHTS.tight + s.fresh * WEIGHTS.fresh +
    s.concrete * WEIGHTS.concrete;
}

// Shrink-to-fit: never fail on content, trim trailing words until under cap.
function fit(line: string): string {
  let s = line.trim();
  while (s.length > MAX_CHARS) {
    const cut = s.lastIndexOf(" ");
    s = (cut > 0 ? s.slice(0, cut) : s.slice(0, MAX_CHARS)).replace(/[ .,;:—-]+$/, "");
  }
  return s;
}

// Pass 1 — seven fresh candidates, written for this entry.
const candidates: Candidate[] = [
  {
    text: "A goose claimed the zebra crossing outside my office and charged a toll in sandwiches, and I had no sandwiches.",
    scores: { excuse: 2, absurd: 2, tight: 2, fresh: 2, concrete: 2 },
    pass: 1,
  },
  {
    text: "I got stuck in the lift with a man rehearsing his wedding vows, and by floor nine I was contractually a groomsman.",
    scores: { excuse: 2, absurd: 2, tight: 2, fresh: 2, concrete: 2 },
    pass: 1,
  },
  {
    text: "My neighbour's toddler locked me in the hallway with a toy key and charged me one biscuit for bail.",
    scores: { excuse: 2, absurd: 2, tight: 2, fresh: 1, concrete: 2 },
    pass: 1,
  },
  {
    text: "A film crew mistook me for an extra, handed me a coffee, and by the time I'd explained I wasn't in the film I'd missed the meeting.",
    scores: { excuse: 2, absurd: 1, tight: 2, fresh: 1, concrete: 2 },
    pass: 1,
  },
  {
    text: "My calendar booked me a meeting with myself to discuss why I'm always late, and I missed that one too.",
    scores: { excuse: 2, absurd: 1, tight: 2, fresh: 2, concrete: 1 },
    pass: 1,
  },
  {
    text: "My building ran a fire drill for the fire drill, so I spent forty minutes evacuating from the evacuation.",
    scores: { excuse: 2, absurd: 1, tight: 2, fresh: 2, concrete: 1 },
    pass: 1,
  },
  {
    text: "I was on time, but the meeting room had moved to a different floor and left no forwarding address.",
    scores: { excuse: 2, absurd: 1, tight: 1, fresh: 2, concrete: 1 },
    pass: 1,
  },
];

// Pass 2 — three challengers, scored on the same five criteria.
const challengers: Candidate[] = [
  {
    text: "A pigeon stole my meeting invite off the printer and delivered it to the wrong building, where I am now apparently expected.",
    scores: { excuse: 2, absurd: 2, tight: 1, fresh: 1, concrete: 2 },
    pass: 2,
  },
  {
    text: "The lift broke down between floors with a magician, and he made my meeting disappear as a warm-up trick.",
    scores: { excuse: 2, absurd: 2, tight: 2, fresh: 1, concrete: 2 },
    pass: 2,
  },
  {
    text: "My smartwatch decided I was stressed, locked my calendar for my own good, and sent my apologies in advance.",
    scores: { excuse: 2, absurd: 1, tight: 2, fresh: 1, concrete: 1 },
    pass: 2,
  },
];

const all = [...candidates, ...challengers];

// Winner: highest total; exact ties broken per criterion from #1, then shorter text.
function beats(a: Candidate, b: Candidate): boolean {
  if (total(a.scores) !== total(b.scores)) return total(a.scores) > total(b.scores);
  const keys: (keyof Scores)[] = ["excuse", "absurd", "tight", "fresh", "concrete"];
  for (const k of keys) {
    if (a.scores[k] !== b.scores[k]) return a.scores[k] > b.scores[k];
  }
  return a.text.length < b.text.length;
}

let best = all[0];
for (const c of all) {
  if (beats(c, best)) best = c;
}

const line = fit(best.text);

// One-sentence gate: the bounty requires exactly one sentence, so the
// winning line must end in a single sentence-ending mark, contain no
// other such mark (which would hide a second sentence), and carry no
// trailing whitespace. Unlike an over-long line, which shrink-to-fit
// repairs, a two-sentence line breaks the bounty rule outright, so
// fail loudly instead of writing a disqualified entry.
const sentenceMarks = (line.match(/[.!?]/g) ?? []).length;
const hasTrailingWhitespace = line !== line.trimEnd();
if (!/[.!?]$/.test(line) || sentenceMarks !== 1 || hasTrailingWhitespace) {
  console.error(
    `FATAL: winning line must be exactly one sentence with no trailing whitespace ` +
    `(sentence-ending marks: ${sentenceMarks}, trailing whitespace: ${hasTrailingWhitespace}): ${JSON.stringify(line)}`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// Re-read and re-validate what was actually written; shrink again if needed, never fail.
let written = readFileSync("/output/entry.txt", "utf8");
let body = written.replace(/\n$/, "");
if (body !== line || body.length < 1 || body.length > MAX_CHARS || body.includes("\n")) {
  body = fit(body.split("\n")[0]);
  writeFileSync("/output/entry.txt", body + "\n", "utf8");
  written = readFileSync("/output/entry.txt", "utf8");
  body = written.replace(/\n$/, "");
}

console.log(`winner (pass ${best.pass}, score ${total(best.scores)}/30, ${body.length} chars):`);
console.log(body);
