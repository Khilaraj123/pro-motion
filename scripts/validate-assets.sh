#!/usr/bin/env bash
# Validate asset integrity across pro-motion
set -e
node "$(dirname "$0")/validate-assets.js"
