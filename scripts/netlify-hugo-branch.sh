#!/bin/bash

# Builds Hugo from the branch in HUGO_BRANCH and runs it with the given arguments.
# Used to preview the docs with an unreleased version of Hugo.

set -euo pipefail

dir="$(mktemp -d)"
git clone --quiet --depth 1 --branch "$HUGO_BRANCH" "${HUGO_REPO:-https://github.com/gohugoio/hugo.git}" "$dir/src"
(cd "$dir/src" && CGO_ENABLED=0 go build -o "$dir/hugo" .)

"$dir/hugo" version
npm ls
exec "$dir/hugo" "$@"
