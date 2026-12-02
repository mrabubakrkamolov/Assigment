import { cpSync, existsSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const dist = resolve("dist");
const target = resolve("..");

if (!existsSync(dist)) {
  console.error("dist/ not found. Run the build before publishing.");
  process.exit(1);
}

const entries = ["assets", "favicon.svg", "icons.svg", "index.html"];

for (const entry of entries) {
  const source = resolve(dist, entry);
  const destination = resolve(target, entry);

  if (existsSync(destination)) {
    rmSync(destination, { recursive: true, force: true });
  }

  if (existsSync(source)) {
    cpSync(source, destination, { recursive: true });
  }
}

console.log("Published the built site to week13-2/.");
