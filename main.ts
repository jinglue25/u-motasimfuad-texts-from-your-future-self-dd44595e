import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "It's me. Do NOT buy the boat. Also the haircut grows back, the tattoo doesn't, and yes, you should have bought the Bitcoin.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = `${outputDirectory}/entry.txt`;

try {
  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(outputPath, `${line}\n`, "utf8");
} catch (cause) {
  throw new Error(`Failed to write ${outputPath} from ${import.meta.url}`, { cause });
}

const characterCount = readFileSync(outputPath, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(`Competition gate failed: entry.txt must contain 1–200 trimmed characters; found ${characterCount}.`);
}
