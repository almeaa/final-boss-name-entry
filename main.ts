import { promises as fsp } from "node:fs";
import { join } from "node:path";
import { entry } from "./line.ts";

await fsp.mkdir("/output", { recursive: true });
await fsp.writeFile(join("/output", "entry.txt"), entry, "utf-8");