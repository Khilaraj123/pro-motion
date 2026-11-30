#!/usr/bin/env bash
# Extract still previews at key frame intervals
set -e
node "$(dirname "$0")/generate-preview.js" "$@"
