#!/bin/sh
# Checks the last commit and copies it to a folder on a server: sh tools/publish.sh host:path/unbuild
# Without an address it takes the one from: git config unbuild.to. Files that are no longer in the project are removed there, so that folder must hold nothing else
# git config unbuild.at https://..../unbuild/ says where people find it: then every page also gets an address of its own, for search engines and links
set -e; cd "$(dirname "$0")/.."; TO="${1:-$(git config unbuild.to || true)}"; case "$TO" in */unbuild) ;; *) echo "where to? a folder named unbuild"; exit 1;; esac
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; git archive HEAD | tar x -C "$T"; chmod -R u=rwX,go=rX "$T"
node "$T/tools/check.mjs" > "$T.txt" || { cat "$T.txt"; rm -f "$T.txt"; echo "NOT published: the check fails"; exit 1; }; rm -f "$T.txt"
AT="$(git config unbuild.at || true)"; [ -z "$AT" ] || node "$T/tools/addresses.mjs" "$AT" "$PWD"; chmod -R u=rwX,go=rX "$T"
rsync -rlptz --delete -e 'ssh -o BatchMode=yes -o ConnectTimeout=15' "$T/" "$TO/"; echo "published: $(git rev-parse --short HEAD)"
[ -z "$(git config unbuild.github || true)" ] || sh tools/github.sh || echo "NOT on GitHub"
