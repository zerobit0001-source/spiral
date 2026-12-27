#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

get_env() { grep -E "^$1=" backend/.env | head -n1 | cut -d= -f2- | tr -d '\r'; }
POSTGRES_USER="$(get_env POSTGRES_USER)"
POSTGRES_DB="$(get_env POSTGRES_DB)"
BACKUP_DIR="${BACKUP_DIR:-./backups}"
KEEP_DAYS="${KEEP_DAYS:-14}"
STAMP="$(date +%Y%m%d-%H%M%S)"

mkdir -p "$BACKUP_DIR"
DB_FILE="$BACKUP_DIR/db-$STAMP.dump"
MEDIA_FILE="$BACKUP_DIR/media-$STAMP.tar.gz"

echo "Backing up the database..."
docker compose exec -T db pg_dump -U "$POSTGRES_USER" -Fc "$POSTGRES_DB" > "$DB_FILE" \
  || { rm -f "$DB_FILE"; echo "Database backup failed."; exit 1; }

echo "Backing up media files..."
docker compose exec -T web tar czf - -C /app media > "$MEDIA_FILE" \
  || { rm -f "$MEDIA_FILE"; echo "Media backup failed."; exit 1; }

find "$BACKUP_DIR" -type f \( -name 'db-*.dump' -o -name 'media-*.tar.gz' \) -mtime +"$KEEP_DAYS" -delete

echo "Done: $DB_FILE and $MEDIA_FILE"