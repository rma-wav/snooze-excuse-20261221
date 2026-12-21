// Funniest One-Line Excuse for Hitting Snooze: one sentence from a
// sleepy person negotiating with their alarm for five more minutes.
// Bargaining, not sleeping through: awake enough to plead, not stand.
// Method: fresh candidates in five families, scored on five axes
// (humor, originality, clarity, charm, compression; /25), pairwise
// tournament among the top five, three compressions of the winner.
// Deterministic: no randomness, no clock, no network, one file written.
//
// Family A - dream logic (the dream must be finished or survived):
// A1 Five more minutes, please - I dreamed I was already up and need
//    to recover from that.                          [5+5+5+4+4=23]
// A2 Five more minutes, alarm - my dream just promoted me and I need
//    to see my new office.                          [4+4+4+4+3=19]
// A3 Please, five more minutes, my dream is at the good part and you
//    are not even in the credits.                   [4+4+4+3+2=17]
// A4 Five more minutes - I was being chased in my dream and I would
//    like to know if I escaped.                     [4+3+4+4+3=18]
// A5 Give me five more minutes; waking now would spoil the ending of
//    me being rich.                                 [4+4+5+3+4=20]
//
// Family B - household law (pets, blankets, and binding obligations):
// B1 Five more minutes, please, the cat's asleep on my feet and
//    legally I'm furniture now.                     [5+5+5+5+4=24]
// B2 Five more minutes, alarm - my blanket tucked me in and moving
//    now would hurt its feelings.                   [4+4+4+5+3=20]
// B3 Please, five more minutes: my pillow filed a custody claim and
//    my head is the evidence.                       [4+4+4+4+3=19]
// B4 Five more minutes - the bed just told me a secret and leaving
//    mid-sentence would be rude.                    [4+4+4+4+3=19]
// B5 Alarm, five more minutes; my blanket and I are committed and
//    mornings are our breakup.                      [4+3+4+4+3=18]
//
// Family C - body betrayal (parts of me have refused or unionized):
// C1 Five more minutes, please - my eyes have unionized and will not
//    open without a break.                          [4+4+4+4+3=19]
// C2 Give me five more minutes; my body filed for an extension and
//    my brain approved it unanimously.              [4+4+4+4+3=19]
// C3 Five more minutes, alarm, I am buffering and nobody likes a
//    person at twelve percent.                      [4+3+4+4+3=18]
// C4 Please, five more minutes, yesterday ran me over and today can
//    wait its turn.                                 [4+4+5+4+4=21]
// C5 Five more minutes - my motivation is still in airplane mode and
//    the password is sleep.                         [3+3+4+3+3=16]
//
// Family D - negotiation (bribes, promises, and deals with the alarm):
// D1 Five more minutes, alarm - I promise to get up like a person
//    who meant to.                                  [4+4+5+5+4=22]
// D2 Please snooze five more minutes and I will never call you a
//    liar about the time again.                     [4+4+4+4+2=18]
// D3 Five more minutes, please: the floor is cold, the bed is warm,
//    and I am not a hero before coffee.             [4+3+5+4+2=18]
// D4 Alarm, five more minutes - I am practicing being late so the
//    real thing feels natural.                      [4+4+4+4+3=19]
// D5 Give me five more minutes and tomorrow I will pretend this was
//    your idea.                                     [3+4+4+3+3=17]
//
// Family E - honest surrender (plain phrasing, no forced pun):
// E1 Five more minutes, please - I have not finished losing this
//    argument with my pillow.                       [4+4+4+4+3=19]
// E2 Please, five more minutes, my alarm clock voice is the only
//    one I am ignoring today.                       [3+3+4+3+3=16]
//
// Pairwise tournament, top five (B1 24, A1 23, D1 22, C4 21, A5 20):
// B1>A1 (a cat is a picture; the up-dream is abstract), B1>D1 (a reason
// beats a vow), B1>C4 (honest and funnier), B1>A5 (rich dreams are
// stock; furniture is not), A1>D1 for second. Winner B1: it bargains
// with the alarm, anchors on a concrete cat, ends on a five-word
// deadpan twist: "legally I'm furniture now".
// Three compressions of B1: (1) formal "Alarm, five more minutes
// please, the cat is asleep..." longest; (2) "...feet, so legally I am
// furniture now" mid, "so" explains the joke; (3) contracted form
// below, 85 chars, half-awake plea, twist untouched <- kept.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, exactly as judged, in a single breath.
const ENTRY =
  "Five more minutes, please, the cat's asleep on my feet and legally I'm furniture now.";

// Gate bounds from the competition rules: UTF-8 text, 1 to 200 chars.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Fail loudly rather than write an invalid entry as a silent zero.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (!/five more minutes/i.test(line)) {
    throw new Error("entry must ask for five more minutes");
  }
  const sentences = line.split(/[.!?]+/).filter((part) => part.trim());
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, got ${sentences.length}`);
  }
}

// Harness names the output dir via MAKEFUN_OUTPUT_DIR; else /output.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  validate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
