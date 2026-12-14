#!/bin/sh
# Rebuilds sentry.min.js (the self-hosted Sentry browser SDK, see src/monitor.js): only init, captureException, setTag.
# Usage: sh tools/sentry_bundle.sh [version]   (needs node and npm)
set -e
V=${1:-11.27.0}; R=$(cd "$(dirname "$0")/.." && pwd); T=$(mktemp -d)
cd "$T" && npm init -y -q >/dev/null && npm i -q "@sentry/browser@$V" esbuild >/dev/null
echo "export { init, captureException, setTag } from '@sentry/browser';" > entry.js
npx esbuild entry.js --bundle --minify --format=iife --global-name=Sentry --target=es2019 --legal-comments=none --outfile="$R/sentry.min.js"
{ echo "/*! @sentry/browser $V (MIT License, Copyright (c) Functional Software, Inc. dba Sentry) */"; cat "$R/sentry.min.js"; } > "$T/o.js" && mv "$T/o.js" "$R/sentry.min.js"
rm -rf "$T"; echo "sentry.min.js: @sentry/browser $V"
