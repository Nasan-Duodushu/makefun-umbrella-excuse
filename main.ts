// Umbrella's excuse, in its own voice, at most 280 characters.
// Revised: decorative ribs give the umbrella a body and a motive.
import { mkdirSync, writeFileSync } from "node:fs";

const voice = {
  opener: "I didn't vanish —",
  middle: "I saw one gust, remembered my ribs are decorative,",
  closer: "and retired to a taxi before the rain could finish the job.",
};
const line = `${voice.opener} ${voice.middle} ${voice.closer}`;

if (line.length > 280) throw new Error("too long");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line.length, line);
