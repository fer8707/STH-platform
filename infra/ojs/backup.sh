#!/usr/bin/env bash
# Respaldo diario: base de datos + archivos. Subir a un bucket Cloud Storage (clase Nearline/Coldline).
# Uso (cron):  0 3 * * *  cd /opt/ojs && ./backup.sh gs://BUCKET-DE-RESPALDOS
set -euo pipefail
DEST="${1:?uso: backup.sh gs://bucket}"
STAMP=$(date +%F)
set -a; . ./.env; set +a
docker-compose exec -T db mariadb-dump -uroot -p"$DB_ROOT_PASS" --single-transaction pkp | gzip > "db-$STAMP.sql.gz"
docker run --rm -v ojs_files:/f -v "$PWD":/out alpine tar czf "/out/files-$STAMP.tgz" -C /f .
gcloud storage cp "db-$STAMP.sql.gz" "files-$STAMP.tgz" "$DEST/"
rm -f "db-$STAMP.sql.gz" "files-$STAMP.tgz"
