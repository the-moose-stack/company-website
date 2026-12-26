// Post-build guard: checks the built site is deployable and respects content rules.
import { readdir, readFile, access } from "node:fs/promises";
import { join } from "node:path";

const DIST = "dist";
const FORBIDDEN = [/great place to work/i];
const errors = [];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

for (const file of ["index.html", "CNAME", "robots.txt", "favicon.png", "apple-touch-icon.png"]) {
  try {
    await access(join(DIST, file));
  } catch {
    errors.push(`Missing ${DIST}/${file}`);
  }
}

const cname = (await readFile(join(DIST, "CNAME"), "utf8").catch(() => "")).trim();
if (cname !== "themoosestack.com") errors.push(`Unexpected CNAME: "${cname}"`);

const textFile = /\.(html|css|js|xml|txt|json|svg)$/;
const ids = new Set();
const hashLinks = [];

for await (const file of walk(DIST)) {
  if (!textFile.test(file)) continue;
  const content = await readFile(file, "utf8");
  for (const pattern of FORBIDDEN) {
    if (pattern.test(content)) errors.push(`Forbidden phrase ${pattern} in ${file}`);
  }
  if (file.endsWith("index.html") && file === join(DIST, "index.html")) {
    for (const m of content.matchAll(/\sid="([^"]+)"/g)) ids.add(m[1]);
    for (const m of content.matchAll(/href="#([^"]+)"/g)) hashLinks.push(m[1]);
  }
}

for (const target of new Set(hashLinks)) {
  if (!ids.has(target)) errors.push(`Broken in-page link: #${target}`);
}

if (errors.length) {
  console.error("Dist verification failed:\n - " + errors.join("\n - "));
  process.exit(1);
}
console.log("Dist verification passed.");
