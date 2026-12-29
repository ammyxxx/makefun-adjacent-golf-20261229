import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = readdirSync(inputDir)[0];
const text = readFileSync(inputDir + "/" + fileName, "utf8");
const swappedLines = text.split("\n").map((line) => {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const first = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = first;
  }
  return characters.join("");
});
writeFileSync(outputDir + "/" + fileName.replace(".in", ".out"), swappedLines.join("\n"));
