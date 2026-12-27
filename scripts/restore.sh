#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

DB_FILE="${1:?Usage: scripts/restore.sh <db.dump> [media.tar.gz]}"
MEDIA_FILE="${2:-}"
[ -f "$DB_FILE" ] || { echo "File not found: $DB_FILE"; exit 1; }
if [ -n "$MEDIA_FILE" ] && [ ! -f "$MEDIA_FILE" ]; then
  echo "File not found: $MEDIA_FILE"; exit 1
fi

get_env() { grep -E "^$1=" backend/.env | head -n1 | cut -d= -f2- | tr -d '\r'; }
POSTGRES_USER="$(get_env POSTGRES_USER)"
POSTGRES_DB="$(get_env POSTGRES_DB)"

read -r -p "This REPLACES the current database. Type YES to continue: " ANSWER
[ "$ANSWER" = "YES" ] || { echo "Aborted."; exit 1; }

docker compose stop nginx scheduler web
docker compose up -d db
docker compose exec -T db pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" \
  --clean --if-exists --no-owner < "$DB_FILE"

docker compose up -d web
if [ -n "$MEDIA_FILE" ]; then
  docker compose exec -T web tar xzf - -C /app < "$MEDIA_FILE"
fi
docker compose up -d
echo "Restore finished."