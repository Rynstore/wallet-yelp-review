// Your Wallet's One-Line Yelp Review of Your Spending — make.fun entry
// (Node 22, standard library only).
// The program writes one line to /output/entry.txt: a worn-out wallet's
// Yelp-style review of the person who keeps emptying it.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review, assembled from its beats so the joke lands in order:
// the star rating, the verdict, the evidence only a wallet would know,
// then the blame shifted back onto the wallet at checkout.
const BEATS = [
  '★☆☆☆☆ Would not be carried again',
  'rent money lasted six hours',
  'then came the 2 a.m. sneaker drop',
  'a gym app he opens only to dismiss notifications',
  'and blame at checkout',
];

function buildReview(beats: string[]): string {
  const [verdict, rent, drop, gym, blame] = beats;
  return `${verdict}: ${rent}, ${drop}, ${gym}, ${blame}.`;
}

function checkGate(text: string): void {
  // Competition gate: 1-199 characters, not only whitespace, one line.
  if (text.length < 1 || text.length > 199 || text.trim().length === 0) {
    throw new Error(`Review must be 1-199 characters, got ${text.length}.`);
  }
  if (text.includes('\n')) {
    throw new Error('Review must be a single line.');
  }
  // Yelp energy: the line must open with its star rating, one filled
  // star out of five — generous, given the evidence that follows.
  const stars = text.slice(0, 5);
  const filled = [...stars].filter((star) => star === '★').length;
  if (!/^[★☆]{5}$/.test(stars) || filled !== 1) {
    throw new Error(`Review must open with a 1-of-5 star rating, got "${stars}".`);
  }
}

const review = buildReview(BEATS);
checkGate(review);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, review, 'utf8');
console.log(`Wrote ${review.length}-character review to ${target}`);
console.log(`Gate: ${review.length} chars, single line, within the 1-199 limit.`);
