# random-emoji-commit

Append a random emoji to your Git commit **subject** via a `prepare-commit-msg` hook.  
Because your git log deserves vibes ✨

![npm](https://img.shields.io/npm/v/random-emoji-commit)
![license](https://img.shields.io/badge/license-MIT-informational)

---

## Quick Start

```bash
# 1) install the package
npm i -D random-emoji-commit

# 2) install the git hook
npx random-emoji-commit install
````

Now commit as usual:

```bash
git commit -m "feat: add search"
# becomes -> "feat: add search 🚀"
```


Uninstall:

```bash
npx random-emoji-commit uninstall
```

---

## What It Does

* Hooks into **`prepare-commit-msg`** (runs before the commit is finalized).
* Looks at the **first non-comment line** (your subject).
* If the subject **doesn’t already end with an emoji**, it appends one.
* Detects **Conventional Commit types** (e.g., `feat`, `fix`, `docs`) and prefers a matching emoji when possible.
* Skips:

  * Merge commits (`Merge branch …`)
  * Reverts (`Revert …`)
  * Any message containing `[no-emoji]`

---

## Examples

### 1) Standard commit

```bash
git commit -m "feat: user can reset password"
# -> "feat: user can reset password 🚀"
```

### 2) Conventional type mapping

If your subject starts with a known type, it biases emojis:

* `feat:` → 🚀 ✨ 🎯
* `fix:` → 🐛 🔧 ✅
* `docs:` → 📝
* `test:` → 🧪 ✅
* `chore:` → ♻️

```bash
git commit -m "fix: handle null cart"
# -> "fix: handle null cart 🐛"
```

### 3) Already has an emoji → no double-append

```bash
git commit -m "refactor: flatten helpers 🧠"
# -> stays the same (no extra emoji)
```

### 4) Skip once with `[no-emoji]`

```bash
git commit -m "chore: release v1.2.3 [no-emoji]"
# -> unchanged
```

### 5) Merge/Revert are ignored

```bash
git merge feature/login
# -> no emoji added
```

---

## Commands

```bash
# Install hook into .git/hooks/prepare-commit-msg
npx random-emoji-commit install

# Remove hook
npx random-emoji-commit uninstall

# Internal (called by the hook)
random-emoji-commit <path-to-commit-msg-file>
```

## Why `prepare-commit-msg`?

* Runs **before** the commit is finalized → you see the updated subject immediately.
* Doesn’t require amending or post-processing.
* Plays nicely with commit templates and Conventional Commits.
