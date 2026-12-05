// A Poem for the Last Message You Never Sent
// Writes one original poem to /output/entry.txt.
// Deterministic, self-contained, no network, no extra files.

import { mkdirSync, writeFileSync } from "node:fs";

const POEM = `It began as three words.
I never sent them,
so they grew.

Each night I opened the draft
and fed it another line —
a memory, an excuse,
a better way to say it.

Now it is too long to send.
It would arrive like a stranger
at your door at 2 a.m.,
suitcase in hand,
asking to be let in.

So it lives in my phone,
a small warm animal
I keep alive with my thumb.
The cursor blinks beside it,
a heart that never learned
to stop.

I think it sent itself
a long time ago —
not to you.
To me.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");
console.log(`Wrote /output/entry.txt (${POEM.length} characters)`);
