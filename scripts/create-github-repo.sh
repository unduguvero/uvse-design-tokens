#!/usr/bin/env bash
# Create a private GitHub repository and initialize it from this starter kit.
# Run from the downloaded starter kit after: fnm use 24.22.1
set -euo pipefail

REPO="miannilisso/uvse-design-tokens"
WORKSPACE="${HOME}/Projects/undugu-vero"
DEST="${WORKSPACE}/uvse-design-tokens"
KIT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)"

for cmd in gh git node corepack; do
  command -v "$cmd" >/dev/null 2>&1 || { echo "Missing command: $cmd" >&2; exit 1; }
done

if [[ "$(node -p 'process.versions.node.split(".")[0]')" != "24" ]]; then
  echo "This starter expects Node 24. Run: fnm use 24.22.1" >&2
  exit 1
fi
if [[ -e "$DEST" ]]; then
  echo "Refusing to overwrite existing destination: $DEST" >&2
  exit 1
fi
if [[ ! -f "$KIT/package.json" || ! -f "$KIT/src/palette.json" ]]; then
  echo "Starter kit files not found in $KIT" >&2
  exit 1
fi

gh auth status -h github.com
mkdir -p "$WORKSPACE"
if gh repo view "$REPO" >/dev/null 2>&1; then
  echo "GitHub repository already exists. Checking whether it is empty."
else
  echo "Creating PRIVATE repository $REPO (no files copied from existing projects)."
  gh repo create "$REPO" --private --description 'Shared cross-platform UVSE design tokens'
fi

# Use the SSH host alias already configured for this user's UVSE repositories.
git clone "git@github-uvse:${REPO}.git" "$DEST"
if git -C "$DEST" rev-parse --verify HEAD >/dev/null 2>&1; then
  echo "The GitHub repository is not empty; stopping without changing its files." >&2
  exit 1
fi

git -C "$DEST" symbolic-ref HEAD refs/heads/main
cp -a "$KIT"/. "$DEST"/
cd "$DEST"

# Generate and commit the lockfile as part of the first commit.
corepack pnpm install
corepack pnpm check

git add .
git diff --cached --check
echo "Files prepared for initial commit:"
git diff --cached --stat

git commit -m 'feat: initialize shared UVSE design tokens'
git push -u origin main
printf '\nRepository created and initialized: https://github.com/%s\n' "$REPO"
printf 'Local clone: %s\n' "$DEST"
