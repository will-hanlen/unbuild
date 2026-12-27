#!/bin/sh
# Copies main to the public repository on GitHub, with one public name and address on every commit instead of the private ones: sh tools/github.sh
# git config unbuild.github git@github.com:NAME/unbuild.git, git config unbuild.as 'NAME <public address>'. The own history stays as it is, so commits have other numbers there
set -e; cd "$(dirname "$0")/.."; TO="$(git config unbuild.github || true)"; AS="$(git config unbuild.as || true)"; [ -n "$TO" ] && [ -n "$AS" ] || { echo "set unbuild.github and unbuild.as first"; exit 1; }
git fast-export --no-data --refspec refs/heads/main:refs/public/main refs/heads/main | LC_ALL=C sed -E "s/^(author|committer) .*<[^>]*> ([0-9]+ [+-][0-9]+)\$/\1 $AS \2/" | git fast-import --quiet --force
[ "$(git log --format='%an <%ae>%n%cn <%ce>' refs/public/main | sort -u)" = "$AS" ] || { echo "NOT on GitHub: a private address is left"; exit 1; }
[ "$(git rev-parse 'refs/public/main^{tree}')" = "$(git rev-parse 'main^{tree}')" ] || { echo "NOT on GitHub: the copy differs"; exit 1; }
git push --quiet --force "$TO" refs/public/main:refs/heads/main; echo "on GitHub: $(git rev-parse --short refs/public/main)"
