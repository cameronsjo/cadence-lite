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
  const said = (text) => [...text.matchAll(/\b(\w+) (?:portable workflows|skills)\b/gi)]
    .map((m) => m[1].toLowerCase()).filter((w) => WORDS.includes(w));
  const readme = said(read("README.md"));
  assert.ok(readme.length > 0, "README names no skill count");
  for (const w of readme) assert.equal(w, word, `README says "${w} skills"; skills/ holds ${count}`);
  const codex = said(json(".codex-plugin/plugin.json").interface.longDescription);
  assert.deepEqual(codex, [word]);
});
