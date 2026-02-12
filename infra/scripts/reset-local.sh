#!/usr/bin/env bash
set -euo pipefail

# Reset local infra by stopping, removing volumes, and starting fresh.

docker compose -f docker-compose.local.yml down -v
docker compose -f docker-compose.local.yml up -d
