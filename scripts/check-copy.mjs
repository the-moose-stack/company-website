// Copy guard: checks punctuation consistency and that every language has the same structure.
//   - Paragraph keys (`*Text`, `description`, `text`) must end with a full stop.
//   - Every other string (headings, labels, buttons) must not.
import { en } from "../src/i18n/en.ts";
import { nl } from "../src/i18n/nl.ts";

const errors = [];
const isParagraph = (key) => /Text$/.test(key) || key === "description" || key === "text";
const ignored = new Set(["lang", "ogLocale", "href", "titleLead", "titleTrail"]);

function walk(value, path, key, onString, other) {
  if (typeof value === "string") return onString(path, key, value);
  if (Array.isArray(value)) {
    if (other?.length !== value.length) errors.push(`${path}: list length differs between languages`);
    value.forEach((item, i) => walk(item, `${path}[${i}]`, key, onString, other?.[i]));
  } else if (value && typeof value === "object") {
    for (const k of Object.keys(value)) {
      if (!other || !(k in other)) errors.push(`${path}.${k}: missing in other language`);
      walk(value[k], `${path}.${k}`, k, onString, other?.[k]);
    }
  }
}

for (const [name, dict, other] of [["en", en, nl], ["nl", nl, en]]) {
  walk(dict, name, "", (path, key, str) => {
    if (ignored.has(key)) return;
    if (str.trim() === "") errors.push(`${path}: empty`);
    const endsWithStop = str.trim().endsWith(".");
    if (isParagraph(key) && !endsWithStop) errors.push(`${path}: paragraph must end with a full stop`);
    if (!isParagraph(key) && endsWithStop) errors.push(`${path}: heading/label must not end with a full stop`);
  }, other);
}

if (errors.length) {
  console.error("Copy check failed:\n - " + [...new Set(errors)].join("\n - "));
  process.exit(1);
}
console.log("Copy check passed.");
