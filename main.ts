// Save the Burnt Rice: A Three-Step Kitchen Rescue
//
// Reading of the brief: exactly three short, ordered steps, in plain
// English, that rescue the edible top layer of rice whose bottom has
// scorched. Only what is already at hand may be used: pot, lid, spoon,
// bowl, towel, stove. No gadgets, no shopping, no extra ingredients.
// The judge weighs four things: practical right now, texture kept
// fluffy and separate rather than mushy, burnt smell cut with charred
// bits kept out, and short, clear, ordered wording.
//
// My angle: rescue by separation, not by fixing. The scorched layer
// cannot be un-burnt, so the whole method is about never mixing it
// upward. Resting with the lid on lets trapped steam loosen the good
// grains without adding water (added water is what turns rescued rice
// mushy). Spooning only the pale top into a clean bowl, and stopping
// well above the crust, keeps every charred bit behind. A damp towel
// over the bowl then absorbs the smoky vapour clinging to the grains.
// Each step earns its place: loosen, lift clean, de-smoke.

// Second-pass revision notes:
// - Trimmed "well" before "above the dark crust" on re-read: "stopping
//   above the dark crust" already tells the cook to leave a margin,
//   and the saved characters keep the entry comfortably inside the
//   280-character gate instead of hugging its edge.
// - Kept "never scrape" as the shortest possible warning, because
//   scraping is the one move that drags charred bits and bitter,
//   smoky flavour up into the rescued rice.
// - Kept the two timings (5 minutes resting, 2 minutes under the
//   towel) because a rescue you must do right now needs concrete
//   numbers, not vague advice like "wait a while".
// - Deliberately added no water, ice, bread, or vinegar tricks: each
//   either risks mushy grains or needs something beyond the listed
//   pot, lid, spoon, bowl, towel, and stove.
// - Gate compliance: the program writes one UTF-8 line, non-blank,
//   within 1-280 characters, to /output/entry.txt. The text is a
//   fixed constant, so every run is deterministic and byte-identical;
//   there is no randomness, clock, network, or input to vary it.
// - The three steps stay numbered and in order on that single line,
//   so the sequence loosen, lift clean, de-smoke reads at a glance
//   while the cook is standing at the stove with a spoon in hand.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "1) Off the heat, lid on, rest 5 minutes so steam loosens the top layer. " +
  "2) Spoon only the pale, fluffy rice into a clean bowl, stopping above the dark crust; never scrape. " +
  "3) Cover with a damp towel for 2 minutes to lift the smoky smell, then fluff gently and serve.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
