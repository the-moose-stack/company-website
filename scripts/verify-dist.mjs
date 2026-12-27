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

for (const file of ["index.html", "en/index.html", "nl/index.html", "404.html", "CNAME", "robots.txt", "sitemap-index.xml", "og-image.png", "favicon.png", "apple-touch-icon.png"]) {
  try {
    await access(join(DIST, file));
  } catch {
    errors.push(`Missing ${DIST}/${file}`);
  }
}

const cname = (await readFile(join(DIST, "CNAME"), "utf8").catch(() => "")).trim();
if (cname !== "themoosestack.com") errors.push(`Unexpected CNAME: "${cname}"`);

const textFile = /\.(html|css|js|xml|txt|json|svg)$/;

for await (const file of walk(DIST)) {
  if (!textFile.test(file)) continue;
  const content = await readFile(file, "utf8");
  for (const pattern of FORBIDDEN) {
    if (pattern.test(content)) errors.push(`Forbidden phrase ${pattern} in ${file}`);
  }
  const lang = file === join(DIST, "en", "index.html") ? "en" : file === join(DIST, "nl", "index.html") ? "nl" : null;
  if (lang) {
    const ids = new Set([...content.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    for (const m of content.matchAll(/href="#([^"]+)"/g)) {
      if (!ids.has(m[1])) errors.push(`Broken in-page link in ${file}: #${m[1]}`);
    }
    if (!content.includes(`<html lang="${lang}"`)) errors.push(`Wrong html lang in ${file}`);
    const canonical = `https://themoosestack.com/${lang}/`;
    if (!content.includes(`rel="canonical" href="${canonical}"`)) errors.push(`Wrong canonical in ${file}`);
    for (const alt of ["en", "nl", "x-default"]) {
      const href = `https://themoosestack.com/${alt === "x-default" ? "en" : alt}/`;
      if (!content.includes(`hreflang="${alt}" href="${href}"`)) errors.push(`Missing hreflang ${alt} in ${file}`);
    }
  }
}

if (errors.length) {
  console.error("Dist verification failed:\n - " + errors.join("\n - "));
  process.exit(1);
}
console.log("Dist verification passed.");
