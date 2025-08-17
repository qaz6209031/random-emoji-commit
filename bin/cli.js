#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { runOnFile } from "../src/run.js";

const [, , cmd, arg] = process.argv;

const HELP = `
random-emoji-commit

Usage:
  random-emoji-commit install      # installs prepare-commit-msg hook
  random-emoji-commit uninstall    # removes the hook
  random-emoji-commit <file>       # (internal) used by the hook
  random-emoji-commit --help
Tips:
  Add [no-emoji] to a commit message line to skip.
`;

function repoRoot() {
  let dir = process.cwd();
  while (dir !== path.parse(dir).root) {
    if (fs.existsSync(path.join(dir, ".git"))) return dir;
    dir = path.dirname(dir);
  }
  throw new Error("Not inside a git repository.");
}

function hookPath(root) {
  return path.join(root, ".git", "hooks", "prepare-commit-msg");
}

function install() {
  const root = repoRoot();
  const hp = hookPath(root);
  const script = `#!/usr/bin/env bash
# random-emoji-commit hook
node -e "require('fs').existsSync('./node_modules')||0" >/dev/null 2>&1
if command -v node >/dev/null 2>&1; then
  node "$(dirname "$0")/../..//node_modules/random-emoji-commit/bin/hook-run.js" "$@"
else
  : # no node available
fi
`;
  // Fallback: run via npx (slower) if package not present locally
  const npxFallback = `#!/usr/bin/env bash
# random-emoji-commit hook (npx fallback)
npx --yes random-emoji-commit "$@"
`;
  // Prefer local node_modules path when installed, else npx
  const payload = script + `
# fallback to npx if local path not found
if [ ! -f "$(dirname "$0")/../..//node_modules/random-emoji-commit/bin/hook-run.js" ]; then
  ${npxFallback}
fi
`;
  fs.writeFileSync(hp, payload, { mode: 0o755 });
  console.log("✅ Installed prepare-commit-msg hook.");
}

function uninstall() {
  const hp = hookPath(repoRoot());
  if (fs.existsSync(hp)) fs.unlinkSync(hp);
  console.log("🗑️  Removed prepare-commit-msg hook.");
}

function runDirect(file) {
  if (!file) {
    console.error(HELP.trim());
    process.exit(1);
  }
  runOnFile(file);
}

// lightweight wrapper so the hook can call us without bundling src
if (cmd === "install") install();
else if (cmd === "uninstall") uninstall();
else if (cmd === "--help" || cmd === "-h") console.log(HELP.trim());
else if (cmd) runDirect(cmd);
else console.log(HELP.trim());
