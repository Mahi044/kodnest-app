#!/usr/bin/env bash
set -euo pipefail

# Start local infra: Postgres, Redis, Mailpit.

docker compose -f docker-compose.local.yml up -d
