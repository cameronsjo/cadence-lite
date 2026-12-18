import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { root } from "../scripts/generate-agents.mjs";

const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const json = (p) => JSON.parse(read(p));
const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];

test("the plugin manifests and package.json carry one version", () => {
  const version = json("package.json").version;
  assert.equal(json("plugin.json").version, version);
  assert.equal(json(".codex-plugin/plugin.json").version, version);
});

test("every plugin manifest names the same license", () => {
  const license = json(".claude-plugin/plugin.json").license;
  assert.ok(license);
  assert.equal(json("plugin.json").license, license);
  assert.equal(json(".codex-plugin/plugin.json").license, license);
});

test("the skill count in prose matches the skills on disk", () => {
  const count = fs.readdirSync(path.join(root, "skills"), { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(root, "skills", d.name, "SKILL.md"))).length;
  const word = WORDS[count];
  assert.ok(word, `no word for ${count} skills`);
  // Only the total: "all eleven skills" in the README, and the count that opens the
  // Codex long description. A subset ("five core skills") is not a total.
  const asWord = (w) => (/^\d+$/.test(w) ? WORDS[Number(w)] : w.toLowerCase());
  const readme = [...read("README.md").matchAll(/\ball\s+(\w+)\s+skills\b/gi)].map((m) => asWord(m[1]));
  assert.ok(readme.length > 0, "README names no skill total");
  for (const w of readme) assert.equal(w, word, `README says "all ${w} skills"; skills/ holds ${count}`);
  const lead = /^(\w+)\s+portable workflows\b/i.exec(json(".codex-plugin/plugin.json").interface.longDescription);
  assert.ok(lead, "the Codex long description does not open with the skill count");
  assert.equal(asWord(lead[1]), word);
});
