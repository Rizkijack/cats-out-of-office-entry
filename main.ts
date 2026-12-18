import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The one line the judge reads: the out-of-office auto-reply a cat leaves
// while its human is away on vacation.
const AUTO_REPLY =
  "My human's on vacation, so I'm out of the office: napping on your unread emails. They'll be answered in the order I rolled over them. Don't send more; this pile is finally warm enough.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUTPUT_NAME = 'entry.txt';

function main(): void {
  const reply = AUTO_REPLY;
  const length = [...reply].length;
  if (reply.trim() === '' || length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`auto-reply must be ${MIN_CHARS}..${MAX_CHARS} characters, got ${length}`);
  }
  if (reply.includes('\n')) {
    throw new Error('the auto-reply must stay on one line');
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, OUTPUT_NAME);
  writeFileSync(outFile, reply, 'utf8');

  const written = readFileSync(outFile, 'utf8');
  if (written !== reply) {
    throw new Error('entry.txt did not round-trip');
  }
  console.log(`wrote ${length} chars to ${outFile}`);
}

main();
