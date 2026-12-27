import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The song that lives in the headphones longest is rarely the best song;
// it is the one with a single moment engineered to be rewound. Each
// candidate names a real, widely known track plus the exact detail that
// keeps a thumb hovering over replay, and the scorer favours specificity
// (a named second, a named sound) over generic praise. Revised: the
// winner's ending now lands on the self-argument image, which is the
// funniest and most recognisable part of that second verse.
const LIMIT = 200;

interface Candidate { line: string; specific: number; relatable: number }

const candidates: Candidate[] = [
  { line: "'Mr. Brightside' by The Killers: I replay it for the second verse, where the jealousy stops rhyming neatly and he just starts listing evidence like a man losing an argument with himself.", specific: 5, relatable: 5 },
  { line: "'Espresso' by Sabrina Carpenter: the little breath before the chorus makes the whole song feel like it is winking at me, and I have rewound that wink an embarrassing number of times.", specific: 4, relatable: 4 },
  { line: "'As It Was' by Harry Styles: his goddaughter saying 'come on, Harry' at the start is three seconds long and somehow the part I would save from a fire.", specific: 5, relatable: 3 },
  { line: "'Levitating' by Dua Lipa: the bassline walks in like it owns the building, and my walk to the shops has had a soundtrack and a strut ever since.", specific: 3, relatable: 4 },
  { line: "'Bohemian Rhapsody' by Queen: six minutes, four genres, one opera section I perform alone in the kitchen with a wooden spoon and zero witnesses, hopefully.", specific: 4, relatable: 4 },
];

function score(c: Candidate): number {
  if (c.line.length > LIMIT || c.line.length < 1) return -1000;
  if (!/^[\x20-\x7e]+$/.test(c.line)) return -1000;
  const text = c.line.toLowerCase();
  let s = c.specific * 10 + c.relatable * 10;
  if (text.includes("replay") || text.includes("rewound")) s += 6;
  if (text.includes("second verse")) s += 5;
  if (c.line.length >= 140 && c.line.length <= 195) s += 4;
  return s;
}

const winner = [...candidates].sort((a, b) => score(b) - score(a))[0].line;
if (winner.length > LIMIT) throw new Error("winner breaks the gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, winner, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== winner) throw new Error("read-back mismatch");
console.log(`${readBack.length} chars: ${readBack}`);
