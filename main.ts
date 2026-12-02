// The Midnight Toast Recipe Contest — make.fun program/v1 entry.
//
// Writes one short toast recipe to /output/entry.txt:
// one slice of bread, four ordinary pantry ingredients, ready in minutes.
//
// Deterministic: fixed text, no input, no randomness, no clock, no network.
//
// Character gate: the entry must be 1-600 chars. Fail loudly instead of
// writing an out-of-gate file.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Midnight Soy-Honey Butter Toast

One thick slice of white bread. Coat both sides with 1 tbsp salted butter, then toast in a dry pan over medium heat until both sides are deep gold and the edges crackle. While it is still hot, drizzle 1 tsp honey over the top, then 1/2 tsp soy sauce — it sizzles, turns glossy, and smells like salted caramel. Scatter 1/2 tsp sesame seeds. Eat standing up, over the sink, while the butter is still dripping. Salty, sweet, nutty — gone in four bites.
`;

if (ENTRY.length < 1 || ENTRY.length > 600) {
  throw new Error(`entry length ${ENTRY.length} outside 1-600 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
