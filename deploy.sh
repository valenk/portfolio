#!/usr/bin/env bash
set -euo pipefail

# pull latest, rebuild, restart. the version comes from web/package.json now.
git pull origin main

echo "deploying $(grep -m1 '"version"' web/package.json | cut -d'"' -f4)"
docker compose up -d --build
docker image prune -f
