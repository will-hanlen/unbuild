#!/bin/sh
# Checks, then copies the last commit to a folder on a server: sh tools/publish.sh host:path/unbuild
# Files that are no longer in the project are removed there, so the folder must hold nothing else
set -e; cd "$(dirname "$0")/.."; case "$1" in */unbuild) ;; *) echo "where to? a folder named unbuild"; exit 1;; esac
[ -z "$(git status --porcelain)" ] || { echo "commit first"; exit 1; }
node tools/check.mjs; T=$(mktemp -d); git archive HEAD | tar x -C "$T"; chmod -R u=rwX,go=rX "$T"; rsync -rlptz --delete "$T/" "$1/"; rm -r "$T"; echo published
