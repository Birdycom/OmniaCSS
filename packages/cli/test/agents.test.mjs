// File: packages/cli/test/agents.test.mjs
// Tests "omniacss agents": the shared agents module (identical to the OmniaUI CLI copy), the skill and the command itself.
// Map: identical module -> skill frontmatter -> command in a temporary project (skill, AGENTS.md block, other files untouched)

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const cli = path.join(root, "packages/cli/bin/omniacss.mjs");

test("agents.mjs is identical to the OmniaUI copy (when that checkout exists)", (t) => {
  const other = path.join(root, "../omniaUI/packages/ui/bin/lib/agents.mjs");
  if (!fs.existsSync(other)) return t.skip("no OmniaUI checkout next to this one");
  assert.equal(fs.readFileSync(path.join(root, "packages/cli/bin/agents.mjs"), "utf8"), fs.readFileSync(other, "utf8"));
});

test("the skill starts with frontmatter name: omniacss", () => {
  const skill = fs.readFileSync(path.join(root, "packages/core/skills/omniacss/SKILL.md"), "utf8").replace(/\r\n/g, "\n");
  assert.ok(skill.startsWith("---\nname: omniacss\n"));
});

test("omniacss agents installs the skill and one AGENTS.md block, other files stay", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oc-css-agents-"));
  try {
    fs.writeFileSync(path.join(tmp, "RULES.md"), "mine");
    fs.writeFileSync(path.join(tmp, "AGENTS.md"), "# Project\n\nOwn text.\n");
    for (let i = 0; i < 2; i++) execFileSync(process.execPath, [cli, "agents"], { cwd: tmp, stdio: "pipe" });
    assert.ok(fs.existsSync(path.join(tmp, ".agents/skills/omniacss/SKILL.md")));
    const agents = fs.readFileSync(path.join(tmp, "AGENTS.md"), "utf8");
    assert.equal(agents.match(/<!-- omniacss:start -->/g).length, 1);
    assert.ok(agents.startsWith("# Project\n\nOwn text.\n"));
    assert.equal(fs.readFileSync(path.join(tmp, "RULES.md"), "utf8"), "mine");
    execFileSync(process.execPath, [cli, "agents", "--remove"], { cwd: tmp, stdio: "pipe" });
    assert.ok(!fs.existsSync(path.join(tmp, ".agents/skills/omniacss")));
    assert.ok(!fs.readFileSync(path.join(tmp, "AGENTS.md"), "utf8").includes("omniacss:start"));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
