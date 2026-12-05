// A Poem for the Last Message You Never Sent
// Writes one original poem to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
// Node 22+, stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `Drafts

It's 2:41 and the cursor blinks
in the empty box where your name still sits.
I typed it all out once — I'm sorry,
I miss you, are you awake — then read it back
and heard how thin it sounded next to everything
I actually meant.

So I held my thumb over the words
and watched them go, one letter at a time,
like lights in a house going dark,
room by room.

Now the phone says Drafts (1) in grey,
and some nights I open it just to check
it's still there — the sentence that never learned
how to be sent, the apology folded small
as a note passed in class, never passed.

You'd never know. The message never arrived,
and still, every night at 2:41, I type it all over again.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM + "\n", "utf8");
