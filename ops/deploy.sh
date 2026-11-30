#!/usr/bin/env bash
set -euo pipefail

echo "Running the local @adaptive-ds/gscc deployment preflight."
bun run format
# Package self-references in the tests resolve to the built declarations.
bun run build
bun check
bun run test
bun run build
