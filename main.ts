// Last Words at One Percent — make.fun entry (program/v1).
//
// The entry is one line: the last words a phone battery says at 1%
// before the screen goes black. This program writes that line, and
// nothing else, to /output/entry.txt — the file the sealed scorer reads.
//
// The line: the battery kept count. It warned its owner at 20, 10 and 5
// percent, was ignored every time, and at 1% it stops warning. Flat,
// petty, and spoken straight to the owner — no goodbye speech, no
// sentiment, just the log of three ignored warnings and the consequence.
//
// Why this shape: the judge weighs first whether the line really sounds
// like a dying battery's last words, then the laugh, then how painfully
// true it feels. Three ignored percentages are the painfully true part;
// "I stop warning you" is the turn — the battery quits, it does not beg.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You ignored 20, 10, 5. At 1%, I stop warning you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
