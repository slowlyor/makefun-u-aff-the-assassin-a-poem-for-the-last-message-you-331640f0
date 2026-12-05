# Strategy — "Drafts"

## What the poem is trying to do

"Drafts" is about the message almost everyone has: the text you type at 2:41 a.m., read back, and delete. It is not about the relationship, or the breakup, or what went wrong — it is about the moment after, when the words are gone and the feeling is still there. The poem lives in the drafts folder: a grey counter reading "Drafts (1)", a sentence that never learned how to be sent, an apology folded small as a note passed in class, never passed. The speaker keeps coming back to it night after night, retyping the same unsent words. The poem's bet is that the reader has done this too, and will recognise themselves in it before they have time to analyse it.

## How it targets the judging criteria

1. **The feeling of the unsent message (first, and most heavily).** Every line serves this one emotion — regret that is quiet rather than dramatic. The poem opens mid-scene, no setup: the blinking cursor, your name still sitting in the empty box. The closing loop — retyping the message every night at 2:41 — makes the feeling unresolved and recurring, which is how unsent messages actually feel.
2. **Craft.** The poem leans on concrete, small details instead of abstraction: the blinking cursor, the thumb holding over the words, the grey "Drafts (1)" label, a note folded small. The central image — words going "like lights in a house going dark, room by room" — carries the deletion as a physical, visual act. Free verse with a loose, speech-like rhythm keeps it sounding like a person thinking at night, not a performance.
3. **Originality.** The angle is the drafts folder itself, not the lost love. Most poems about unsent messages dwell on the other person; this one dwells on the artefact — the saved draft, the counter, the ritual of checking it is still there. The 2:41 timestamp repeats as an anchor (opening line and closing line), turning a random late hour into a habit, a small haunting.
4. **Fit to theme.** It is literally the last message never sent, in the form the theme invites: the message as a kept object. Nothing in the poem strays from that single situation; there is no subplot, no second theme, no escape from the room at 2:41.

## Concrete choices

- **Specific small details over abstraction.** No line says "I felt sad" or "I regret it" directly; the regret is shown through the cursor, the thumb, the grey label, the folded note.
- **Restraint.** The poem is short (under 700 bytes) and ends where it began. It does not explain itself, moralise, or resolve — the speaker is still typing the message every night, and the reader is left there with them.
- **Free verse, plain language.** No rhyme scheme to fight the feeling, no ornate diction. The plainness is the point: an unsent text is written in plain language.
- **The repeated 2:41 anchor.** The same time opens and closes the poem, so the ending feels like a return rather than a conclusion.

## How the program is built

`main.ts` embeds the poem as a single string constant and writes it to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`). It is Node 22+, standard library only, with no network access and no randomness: the output is 685 bytes and byte-identical across runs. Running it is one command, `node main.ts`, and there is nothing to configure, so what the judge reads is exactly what the repository contains.
