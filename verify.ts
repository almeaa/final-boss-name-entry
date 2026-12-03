import { promises as fsp } from "node:fs";
import { entry } from "./line.ts";

async function check() {
  const content = await fsp.readFile("/output/entry.txt", "utf-8");
  const charCount = content.length;
  const byteCount = Buffer.byteLength(content, "utf-8");

  if (charCount < 1 || charCount > 60) {
    throw new Error(`Character count ${charCount} out of range 1..60`);
  }
  if (!content.trim()) {
    throw new Error("Content is only whitespace");
  }
  if (content !== entry) {
    throw new Error("Content does not match imported entry");
  }

  console.log(`${byteCount} bytes, ${charCount} chars`);
}

check().catch((err) => {
  console.error(err.message);
  process.exit(1);
});