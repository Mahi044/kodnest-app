#!/usr/bin/env bash
set -euo pipefail

# Stop local infra: Postgres, Redis, Mailpit.

docker compose -f docker-compose.local.yml down
